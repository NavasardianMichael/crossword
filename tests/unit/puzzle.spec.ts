import { describe, expect, it } from 'vitest'
import { ALPHABETS, COMBINERS, foldTyped, OPEN_LOCALES } from '@constants/alphabet'
import { KEY_CODE_LETTERS, KEYBOARD_ROWS } from '@constants/keyboards'
import { LOCALES, type PuzzleView, WORD_STATES } from '@constants/puzzle'
import { checkCells, isSolved, MARK_LOCKED, MARK_REVEALED, MARK_WRONG, revealCells, scopeCells, wordStates, wouldCheck, wouldReveal } from '@helpers/puzzle/check'
import { activeWord, afterType, moveCursor, nextWord, previousInWord, selectCell } from '@helpers/puzzle/cursor'
import { buildModel } from '@helpers/puzzle/model'
import { mergeSeen } from '@helpers/puzzle/seen'

/**
 *   C A T
 *   O · ·
 *   W · ·
 */
const puzzle: PuzzleView = {
  id: 'abcdefghij',
  locale: 'en',
  format: 'classic',
  topic: 'animals',
  difficulty: 1,
  width: 3,
  height: 3,
  cells: [{ k: 'L', n: 1 }, { k: 'L' }, { k: 'L' }, { k: 'L' }, { k: 'B' }, { k: 'B' }, { k: 'L' }, { k: 'B' }, { k: 'B' }],
  words: [
    { id: 0, dir: 'across', row: 0, col: 0, length: 3, number: 1, clue: 'Purring pet', entryId: 10 },
    { id: 1, dir: 'down', row: 0, col: 0, length: 3, number: 1, clue: 'Dairy animal', entryId: 11 },
  ],
  solution: ['c', 'a', 't', 'o', '', '', 'w', '', ''],
  createdAt: '2026-10-25T00:00:00.000Z',
}
const model = buildModel(puzzle)
const empty = () => new Array<string>(9).fill('')

describe('model', () => {
  it('knows which words run through each cell', () => {
    expect(model.wordCells).toEqual([
      [0, 1, 2],
      [0, 3, 6],
    ])
    expect(model.across[0]).toBe(0)
    expect(model.down[0]).toBe(1)
    expect(model.down[1]).toBe(-1)
  })
})

describe('cursor', () => {
  it('turns on a second tap of a crossing cell, and keeps the direction a cell has', () => {
    const start = { cell: 0, dir: 'across' as const }
    expect(selectCell(model, start, 0)).toEqual({ cell: 0, dir: 'down' })
    expect(selectCell(model, start, 1)).toEqual({ cell: 1, dir: 'across' })
    expect(selectCell(model, start, 3)).toEqual({ cell: 3, dir: 'down' })
  })

  it('advances within the word, skipping filled cells, then moves to the next unfinished word', () => {
    const entries = empty()
    entries[0] = 'c'
    expect(afterType(puzzle, model, entries, { cell: 0, dir: 'across' }, true)).toEqual({ cell: 1, dir: 'across' })
    entries[1] = 'a'
    entries[2] = 't'
    expect(afterType(puzzle, model, entries, { cell: 2, dir: 'across' }, true)).toEqual({ cell: 3, dir: 'down' })
  })

  it('turns on a perpendicular arrow before it moves', () => {
    expect(moveCursor(puzzle, model, { cell: 0, dir: 'across' }, 'down')).toEqual({ cell: 0, dir: 'down' })
    expect(moveCursor(puzzle, model, { cell: 0, dir: 'down' }, 'down')).toEqual({ cell: 3, dir: 'down' })
    expect(moveCursor(puzzle, model, { cell: 2, dir: 'across' }, 'right')).toEqual({ cell: 2, dir: 'across' })
  })

  it('steps back within a word and stops at its start', () => {
    expect(previousInWord(puzzle, model, { cell: 2, dir: 'across' })).toEqual({ cell: 1, dir: 'across' })
    expect(previousInWord(puzzle, model, { cell: 0, dir: 'across' })).toEqual({ cell: 0, dir: 'across' })
  })

  it('jumps to the next word in clue order, wrapping round', () => {
    expect(nextWord(puzzle, model, empty(), { cell: 1, dir: 'across' })).toEqual({ cell: 0, dir: 'down' })
    expect(activeWord(model, nextWord(puzzle, model, empty(), { cell: 3, dir: 'down' }))).toBe(0)
  })
})

describe('check and reveal', () => {
  it('flags wrong letters, locks right ones, and ignores empty cells', () => {
    const entries = empty()
    entries[0] = 'c'
    entries[1] = 'x'
    const marks = new Array<number>(9).fill(0)
    expect(checkCells(puzzle, entries, marks, [0, 1, 2])).toBe(1)
    expect(marks[0]).toBe(MARK_LOCKED)
    expect(marks[1]).toBe(MARK_WRONG)
    expect(marks[2]).toBe(0)
  })

  it('reveals the solution and counts only cells that changed', () => {
    const entries = empty()
    entries[0] = 'c'
    const marks = new Array<number>(9).fill(0)
    expect(revealCells(puzzle, entries, marks, [0, 1, 2])).toBe(2)
    expect(entries.slice(0, 3)).toEqual(['c', 'a', 't'])
    expect(marks[1]).toBe(MARK_REVEALED | MARK_LOCKED)
  })

  it('pays for a check only when it would tell something new, and for a reveal only when it changes a letter', () => {
    const entries = empty()
    const marks = new Array<number>(9).fill(0)
    expect(wouldCheck(entries, marks, [0, 1, 2])).toBe(false)
    entries[0] = 'c'
    entries[1] = 'x'
    expect(wouldCheck(entries, marks, [0, 1, 2])).toBe(true)
    checkCells(puzzle, entries, marks, [0, 1, 2])
    expect(wouldCheck(entries, marks, [0, 1, 2])).toBe(false)
    entries[2] = 't'
    expect(wouldCheck(entries, marks, [0, 1, 2])).toBe(true)

    expect(wouldReveal(puzzle, ['c', 'a', 't', 'o', '', '', 'w', '', ''], [0, 1, 2])).toBe(false)
    expect(wouldReveal(puzzle, entries, [0, 1, 2])).toBe(true)
  })

  it('covers the cursor\'s letter, its word, or every letter', () => {
    const down = { cell: 3, dir: 'down' as const }
    expect(scopeCells(puzzle, model, down, 'cell')).toEqual([3])
    expect(scopeCells(puzzle, model, down, 'word')).toEqual([0, 3, 6])
    expect(scopeCells(puzzle, model, { cell: 1, dir: 'across' }, 'word')).toEqual([0, 1, 2])
    expect(scopeCells(puzzle, model, down, 'puzzle')).toEqual([0, 1, 2, 3, 6])
  })

  it('is solved only when every letter matches', () => {
    expect(isSolved(puzzle, ['c', 'a', 't', 'o', '', '', 'w', '', ''])).toBe(true)
    expect(isSolved(puzzle, ['c', 'a', 't', 'o', '', '', '', '', ''])).toBe(false)
  })
})

describe('word states', () => {
  const states = (entries: string[], marks: number[]) => wordStates(puzzle, model.wordCells, entries, marks).map((code) => WORD_STATES[code])

  it('keeps a word open until every letter is right', () => {
    const entries = empty()
    entries[0] = 'c'
    entries[1] = 'a'
    entries[2] = 'x'
    expect(states(entries, new Array<number>(9).fill(0))).toEqual(['open', 'open'])
  })

  it('tells a word solved alone from one helped by a revealed crossing letter, and from one revealed', () => {
    const entries = empty()
    const marks = new Array<number>(9).fill(0)
    entries[0] = 'c'
    entries[1] = 'a'
    entries[2] = 't'
    expect(states(entries, marks)).toEqual(['solved', 'open'])

    // Revealing COW also flags the unchecked C it shares with CAT.
    revealCells(puzzle, entries, marks, model.wordCells[1]!)
    expect(states(entries, marks)).toEqual(['helped', 'revealed'])
  })

  it('leaves a checked letter the player typed as theirs when the crossing word is revealed', () => {
    const entries = empty()
    const marks = new Array<number>(9).fill(0)
    entries[0] = 'c'
    entries[1] = 'a'
    entries[2] = 't'
    checkCells(puzzle, entries, marks, model.wordCells[0]!)
    revealCells(puzzle, entries, marks, model.wordCells[1]!)
    expect(states(entries, marks)).toEqual(['solved', 'helped'])
  })
})

describe('seen-list', () => {
  it('appends new ids last, moves repeats to the end, and keeps only the newest', () => {
    expect(mergeSeen([1, 2, 3], [2, 4])).toEqual([1, 3, 2, 4])
    expect(mergeSeen([1, 2, 3], [4, 5], 3)).toEqual([3, 4, 5])
  })
})

describe('keyboards', () => {
  it.each(LOCALES)('%s on-screen keyboard matches its alphabet', (locale) => {
    const combiners = new Set(COMBINERS[locale] ?? [])
    const keys = KEYBOARD_ROWS[locale].flat()
    const letters = keys.filter((key) => !combiners.has(key))
    if (OPEN_LOCALES.has(locale)) {
      expect(letters.length).toBeGreaterThan(0)
      for (const key of letters) expect(foldTyped(key, locale)).toBeTruthy()
      return
    }
    expect(letters.sort()).toEqual([...ALPHABETS[locale]].sort())
    expect(new Set(letters).size).toBe(letters.length)
  })

  it('maps physical keys only to letters, combiners, or Armenian ւ', () => {
    for (const [codeLocale, map] of Object.entries(KEY_CODE_LETTERS)) {
      const language = codeLocale as keyof typeof ALPHABETS
      const combiners = COMBINERS[language] ?? []
      for (const letter of Object.values(map)) {
        expect(
          ALPHABETS[language].includes(letter) || combiners.includes(letter) || letter === 'ւ' || Boolean(foldTyped(letter, language))
        ).toBe(true)
      }
    }
  })
})
