import { describe, expect, it } from 'vitest'
import { WORDS } from './fixtures'
import { isConnected, runs } from './invariants'
import { toCellsIn } from '../../../server/src/lib/alphabet.js'
import { unconnectable } from '../../../server/src/lib/custom.js'
import { CUSTOM_MAX_BOX, layoutCustom } from '../../../server/src/lib/layout/custom.js'
import type { Layout } from '../../../server/src/lib/layout/index.js'
import { createRandom, randomInt } from '../../../server/src/lib/layout/rng.js'
import { CUSTOM_MAX_WORDS, CUSTOM_MIN_WORDS, FORMATS, type PuzzleFormat } from '../../../server/src/lib/puzzle.js'

/**
 * The custom maker places every word the creator typed. Fuzzed over random lists of every allowed
 * size: a list lays out completely, inside the largest box, keeping every grid invariant. A few
 * lists cannot be built at all (two words whose only shared letters force a flush pair): those must
 * say which words were left out.
 */
const placesAll = (layout: Layout, words: readonly (readonly string[])[], format: PuzzleFormat) => {
  expect(layout.words.map(({ word }) => word).sort((a, b) => a - b)).toEqual(words.map((_, index) => index))
  for (const { word, dir, row, col, length } of layout.words) {
    const cells = Array.from(
      { length },
      (_, k) => layout.solution[(row + (dir === 'down' ? k : 0)) * layout.width + col + (dir === 'across' ? k : 0)]
    )
    expect(cells).toEqual(words[word])
  }
  const placed = layout.words.map(({ row, col, dir, length }) => `${row},${col},${dir},${length}`).sort()
  expect(runs(layout)).toEqual(placed)
  expect(isConnected(layout)).toBe(true)
  expect(layout.width).toBeLessThanOrEqual(CUSTOM_MAX_BOX[format].width)
  expect(layout.height).toBeLessThanOrEqual(CUSTOM_MAX_BOX[format].height)
  if (format === 'scanword') {
    layout.words.forEach(({ clueCell }, id) => {
      const cell = layout.cells[clueCell!]!
      expect(cell.k === 'C' && cell.clues.includes(id)).toBe(true)
    })
  }
}

const randomList = (seed: number): string[][] => {
  const random = createRandom(seed)
  const count = CUSTOM_MIN_WORDS + randomInt(random, CUSTOM_MAX_WORDS - CUSTOM_MIN_WORDS + 1)
  const pool = [...WORDS]
  return Array.from({ length: count }, () => [...pool.splice(randomInt(random, pool.length), 1)[0]!])
}

const LISTS = Array.from({ length: 40 }, (_, index) => randomList(index * 131 + 3))

describe.each(FORMATS)('%s custom layout', (format) => {
  it('places every word of nearly every random 5–50 word list, and names what it left out', () => {
    const times: number[] = []
    let failed = 0
    LISTS.forEach((words, index) => {
      const started = performance.now()
      const result = layoutCustom(format, words, { seed: index })
      times.push(performance.now() - started)
      if (result.ok) {
        placesAll(result.layout, words, format)
        return
      }
      failed++
      expect(result.reason).toBe('noFit')
      expect(result.words.length, `list ${index}`).toBeGreaterThan(0)
    })
    expect(failed).toBeLessThanOrEqual(LISTS.length * 0.05)
    const sorted = [...times].sort((a, b) => a - b)
    console.info(`${format} custom: median ${sorted[sorted.length >> 1]!.toFixed(0)} ms, max ${sorted.at(-1)!.toFixed(0)} ms`)
  })

  it('keeps words of one stem, which the pool layouts never pair', () => {
    const words = ['water', 'waterfall', 'rain', 'raincoat', 'river', 'tear'].map((word) => [...word])
    const result = layoutCustom(format, words, { seed: 1 })
    expect(result.ok).toBe(true)
    if (result.ok) placesAll(result.layout, words, format)
  })

  it('places two-letter words and lists of short words only', () => {
    const words = ['ox', 'to', 'nod', 'dot', 'toe'].map((word) => [...word])
    const result = layoutCustom(format, words, { seed: 2 })
    expect(result.ok).toBe(true)
    if (result.ok) placesAll(result.layout, words, format)
  })

  it('lays out a script outside the site locales, in grapheme cells', () => {
    const words = ['სახლი', 'წყალი', 'ქალაქი', 'წიგნი', 'სკოლა', 'ძაღლი', 'კალამი', 'ლიმონი'].map((word) => toCellsIn(word, 'ka'))
    const result = layoutCustom(format, words, { seed: 3 })
    expect(result.ok).toBe(true)
    if (result.ok) placesAll(result.layout, words, format)
  })

  it('is reproducible from its seed', () => {
    expect(layoutCustom(format, LISTS[0]!, { seed: 42 })).toEqual(layoutCustom(format, LISTS[0]!, { seed: 42 }))
  })
})

describe('a list no grid can hold', () => {
  it('names the words left out', () => {
    // `jar` and `yak` can only meet at their one `a`, and every way of doing that lays two words flush.
    const words = ['stone', 'jar', 'dragon', 'pine', 'yak'].map((word) => [...word])
    const result = layoutCustom('classic', words, { seed: 1 })
    expect(result.ok).toBe(false)
    if (result.ok) return
    expect(result.reason).toBe('noFit')
    expect(result.words.length).toBeGreaterThan(0)
    expect(result.words.every((index) => index >= 0 && index < words.length)).toBe(true)
  })
})

describe('unconnectable', () => {
  it('flags words that share no letter with the rest', () => {
    const words = ['apple', 'pear', 'plum', 'xyz'].map((word) => [...word])
    expect(unconnectable(words)).toEqual([3])
    expect(layoutCustom('classic', words, { seed: 1 })).toEqual({ ok: false, reason: 'unconnectable', words: [3] })
  })

  it('flags a smaller group that links only within itself', () => {
    expect(unconnectable(['cat', 'act', 'tac', 'dog', 'god'].map((word) => [...word]))).toEqual([3, 4])
  })

  it('accepts a list joined only through other words', () => {
    expect(unconnectable(['ab', 'bc', 'cd', 'de'].map((word) => [...word]))).toEqual([])
  })
})
