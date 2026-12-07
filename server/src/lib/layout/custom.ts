import { type Layout, layoutPuzzle, type LayoutWord } from './index.js'
import type { GridSpec, PuzzleFormat } from '../puzzle.js'

/**
 * The custom maker's layout (`docs/CUSTOM_PLAN.md`). The creator chose every word, so every word
 * is placed (same-stem words too) and the grid grows, from a tight box, until they all fit. The
 * first box that holds them all wins, so the grid is as compact as the attempts could make it.
 */
export type CustomLayoutResult =
  | { ok: true; layout: Layout }
  /** These words share no letter with the rest of the list: no grid can cross them in. */
  | { ok: false; reason: 'unconnectable'; words: number[] }
  /**
   * Not every word fitted, even in the largest box, within the attempts or the deadline. `words`
   * are the ones the fullest attempt left out: what the creator should change or link up.
   */
  | { ok: false; reason: 'noFit'; words: number[] }

export type CustomLayoutOptions = {
  seed: number
  /** Attempts per box size; tests pin it so a run is reproducible. */
  attemptsPerSize?: number
  /** Epoch ms after which no new box is tried. The first box always runs. */
  deadline?: number
}

/** The largest box tried: past it a grid stops being playable on a phone or printable on a page. */
export const CUSTOM_MAX_BOX: Record<PuzzleFormat, { width: number; height: number }> = {
  classic: { width: 32, height: 32 },
  scanword: { width: 26, height: 34 },
}

const DEFAULT_ATTEMPTS = 40

/**
 * Words outside the largest group of words that share letters (directly or through each other).
 * A grid only holds words that cross, so these can never be placed with the rest.
 */
export const unconnectable = (words: readonly (readonly string[])[]): number[] => {
  const parent = words.map((_, index) => index)
  const root = (index: number): number => {
    while (parent[index] !== index) index = parent[index] = parent[parent[index]!]!
    return index
  }
  const firstWithCell = new Map<string, number>()
  words.forEach((cells, index) => {
    for (const cell of cells) {
      const other = firstWithCell.get(cell)
      if (other === undefined) firstWithCell.set(cell, index)
      else parent[root(index)] = root(other)
    }
  })

  const sizes = new Map<number, number>()
  for (let index = 0; index < words.length; index++) sizes.set(root(index), (sizes.get(root(index)) ?? 0) + 1)
  let largest = -1
  for (const [group, size] of sizes) if (largest < 0 || size > sizes.get(largest)!) largest = group
  return words.flatMap((_, index) => (root(index) === largest ? [] : [index]))
}

/** Box sizes to try, smallest first: estimated from the letters to place, grown a step at a time. */
const boxes = (format: PuzzleFormat, words: readonly (readonly string[])[]): { width: number; height: number }[] => {
  const letters = words.reduce((sum, cells) => sum + cells.length, 0)
  const longest = Math.max(...words.map((cells) => cells.length))
  const max = CUSTOM_MAX_BOX[format]
  const sizes: { width: number; height: number }[] = []

  if (format === 'classic') {
    // Classic grids are cropped to what was placed, so the box only bounds how far they sprawl.
    for (let side = Math.max(longest, Math.ceil(Math.sqrt(letters * 2.5))); side <= max.width; side += 2) {
      sizes.push({ width: side, height: side })
    }
  } else {
    // Portrait, like the fixed sizes; a clue cell sits before each answer, and the longest goes down if it must.
    const area = (letters + words.length) * 2
    for (let width = Math.max(4, Math.ceil(Math.sqrt(area / 1.3))); width <= max.width; width++) {
      const height = Math.min(max.height, Math.max(longest + 1, Math.ceil(width * 1.3)))
      sizes.push({ width, height })
    }
  }
  return sizes.length ? sizes : [max]
}

export const layoutCustom = (
  format: PuzzleFormat,
  words: readonly (readonly string[])[],
  { seed, attemptsPerSize = DEFAULT_ATTEMPTS, deadline = Infinity }: CustomLayoutOptions
): CustomLayoutResult => {
  const outside = unconnectable(words)
  if (outside.length) return { ok: false, reason: 'unconnectable', words: outside }

  const candidates: LayoutWord[] = words.map((cells) => ({ cells, theme: false }))
  const sizes = boxes(format, words)
  for (let i = 0; i < sizes.length && (i === 0 || Date.now() < deadline); i++) {
    const spec: GridSpec = { ...sizes[i]!, minWords: words.length, maxWords: words.length }
    const layout = layoutPuzzle(format, candidates, spec, {
      seed: seed + i * 104_729,
      maxAttempts: attemptsPerSize,
      deadline,
      placeAll: true,
    })
    if (layout) return { ok: true, layout }
  }
  return { ok: false, reason: 'noFit', words: leftOut(format, candidates, seed, attemptsPerSize) }
}

/** The words the fullest attempt in the largest box could not place. */
const leftOut = (format: PuzzleFormat, candidates: readonly LayoutWord[], seed: number, attempts: number): number[] => {
  const spec: GridSpec = { ...CUSTOM_MAX_BOX[format], minWords: 1, maxWords: candidates.length }
  let fullest: Layout | null = null
  for (let i = 0; i < attempts; i++) {
    const layout = layoutPuzzle(format, candidates, spec, { seed: seed + i, maxAttempts: 1, placeAll: true })
    if (layout && (!fullest || layout.words.length > fullest.words.length)) fullest = layout
  }
  const placed = new Set(fullest?.words.map(({ word }) => word))
  return candidates.flatMap((_, index) => (placed.has(index) ? [] : [index]))
}
