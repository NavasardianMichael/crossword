import { createHash, randomBytes } from 'node:crypto'
import { type BillingStatus, billingStatus, chargeForCustom, holderOf } from './billing.js'
import { isListed, reviewAfterSolve, reviewListing } from './customListing.js'
import { config } from '../config.js'
import {
  checkCustomItems,
  type CustomGrid,
  type CustomItem,
  type CustomLayoutView,
  type CustomPuzzleView,
  type CustomResultsView,
  isCustomListReady,
} from '../lib/custom.js'
import { layoutCustom } from '../lib/layout/custom.js'
import { LAYOUT_VERSION } from '../lib/layout/index.js'
import type { Payer } from '../lib/payer.js'
import { prisma } from '../lib/prisma.js'
import type { PuzzleFormat } from '../lib/puzzle.js'
import { HttpError } from '../middleware/error.js'

/**
 * The custom maker (`docs/CUSTOM_PLAN.md`): the creator's own words, never the pool's. Nothing
 * here touches `Entry`, the seen-lists or Gemini.
 */

/** Layout runs on the event loop: one request may hold it this long (plus a short hint pass). */
const LAYOUT_BUDGET_MS = 250

export type CustomLayoutRequest = { lang: string; format: PuzzleFormat; seed: number; items: CustomItem[] }

/**
 * The creator's preview: the same checks the editor runs, then the layout for this seed.
 * Deterministic from (words, format, seed, `LAYOUT_VERSION`) unless the time budget runs out.
 */
const invalidList = () => new HttpError(400, 'Invalid word list', 400)

/** The checks the editor runs (a 400 when they fail), then the layout for this seed. */
const layOut = ({ lang, format, seed, items }: CustomLayoutRequest, budgetMs: number) => {
  const check = checkCustomItems(items, lang, format)
  // The editor refuses to send these; a request that does anyway gets no layout.
  if (check.rows.length !== check.count || !isCustomListReady(check)) throw invalidList()
  return layoutCustom(
    format,
    check.rows.map(({ cells }) => cells),
    { seed, deadline: Date.now() + budgetMs }
  )
}

const toGrid = ({ width, height, cells, words, solution }: Extract<ReturnType<typeof layoutCustom>, { ok: true }>['layout']): CustomGrid => ({
  width,
  height,
  cells,
  solution,
  words: words.map(({ word, ...placement }) => ({ id: word, ...placement })),
})

/**
 * The creator's preview: the same checks the editor runs, then the layout for this seed.
 * Deterministic from (words, format, seed, `LAYOUT_VERSION`) unless the time budget runs out.
 */
export const previewCustomLayout = (request: CustomLayoutRequest): CustomLayoutView => {
  const result = layOut(request, LAYOUT_BUDGET_MS)
  if (!result.ok) return { ok: false, reason: result.reason, words: result.words }
  return { ok: true, seed: request.seed, grid: toGrid(result.layout) }
}

// --- Print ------------------------------------------------------------------------------------

/** A paid print may be fetched again, without paying, this long — until the PDF is reported made. */
export const PRINT_RECEIPT_MS = 10 * 60 * 1000

/**
 * A print or a publish is paid, so it may wait for its layout longer than a preview: the same seed
 * then always reaches the grid the preview showed (attempts run in a fixed order).
 */
const PAID_BUDGET_MS = 1000

const RECEIPT_PATTERN = /^[A-Za-z0-9_-]{22}$/

export const isPrintReceipt = (value: unknown): value is string => typeof value === 'string' && RECEIPT_PATTERN.test(value)

/** What was paid for: the receipt is good only for exactly these words, clues, language, format and seed. */
const contentKeyOf = ({ lang, format, seed, items }: CustomLayoutRequest): string =>
  createHash('sha256')
    .update(JSON.stringify([lang, format, seed, items.map(({ answer, clue }) => [answer.trim(), clue.trim()])]))
    .digest('hex')

export type CustomPrintView = {
  /** Sent back with the same words to fetch the grid again for free, while it holds. */
  receipt: string
  grid: CustomGrid
  /** False when a held receipt paid for it. */
  charged: boolean
  /** The balance after the charge; null while billing is off. */
  billing: BillingStatus | null
}

/**
 * POST /custom/print: the server re-runs the checks and the layout itself (never trusting a grid
 * from the device), then charges `CUSTOM_ACTION_CREDITS` in the transaction that writes the
 * receipt. With a receipt still good for these exact words, it answers again without charging.
 */
export const printCustom = async (payer: Payer, request: CustomLayoutRequest, receipt?: string): Promise<CustomPrintView> => {
  const result = layOut(request, PAID_BUDGET_MS)
  // The device prints only a grid it has; words that did not fit are a stale or forged request.
  if (!result.ok) throw invalidList()
  const grid = toGrid(result.layout)
  const holder = holderOf(payer)
  const contentKey = contentKeyOf(request)
  const billing = async () => (config.billing.enabled ? billingStatus(payer) : null)

  if (receipt) {
    const held = await prisma.customPrint.findUnique({ where: { id: receipt } })
    const good =
      held && held.holder === holder && held.contentKey === contentKey && !held.usedAt && Date.now() - held.createdAt.getTime() < PRINT_RECEIPT_MS
    if (good) return { receipt, grid, charged: false, billing: await billing() }
  }

  const id = randomBytes(16).toString('base64url')
  await prisma.$transaction(async (tx) => {
    await tx.customPrint.create({
      data: { id, holder, contentKey, lang: request.lang, format: request.format, words: request.items.length },
    })
    if (config.billing.enabled) await chargeForCustom(tx, payer, 'customPrint', id)
  })
  return { receipt: id, grid, charged: true, billing: await billing() }
}

/** The device made the PDF: the receipt is spent. Only its holder can spend it; anything else is a no-op. */
export const spendPrintReceipt = async (payer: Payer, receipt: string): Promise<void> => {
  await prisma.customPrint.updateMany({ where: { id: receipt, holder: holderOf(payer), usedAt: null }, data: { usedAt: new Date() } })
}

// --- Publish ----------------------------------------------------------------------------------

const PUZZLE_ID_ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
const newCustomPuzzleId = (): string =>
  [...randomBytes(10)].map((byte) => PUZZLE_ID_ALPHABET[byte % PUZZLE_ID_ALPHABET.length]).join('')

export type CustomPublishRequest = CustomLayoutRequest & {
  /** Republishing: the puzzle to update (its creator only). */
  puzzleId?: string
  /** The device project it comes from. */
  projectId?: string
  title: string
  instructions: string
  wordBank: boolean
  helpAllowed: boolean
  completionMessage: string
}

export type CustomPublishView = {
  id: string
  version: number
  /** The balance after the charge; null while billing is off. */
  billing: BillingStatus | null
}

type StoredView = Omit<CustomPuzzleView, 'id' | 'version' | 'listed' | 'publishedAt' | 'updatedAt'>

const notFound = () => new HttpError(404, 'Puzzle not found', 404)
const notOwner = () => new HttpError(403, 'Not your puzzle', 403)

/**
 * POST /custom/publish: the server lays the words out again (never trusting a grid from the
 * device) and writes the page, charging `CUSTOM_ACTION_CREDITS` in the same transaction. With a
 * `puzzleId` it republishes: same link, the version goes up, and only the holder who published it
 * may (a guest's puzzles move to the account when that device signs in: `claimGuestPuzzles`).
 */
export const publishCustom = async (payer: Payer, request: CustomPublishRequest): Promise<CustomPublishView> => {
  const result = layOut(request, PAID_BUDGET_MS)
  if (!result.ok) throw invalidList()
  const grid = toGrid(result.layout)
  const holder = holderOf(payer)
  const data: StoredView = {
    lang: request.lang,
    format: request.format,
    title: request.title,
    instructions: request.instructions,
    width: grid.width,
    height: grid.height,
    cells: grid.cells,
    words: grid.words.map((word) => ({ ...word, clue: request.items[word.id]!.clue.trim() })),
    solution: grid.solution,
    wordBank: request.wordBank,
    helpAllowed: request.helpAllowed,
    completionMessage: request.completionMessage,
  }
  const columns = {
    lang: request.lang,
    format: request.format,
    layoutVersion: LAYOUT_VERSION,
    data,
    helpAllowed: request.helpAllowed,
    ...(request.projectId ? { projectId: request.projectId } : {}),
  }
  const billing = async () => (config.billing.enabled ? billingStatus(payer) : null)

  if (request.puzzleId) {
    const id = request.puzzleId
    const existing = await prisma.customPuzzle.findUnique({ where: { id }, select: { ownerHolder: true } })
    if (!existing) throw notFound()
    if (existing.ownerHolder !== holder) throw notOwner()
    const { version } = await prisma.$transaction(async (tx) => {
      const updated = await tx.customPuzzle.update({ where: { id }, data: { ...columns, version: { increment: 1 } }, select: { version: true } })
      if (config.billing.enabled) await chargeForCustom(tx, payer, 'customPublish', `${id}:${updated.version}`)
      return updated
    })
    // A new version starts with no solves: a listed page waits for the checks again.
    await reviewListing(id)
    return { id, version, billing: await billing() }
  }

  const id = newCustomPuzzleId()
  await prisma.$transaction(async (tx) => {
    await tx.customPuzzle.create({ data: { id, ownerHolder: holder, ...columns } })
    if (config.billing.enabled) await chargeForCustom(tx, payer, 'customPublish', `${id}:1`)
  })
  return { id, version: 1, billing: await billing() }
}

/**
 * Signing in on a device that published as a guest: those pages move to the account, so the creator
 * keeps republishing them and reading their results there (and on every other device of the account).
 * Only the pages of this device's guest cookie move. Answers how many did.
 */
export const claimGuestPuzzles = async (userId: string, guestId: string): Promise<number> => {
  const { count } = await prisma.customPuzzle.updateMany({ where: { ownerHolder: `guest:${guestId}` }, data: { ownerHolder: `user:${userId}` } })
  return count
}

/** A published puzzle as its page shows it, or null. */
export const getCustomPuzzle = async (id: string): Promise<CustomPuzzleView | null> => {
  const puzzle = await prisma.customPuzzle.findUnique({
    where: { id },
    select: { data: true, version: true, publishedAt: true, updatedAt: true, indexedAt: true, unlistedAt: true },
  })
  if (!puzzle) return null
  return {
    id,
    version: puzzle.version,
    ...(puzzle.data as StoredView),
    listed: isListed(puzzle),
    publishedAt: puzzle.publishedAt.toISOString(),
    updatedAt: puzzle.updatedAt.toISOString(),
  }
}

/** A device started the board of this version: one more play. False when there is no such puzzle. */
export const startCustomPuzzle = async (id: string): Promise<boolean> => {
  const { count } = await prisma.customPuzzle.updateMany({ where: { id }, data: { playCount: { increment: 1 } } })
  return count > 0
}

/** The solver's device, as the results count it: an account, or a guest device's cookie. */
const deviceKeyOf = (payer: Payer): string => createHash('sha256').update(holderOf(payer)).digest('hex')

export type CustomSolveRequest = { version: number; seconds: number; helped: boolean; name: string | null }

/**
 * A solve, one per device per version: the first one keeps its time; sent again (the solver typed a
 * name), it only changes the name. A solve of a version that is no longer live is ignored
 * (`recorded: false`): the solver's board has started over by then.
 */
export const recordCustomSolve = async (payer: Payer, id: string, solve: CustomSolveRequest): Promise<{ recorded: boolean }> => {
  const puzzle = await prisma.customPuzzle.findUnique({ where: { id }, select: { version: true } })
  if (!puzzle) throw notFound()
  if (puzzle.version !== solve.version) return { recorded: false }
  const deviceKey = deviceKeyOf(payer)
  const key = { puzzleId_version_deviceKey: { puzzleId: id, version: solve.version, deviceKey } }

  const existing = await prisma.customSolve.findUnique({ where: key, select: { id: true } })
  if (existing) {
    if (solve.name !== null) await prisma.customSolve.update({ where: key, data: { name: solve.name } })
    return { recorded: true }
  }
  try {
    await prisma.$transaction([
      prisma.customSolve.create({
        data: { puzzleId: id, version: solve.version, deviceKey, seconds: solve.seconds, helped: solve.helped, name: solve.name },
      }),
      prisma.customPuzzle.update({ where: { id }, data: { solveCount: { increment: 1 } } }),
    ])
  } catch (error) {
    // Two sends at once from one device: the other one counted it.
    if ((error as { code?: string }).code !== 'P2002') throw error
    if (solve.name !== null) await prisma.customSolve.update({ where: key, data: { name: solve.name } })
    return { recorded: true }
  }
  // A new device's solve may be the one a public page waited for.
  await reviewAfterSolve(id)
  return { recorded: true }
}

/** The most solves the results list; the counts cover every one. */
const RESULTS_LIMIT = 500

/** The creator's results: counts, then every solve (names and times), the live version's first. */
export const customResults = async (payer: Payer, id: string): Promise<CustomResultsView> => {
  const puzzle = await prisma.customPuzzle.findUnique({
    where: { id },
    select: { ownerHolder: true, version: true, playCount: true, solveCount: true },
  })
  if (!puzzle) throw notFound()
  if (puzzle.ownerHolder !== holderOf(payer)) throw notOwner()
  const solves = await prisma.customSolve.findMany({
    where: { puzzleId: id },
    orderBy: [{ version: 'desc' }, { seconds: 'asc' }],
    take: RESULTS_LIMIT,
    select: { name: true, seconds: true, helped: true, version: true, createdAt: true },
  })
  return {
    version: puzzle.version,
    playCount: puzzle.playCount,
    solveCount: puzzle.solveCount,
    solves: solves.map(({ createdAt, ...solve }) => ({ ...solve, at: createdAt.toISOString() })),
  }
}
