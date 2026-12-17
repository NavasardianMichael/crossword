import { describe, expect, it } from 'vitest'
import { WORDS } from './fixtures'
import { isConnected, runs } from './invariants'
import { layoutPuzzle, type LayoutWord } from '../../../server/src/lib/layout/index.js'
import { GRID_SPECS, type PuzzleFormat, type PuzzleSize } from '../../../server/src/lib/puzzle.js'

/**
 * Invariants of every finished grid, fuzzed over many seeds. A grid that breaks one of these
 * shows the player a word nobody wrote a clue for, or a clue with nowhere to go.
 */
const words: LayoutWord[] = WORDS.map((word, index) => ({ cells: [...word], theme: index % 3 === 0 }))

const SEEDS = Array.from({ length: 60 }, (_, index) => index * 101 + 7)
const CASES: [PuzzleFormat, PuzzleSize][] = [
  ['classic', 'small'],
  ['classic', 'medium'],
  ['classic', 'large'],
  ['scanword', 'small'],
  ['scanword', 'medium'],
  ['scanword', 'large'],
]

describe.each(CASES)('%s %s layout', (format, size) => {
  const spec = GRID_SPECS[format][size]
  const plain = SEEDS.map((seed) => layoutPuzzle(format, words, spec, { seed, maxAttempts: 8 }))
  const refined = SEEDS.slice(0, 20).map((seed) => layoutPuzzle(format, words, spec, { seed, maxAttempts: 4, refineRounds: 30 }))
  const layouts = [...plain, ...refined]

  it('lays out a puzzle for every seed', () => {
    expect(layouts.filter((layout) => !layout).length).toBe(0)
  })

  it('places between minWords and maxWords, each word once and spelled from its candidate', () => {
    for (const layout of layouts) {
      if (!layout) continue
      expect(layout.words.length).toBeGreaterThanOrEqual(spec.minWords)
      expect(layout.words.length).toBeLessThanOrEqual(spec.maxWords)
      expect(new Set(layout.words.map(({ word }) => word)).size).toBe(layout.words.length)
      for (const { word, dir, row, col, length } of layout.words) {
        const cells = Array.from(
          { length },
          (_, k) => layout.solution[(row + (dir === 'down' ? k : 0)) * layout.width + col + (dir === 'across' ? k : 0)]
        )
        expect(cells).toEqual(words[word]!.cells)
      }
    }
  })

  it('has no letter run that is not a placed word', () => {
    for (const layout of layouts) {
      if (!layout) continue
      const placed = layout.words.map(({ row, col, dir, length }) => `${row},${col},${dir},${length}`).sort()
      expect(runs(layout)).toEqual(placed)
    }
  })

  it('is one connected grid', () => {
    for (const layout of layouts) if (layout) expect(isConnected(layout)).toBe(true)
  })

  it('never places two words of one stem', () => {
    for (const layout of layouts) {
      if (!layout) continue
      const placed = layout.words.map(({ word }) => WORDS[word]!)
      for (const a of placed) for (const b of placed) if (a !== b) expect(b.startsWith(a)).toBe(false)
    }
  })

  it('is reproducible from its seed', () => {
    const options = { seed: 42, maxAttempts: 4, refineRounds: 10 }
    expect(layoutPuzzle(format, words, spec, options)).toEqual(layoutPuzzle(format, words, spec, options))
  })

  it('places more words when it refines its best grid', () => {
    const placed = (list: typeof layouts) => list.reduce((sum, layout) => sum + (layout?.words.length ?? 0), 0) / list.length
    expect(placed(refined)).toBeGreaterThan(placed(plain))
  })

  it('keeps apart the words whose clues give each other away', () => {
    // Every even word conflicts with every odd one, so a grid holds only one kind.
    const conflicts = words.map((_, a) => words.flatMap((__, b) => (a % 2 === b % 2 ? [] : [b])))
    for (const seed of SEEDS.slice(0, 10)) {
      const layout = layoutPuzzle(format, words, { ...spec, minWords: 1 }, { seed, maxAttempts: 2, refineRounds: 10, conflicts })
      expect(new Set(layout!.words.map(({ word }) => word % 2)).size).toBe(1)
    }
  })

  if (format === 'classic') {
    it('numbers words in reading order', () => {
      for (const layout of layouts) {
        if (!layout) continue
        const starts = layout.words.map(({ row, col, number }) => ({ cell: row * layout.width + col, number: number! }))
        for (const a of starts) for (const b of starts) if (a.cell < b.cell) expect(a.number).toBeLessThan(b.number)
      }
    })
  } else {
    it('gives every word one clue cell beside its first letter, and at most two clues per cell', () => {
      for (const layout of layouts) {
        if (!layout) continue
        layout.words.forEach(({ row, col, dir, clueCell, arrow }, id) => {
          const cell = layout.cells[clueCell!]!
          expect(cell.k === 'C' && cell.clues.includes(id)).toBe(true)
          const expected = {
            right: [row, col - 1, 'across'],
            downRight: [row - 1, col, 'across'],
            down: [row - 1, col, 'down'],
            rightDown: [row, col - 1, 'down'],
          }[arrow!]
          expect([Math.floor(clueCell! / layout.width), clueCell! % layout.width, dir]).toEqual(expected)
        })
        for (const cell of layout.cells) if (cell.k === 'C') expect(cell.clues.length).toBeLessThanOrEqual(2)
      }
    })

    it('fills most of its rectangle', () => {
      const densities = layouts.flatMap((layout) =>
        layout ? [layout.cells.filter((cell) => cell.k !== 'B').length / layout.cells.length] : []
      )
      const average = densities.reduce((sum, density) => sum + density, 0) / densities.length
      console.info(`${format} ${size}: average fill ${(average * 100).toFixed(0)}%`)
      expect(average).toBeGreaterThan(0.5)
    })
  }
})
