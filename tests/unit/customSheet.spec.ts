import { describe, expect, it } from 'vitest'
import type { CustomGrid } from '@constants/custom'
import { sheetOf } from '@helpers/custom/sheet'
import { toCellsIn } from '../../server/src/lib/alphabet.js'
import { layoutCustom } from '../../server/src/lib/layout/custom.js'

/**
 * A custom grid's words carry the creator's row (`id`), but a scanword's clue cells name words by
 * their place in the layout's list: the sheet must keep that order, or a cell prints another clue.
 */
const ANSWERS = ['planet', 'orbit', 'comet', 'moon', 'star', 'meteor', 'nebula', 'rocket', 'galaxy', 'crater']

const gridOf = (format: 'classic' | 'scanword', seed: number): CustomGrid => {
  const result = layoutCustom(
    format,
    ANSWERS.map((answer) => toCellsIn(answer, 'en')),
    { seed, deadline: Date.now() + 2000 }
  )
  if (!result.ok) throw new Error('expected a layout')
  const { width, height, cells, words, solution } = result.layout
  return { width, height, cells, solution, words: words.map(({ word, ...placement }) => ({ id: word, ...placement })) }
}

describe('sheetOf', () => {
  it('keeps a scanword clue cell on the words that start from it, with their own clues', () => {
    for (let seed = 1; seed <= 8; seed++) {
      const grid = gridOf('scanword', seed)
      const sheet = sheetOf(grid, { lang: 'en', format: 'scanword' }, ANSWERS.map((answer) => `clue of ${answer}`))
      sheet.cells.forEach((cell, index) => {
        if (cell.k !== 'C') return
        for (const place of cell.clues) {
          const word = sheet.words[place]!
          expect(word.clueCell).toBe(index)
          const answer = Array.from({ length: word.length }, (_, k) =>
            sheet.solution[word.dir === 'across' ? word.row * sheet.width + word.col + k : (word.row + k) * sheet.width + word.col]
          ).join('')
          expect(word.clue).toBe(`clue of ${answer}`)
        }
      })
    }
  })

  it('lists a classic sheet by number, across first', () => {
    const sheet = sheetOf(gridOf('classic', 3), { lang: 'en', format: 'classic' }, ANSWERS)
    const order = sheet.words.map((word) => [word.number!, word.dir === 'across' ? 0 : 1])
    expect(order).toEqual([...order].sort((a, b) => a[0]! - b[0]! || a[1]! - b[1]!))
  })
})
