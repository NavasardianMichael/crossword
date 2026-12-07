import { createHash, randomBytes } from 'node:crypto'
import { type BillingStatus, billingStatus, chargeForCustom, holderOf } from './billing.js'
import { config } from '../config.js'
import { checkCustomItems, type CustomGrid, type CustomItem, type CustomLayoutView, isCustomListReady } from '../lib/custom.js'
import { layoutCustom } from '../lib/layout/custom.js'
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
 * A print is paid, so it may wait for its layout longer than a preview: the same seed then always
 * reaches the grid the preview showed (attempts run in a fixed order).
 */
const PRINT_BUDGET_MS = 1000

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
  const result = layOut(request, PRINT_BUDGET_MS)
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
