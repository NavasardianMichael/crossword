import type { CustomGrid } from '@constants/custom'
import type { PuzzleFormat } from '@constants/puzzle'
import type { CustomUseCase } from '@constants/routes'

/**
 * The sample on each use-case page of the maker (`/[lang]/custom/teachers`): a small finished
 * puzzle, written natively for that language's page, never translated from another one. The page
 * shows its grid (laid out ahead, `layouts/<locale>.json`, by `scripts/custom-samples.ts`), and
 * "Start with these words" opens it in the maker. `tests/unit/customSamples.spec.ts` checks every
 * sample with the maker's own rules and that the stored grids are still what the layout makes.
 */
export type CustomSampleItem = { answer: string; clue: string }

export type CustomSample = {
  /**
   * The puzzle's language, a BCP-47 tag: the page's own, except the learners' sample, which is a
   * vocabulary list in another language with clues in the page's (English; Spanish on `/en/`).
   */
  lang: string
  format: PuzzleFormat
  title: string
  instructions: string
  /** Shown when solved; only the gifts sample has one. */
  completionMessage?: string
  /** 8 to 10 words, every one crossing another. */
  items: CustomSampleItem[]
}

export type CustomSamples = Record<CustomUseCase, CustomSample>

/** A sample's grid, as `POST /custom/layout` would draw it for `seed`. */
export type CustomSampleLayouts = {
  /** The layout engine's `LAYOUT_VERSION` they were made with. */
  layoutVersion: number
  samples: Record<CustomUseCase, { seed: number; grid: CustomGrid }>
}
