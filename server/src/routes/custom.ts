import { Router } from 'express'
import { isLanguageTag } from '../lib/alphabet.js'
import { fail, ok } from '../lib/api-response.js'
import {
  CUSTOM_MAX_INSTRUCTIONS_LENGTH,
  CUSTOM_MAX_MESSAGE_LENGTH,
  CUSTOM_MAX_SEED,
  CUSTOM_MAX_SOLVE_SECONDS,
  CUSTOM_MAX_SOLVER_NAME_LENGTH,
  CUSTOM_MAX_TITLE_LENGTH,
  type CustomItem,
} from '../lib/custom.js'
import { payerOf } from '../lib/payer.js'
import { CUSTOM_MAX_WORDS, isFormat } from '../lib/puzzle.js'
import { asInteger, isPuzzleId } from '../lib/request.js'
import { asyncHandler } from '../middleware/error.js'
import { rateLimit } from '../middleware/rateLimit.js'
import {
  type CustomLayoutRequest,
  customResults,
  getCustomPuzzle,
  isPrintReceipt,
  previewCustomLayout,
  printCustom,
  publishCustom,
  recordCustomSolve,
  spendPrintReceipt,
  startCustomPuzzle,
} from '../services/custom.js'

export const customRouter = Router()

/** Generous bounds for raw text: the shared checks give the precise verdict. */
const MAX_TAG_LENGTH = 35
const MAX_RAW_ANSWER = 100
const MAX_RAW_CLUE = 400

const asItems = (value: unknown): CustomItem[] | null => {
  if (!Array.isArray(value) || !value.length || value.length > CUSTOM_MAX_WORDS) return null
  const items: CustomItem[] = []
  for (const item of value as { answer?: unknown; clue?: unknown }[]) {
    const { answer, clue } = item ?? {}
    if (typeof answer !== 'string' || typeof clue !== 'string') return null
    if (answer.length > MAX_RAW_ANSWER || clue.length > MAX_RAW_CLUE) return null
    items.push({ answer, clue })
  }
  return items
}

const asLanguageTag = (value: unknown): string | null => {
  if (typeof value !== 'string' || !value || value.length > MAX_TAG_LENGTH || !isLanguageTag(value)) return null
  return Intl.getCanonicalLocales(value)[0]!
}

const CONTROL = /[\u0000-\u0008\u000B-\u001F\u007F]/g
const PROJECT_ID_PATTERN = /^[0-9A-Za-z]{12}$/

/**
 * Free text of the extras: trimmed, control characters dropped (line breaks kept where `multiline`),
 * at most `max` code points. `undefined` when it is not text or too long.
 */
const asExtraText = (value: unknown, max: number, multiline = false): string | undefined => {
  if (value === undefined || value === null) return ''
  if (typeof value !== 'string') return undefined
  let text = value.replace(/\r\n?/g, '\n').replace(CONTROL, '')
  if (!multiline) text = text.replace(/\s+/g, ' ')
  text = text.trim()
  return [...text].length <= max ? text : undefined
}

/** The body every layout-taking route shares, or the refusal to send. */
const readLayoutRequest = (body: unknown): CustomLayoutRequest | string => {
  const { lang: rawLang, format, seed: rawSeed, items: rawItems } = (body ?? {}) as Record<string, unknown>
  const lang = asLanguageTag(rawLang)
  if (!lang) return 'Unsupported language'
  if (!isFormat(format)) return 'Unsupported format'
  const seed = asInteger(rawSeed, 0, CUSTOM_MAX_SEED)
  if (seed === undefined) return 'Invalid seed'
  const items = asItems(rawItems)
  if (!items) return 'Invalid words'
  return { lang, format, seed, items }
}

/**
 * POST /custom/layout — a preview grid for the creator's own words (`{ lang, format, seed, items }`,
 * blank rows left out). Free and stateless: nothing is stored, nothing is charged. The browser
 * gets the answers back (it sent them); a print or a publish re-runs this on the server.
 */
customRouter.post(
  '/layout',
  // A layout is a button press ("Build grid", "Shuffle"); 30 a minute is a fast hand.
  rateLimit('customLayout', { limit: 30, windowMs: 60_000 }),
  asyncHandler(async (req, res) => {
    const request = readLayoutRequest(req.body)
    if (typeof request === 'string') return fail(res, request, 400)
    return ok(res, previewCustomLayout(request))
  })
)

/**
 * POST /custom/print — `{ lang, format, seed, items, receipt? }`: pays `CUSTOM_ACTION_CREDITS` for a
 * print (free credits first) and answers with the grid the server laid out and a receipt; the
 * device builds the PDF. Sent again with a receipt still good for the same words (10 minutes, until
 * spent), it answers without charging, so a failed PDF is retried for free. Refusals are the 402s
 * and 429 of a new puzzle, and charge nothing.
 */
customRouter.post(
  '/print',
  rateLimit('customPrint', { limit: 30, windowMs: 60 * 60 * 1000 }),
  asyncHandler(async (req, res) => {
    const request = readLayoutRequest(req.body)
    if (typeof request === 'string') return fail(res, request, 400)
    const receipt: unknown = req.body?.receipt
    if (receipt !== undefined && !isPrintReceipt(receipt)) return fail(res, 'Invalid receipt', 400)
    return ok(res, await printCustom(payerOf(req, res), request, receipt))
  })
)

/** POST /custom/print/:receipt/done — the PDF was made: the receipt is spent. */
customRouter.post(
  '/print/:receipt/done',
  rateLimit('customPrintDone', { limit: 60, windowMs: 60 * 60 * 1000 }),
  asyncHandler(async (req, res) => {
    const { receipt } = req.params
    if (!isPrintReceipt(receipt)) return fail(res, 'Invalid receipt', 400)
    await spendPrintReceipt(payerOf(req, res), receipt)
    return ok(res, null)
  })
)

/**
 * POST /custom/publish — the layout request plus the extras (`title`, `instructions`, `wordBank`,
 * `helpAllowed`, `completionMessage`, `projectId?`) and, to republish, `puzzleId`. Pays
 * `CUSTOM_ACTION_CREDITS` in the transaction that writes the page; answers `{ id, version, billing }`.
 * Republishing someone else's puzzle is a 403; the refusals of a print otherwise.
 */
customRouter.post(
  '/publish',
  rateLimit('customPublish', { limit: 20, windowMs: 60 * 60 * 1000 }),
  asyncHandler(async (req, res) => {
    const request = readLayoutRequest(req.body)
    if (typeof request === 'string') return fail(res, request, 400)
    const body = req.body as Record<string, unknown>
    const title = asExtraText(body.title, CUSTOM_MAX_TITLE_LENGTH)
    const instructions = asExtraText(body.instructions, CUSTOM_MAX_INSTRUCTIONS_LENGTH, true)
    const completionMessage = asExtraText(body.completionMessage, CUSTOM_MAX_MESSAGE_LENGTH, true)
    if (title === undefined || instructions === undefined || completionMessage === undefined) return fail(res, 'Invalid extras', 400)
    if (typeof body.wordBank !== 'boolean' || typeof body.helpAllowed !== 'boolean') return fail(res, 'Invalid extras', 400)
    const { puzzleId, projectId } = body
    if (puzzleId !== undefined && !isPuzzleId(puzzleId)) return fail(res, 'Invalid puzzle id', 400, 400)
    if (projectId !== undefined && (typeof projectId !== 'string' || !PROJECT_ID_PATTERN.test(projectId))) return fail(res, 'Invalid project', 400)
    const published = await publishCustom(payerOf(req, res), {
      ...request,
      title,
      instructions,
      completionMessage,
      wordBank: body.wordBank,
      helpAllowed: body.helpAllowed,
      puzzleId,
      projectId,
    })
    return ok(res, published, puzzleId ? 200 : 201)
  })
)

/** GET /custom/puzzles/:id — a published puzzle. It changes when republished, so caches ask again. */
customRouter.get(
  '/puzzles/:id',
  asyncHandler(async (req, res) => {
    if (!isPuzzleId(req.params.id)) return fail(res, 'Invalid puzzle id', 400, 400)
    const puzzle = await getCustomPuzzle(req.params.id)
    if (!puzzle) return fail(res, 'Puzzle not found', 404, 404)
    res.setHeader('Cache-Control', 'no-cache')
    return ok(res, puzzle)
  })
)

/** POST /custom/puzzles/:id/start — a device opened the board of the live version (a play). */
customRouter.post(
  '/puzzles/:id/start',
  rateLimit('customStart', { limit: 120, windowMs: 60 * 60 * 1000 }),
  asyncHandler(async (req, res) => {
    if (!isPuzzleId(req.params.id)) return fail(res, 'Invalid puzzle id', 400, 400)
    if (!(await startCustomPuzzle(req.params.id))) return fail(res, 'Puzzle not found', 404, 404)
    return ok(res, null)
  })
)

/**
 * POST /custom/puzzles/:id/solve — `{ version, seconds, helped, name? }`: one solve per device and
 * version (the first time stays; sent again, only the name changes).
 */
customRouter.post(
  '/puzzles/:id/solve',
  rateLimit('customSolve', { limit: 60, windowMs: 60 * 60 * 1000 }),
  asyncHandler(async (req, res) => {
    const { id } = req.params
    if (!isPuzzleId(id)) return fail(res, 'Invalid puzzle id', 400, 400)
    const body = (req.body ?? {}) as Record<string, unknown>
    const version = asInteger(body.version, 1, 2 ** 31 - 1)
    const seconds = asInteger(body.seconds, 0, CUSTOM_MAX_SOLVE_SECONDS)
    const name = asExtraText(body.name, CUSTOM_MAX_SOLVER_NAME_LENGTH)
    if (version === undefined || seconds === undefined || typeof body.helped !== 'boolean' || name === undefined)
      return fail(res, 'Invalid solve', 400)
    return ok(res, await recordCustomSolve(payerOf(req, res), id, { version, seconds, helped: body.helped, name: name || null }))
  })
)

/** GET /custom/puzzles/:id/results — names, times and counts, for the holder who published it. */
customRouter.get(
  '/puzzles/:id/results',
  asyncHandler(async (req, res) => {
    if (!isPuzzleId(req.params.id)) return fail(res, 'Invalid puzzle id', 400, 400)
    res.setHeader('Cache-Control', 'private, no-store')
    return ok(res, await customResults(payerOf(req, res), req.params.id))
  })
)
