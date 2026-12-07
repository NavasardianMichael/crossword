import { checkCustomItems, type CustomItem, type CustomLayoutView, isCustomListReady } from '../lib/custom.js'
import { layoutCustom } from '../lib/layout/custom.js'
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
export const previewCustomLayout = ({ lang, format, seed, items }: CustomLayoutRequest): CustomLayoutView => {
  const check = checkCustomItems(items, lang, format)
  // The editor refuses to send these; a request that does anyway gets no layout.
  if (check.rows.length !== check.count || !isCustomListReady(check)) throw new HttpError(400, 'Invalid word list', 400)

  const result = layoutCustom(
    format,
    check.rows.map(({ cells }) => cells),
    { seed, deadline: Date.now() + LAYOUT_BUDGET_MS }
  )
  if (!result.ok) return { ok: false, reason: result.reason, words: result.words }

  const { width, height, cells, words, solution } = result.layout
  return {
    ok: true,
    seed,
    grid: {
      width,
      height,
      cells,
      solution,
      words: words.map(({ word, ...placement }) => ({ id: word, ...placement })),
    },
  }
}
