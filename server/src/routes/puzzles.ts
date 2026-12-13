import { Router } from 'express'
import { config } from '../config.js'
import { fail, ok } from '../lib/api-response.js'
import { payerOf } from '../lib/payer.js'
import {
  isDifficulty,
  isFormat,
  isHelpAction,
  isHelpScope,
  isLocale,
  isReportReason,
  isSize,
  isTopicChoice,
  MAX_EXCLUDE,
  MAX_REPORT_NOTE,
  MAX_SYNCED_PLAYS,
  puzzleCredits,
} from '../lib/puzzle.js'
import { asIdArray, asInteger, asTrimmedString, isPuzzleId, reporterKeyFor } from '../lib/request.js'
import { requireAuth, sessionOf } from '../middleware/auth.js'
import { asyncHandler, HttpError } from '../middleware/error.js'
import { accountRateLimit, rateLimit } from '../middleware/rateLimit.js'
import { assertCanPay, chargeForHelp,chargeForPuzzle } from '../services/billing.js'
import { isPrintReceipt, spendPrintReceipt } from '../services/custom.js'
import { printDaily } from '../services/daily.js'
import { recordResult, reportEntry } from '../services/entryPool.js'
import { isStateList, MAX_PUZZLE_WORDS, type PlayReport, savePlays } from '../services/plays.js'
import { buildPuzzle, getPuzzle, puzzleWordRefs } from '../services/puzzleBuilder.js'

export const puzzlesRouter = Router()

/**
 * Builds running per payer. Two, not one: Cancel then "try again" starts a second build while
 * the abandoned one finishes. Twelve parallel requests would otherwise all pass the payment
 * check and each run a full build (and maybe a Gemini batch) before eleven are refused.
 */
const MAX_BUILDS_PER_PAYER = 2
const building = new Map<string, number>()

/**
 * POST /puzzles — a new puzzle of words this device has not seen (`exclude`: the entry ids it
 * was shown before, newest last). Solutions travel with the puzzle: it is a casual game, so
 * checking happens instantly on the device and a loaded puzzle plays offline.
 *
 * Paid: this month's free credits first, then bought ones (`services/billing.ts`). A refusal is a 402 with
 * `BILLING_CODE.signInRequired` (a guest) or `insufficientCredits`, and stores nothing.
 */
puzzlesRouter.post(
  '/',
  // Guests: 12 a minute per address. Signed in: 6 a minute and 60 an hour per account, and 30 a
  // minute for all the accounts behind one address. The free credits' global cap is in billing.ts.
  rateLimit('puzzles', { limit: 12, windowMs: 60_000, signedIn: { limit: 30, windowMs: 60_000 } }),
  accountRateLimit('puzzles', { limit: 6, windowMs: 60_000 }, { limit: 60, windowMs: 60 * 60_000 }),
  asyncHandler(async (req, res) => {
    const { locale, format, topic, difficulty, size } = req.body ?? {}
    if (!isLocale(locale)) return fail(res, 'Unsupported locale', 400)
    if (!isFormat(format)) return fail(res, 'Unsupported format', 400)
    if (!isTopicChoice(topic)) return fail(res, 'Unsupported topic', 400)
    if (!isDifficulty(difficulty)) return fail(res, 'Unsupported difficulty', 400)
    if (!isSize(size)) return fail(res, 'Unsupported size', 400)

    const exclude = asIdArray(req.body?.exclude, MAX_EXCLUDE)
    const player = req.session?.userId
    if (!config.billing.enabled) return ok(res, await buildPuzzle({ locale, format, topic, difficulty, size, exclude, player }), 201)

    const payer = payerOf(req, res)
    const holder = 'userId' in payer ? `user:${payer.userId}` : `guest:${payer.guestId}`
    const running = building.get(holder) ?? 0
    if (running >= MAX_BUILDS_PER_PAYER) return fail(res, 'Too many requests', 429, 429)
    building.set(holder, running + 1)

    try {
      const paidWith = await assertCanPay(payer, puzzleCredits(size, difficulty))

      // The player pressed Cancel (the request was aborted): charge nothing, store nothing.
      let abandoned = false
      res.on('close', () => {
        if (!res.writableFinished) abandoned = true
      })
      const request = { locale, format, topic, difficulty, size, exclude, player, free: paidWith === 'free' }
      const puzzle = await buildPuzzle(request, (tx, puzzleId, builtSize) => {
        if (abandoned) throw new HttpError(499, 'Client closed the request', 499)
        return chargeForPuzzle(tx, payer, puzzleCredits(builtSize, difficulty), puzzleId)
      })
      return ok(res, puzzle, 201)
    } finally {
      const left = (building.get(holder) ?? 1) - 1
      if (left > 0) building.set(holder, left)
      else building.delete(holder)
    }
  })
)

/**
 * POST /puzzles/plays — a signed-in device reporting puzzles it was shown and how each word went
 * (`{ plays: [{ id, states }] }`, `states` one `WORD_STATES` index per word). Joins them to
 * the account's seen-list; answers how many were kept.
 */
puzzlesRouter.post(
  '/plays',
  rateLimit('plays', { limit: 600, windowMs: 60 * 60 * 1000 }),
  requireAuth,
  asyncHandler(async (req, res) => {
    const plays: unknown = req.body?.plays
    if (!Array.isArray(plays) || !plays.length || plays.length > MAX_SYNCED_PLAYS) return fail(res, 'Invalid plays', 400)
    const reports: PlayReport[] = []
    for (const play of plays as { id?: unknown; states?: unknown }[]) {
      if (!isPuzzleId(play?.id) || !isStateList(play.states, MAX_PUZZLE_WORDS)) return fail(res, 'Invalid plays', 400)
      reports.push({ id: play.id, states: play.states })
    }
    return ok(res, { kept: await savePlays(sessionOf(req).userId, reports) })
  })
)

/** GET /puzzles/:id — a stored puzzle; immutable, so caches may keep it. */
puzzlesRouter.get(
  '/:id',
  asyncHandler(async (req, res) => {
    if (!isPuzzleId(req.params.id)) return fail(res, 'Invalid puzzle id', 400, 400)
    const puzzle = await getPuzzle(req.params.id)
    if (!puzzle) return fail(res, 'Puzzle not found', 404, 404)
    res.setHeader('Cache-Control', 'public, max-age=86400, immutable')
    return ok(res, puzzle)
  })
)

/** POST /puzzles/:id/report — "this clue is wrong" for one word of the puzzle. */
puzzlesRouter.post(
  '/:id/report',
  rateLimit('report', { limit: 20, windowMs: 60 * 60 * 1000 }),
  asyncHandler(async (req, res) => {
    const { id } = req.params
    if (!isPuzzleId(id)) return fail(res, 'Invalid puzzle id', 400, 400)
    const reason = req.body?.reason
    if (!isReportReason(reason)) return fail(res, 'Unsupported reason', 400)
    const note = asTrimmedString(req.body?.note)
    if (reason === 'other' && (!note || note.length > MAX_REPORT_NOTE)) return fail(res, 'A note is required', 400)

    const refs = await puzzleWordRefs(id)
    if (!refs) return fail(res, 'Puzzle not found', 404, 404)
    const wordId = asInteger(req.body?.wordId, 0, refs.entryIds.length - 1)
    if (wordId === undefined) return fail(res, 'Invalid word', 400)

    await reportEntry(refs.entryIds[wordId]!, refs.clueIds[wordId]!, id, reporterKeyFor(req), reason, reason === 'other' ? note : undefined)
    return ok(res, null)
  })
)

/**
 * POST /puzzles/:id/help — `{ action, scope }`: pays for checking or revealing a letter, a word or
 * the whole puzzle, or for clearing wrong letters (`helpCredits`; no scope), on any stored puzzle.
 * The solution is already on the device; it applies the help once this answers with the balance
 * after the charge (null while billing is off). Refusals are the same 402s as a new puzzle's, and
 * charge nothing.
 */
puzzlesRouter.post(
  '/:id/help',
  rateLimit('help', { limit: 600, windowMs: 60 * 60 * 1000 }),
  asyncHandler(async (req, res) => {
    const { id } = req.params
    if (!isPuzzleId(id)) return fail(res, 'Invalid puzzle id', 400, 400)
    const action: unknown = req.body?.action
    if (!isHelpAction(action)) return fail(res, 'Unsupported action', 400)
    const scope: unknown = action === 'clearWrong' ? 'puzzle' : req.body?.scope
    if (!isHelpScope(scope)) return fail(res, 'Unsupported scope', 400)
    if (!(await puzzleWordRefs(id))) return fail(res, 'Puzzle not found', 404, 404)
    if (!config.billing.enabled) return ok(res, null)
    return ok(res, await chargeForHelp(payerOf(req, res), id, action, scope))
  })
)

/**
 * POST /puzzles/:id/print — `{ receipt? }`: pays `DAILY_PRINT_CREDITS` for saving a daily crossword
 * as PDF (free credits first) and answers with a receipt; the device builds the PDF. Sent again with
 * a receipt still good for this puzzle (10 minutes, until spent), it answers without charging. Not
 * a daily: 404 (its PDF is free). Refusals are the 402s of a new puzzle, and charge nothing.
 */
puzzlesRouter.post(
  '/:id/print',
  rateLimit('dailyPrint', { limit: 30, windowMs: 60 * 60 * 1000 }),
  asyncHandler(async (req, res) => {
    const { id } = req.params
    if (!isPuzzleId(id)) return fail(res, 'Invalid puzzle id', 400, 400)
    const receipt: unknown = req.body?.receipt
    if (receipt !== undefined && !isPrintReceipt(receipt)) return fail(res, 'Invalid receipt', 400)
    return ok(res, await printDaily(payerOf(req, res), id, receipt))
  })
)

/** POST /puzzles/:id/print/:receipt/done — the daily's PDF was made: the receipt is spent. */
puzzlesRouter.post(
  '/:id/print/:receipt/done',
  rateLimit('dailyPrintDone', { limit: 60, windowMs: 60 * 60 * 1000 }),
  asyncHandler(async (req, res) => {
    const { receipt } = req.params
    if (!isPrintReceipt(receipt)) return fail(res, 'Invalid receipt', 400)
    await spendPrintReceipt(payerOf(req, res), receipt)
    return ok(res, null)
  })
)

/** POST /puzzles/:id/result — how a game went; words revealed often are harder than labelled. */
puzzlesRouter.post(
  '/:id/result',
  rateLimit('result', { limit: 30, windowMs: 60 * 60 * 1000 }),
  asyncHandler(async (req, res) => {
    const { id } = req.params
    if (!isPuzzleId(id)) return fail(res, 'Invalid puzzle id', 400, 400)
    const refs = await puzzleWordRefs(id)
    if (!refs) return fail(res, 'Puzzle not found', 404, 404)

    const revealed = asIdArray(req.body?.revealedWordIds, refs.entryIds.length, 0)
      .map((wordId) => refs.entryIds[wordId])
      .filter((entryId): entryId is number => entryId !== undefined)
    await recordResult(id, req.body?.solved === true, revealed)
    return ok(res, null)
  })
)
