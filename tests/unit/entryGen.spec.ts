import { describe, expect, it } from 'vitest'
import { applyVerdicts, readEntries } from '../../server/src/services/entryGen.js'

/** What happens to the model's answer before anything reaches the pool. Gemini is never called here. */
const oasis = {
  word: 'oasis',
  kind: 'common',
  directClue: 'Fertile spot in a desert',
  indirectClue: 'Where a caravan is glad to stop',
  directShort: 'Desert spring',
  indirectShort: 'Caravan stop',
}
const read = (entries: unknown[], difficulty: 1 | 2 | 3 = 2) => readEntries(JSON.stringify({ entries }), 'en', 'nature', difficulty).valid

describe('readEntries', () => {
  it('keeps both clues of each format, the indirect one marked as harder', () => {
    const [entry] = read([oasis])
    expect(entry!.clues).toEqual([
      { style: 'full', text: oasis.directClue, difficulty: 1 },
      { style: 'full', text: oasis.indirectClue, difficulty: 2 },
      { style: 'short', text: oasis.directShort, difficulty: 1 },
      { style: 'short', text: oasis.indirectShort, difficulty: 2 },
    ])
    expect(read([oasis], 3)[0]!.clues.map(({ difficulty }) => difficulty)).toEqual([1, 3, 1, 3])
  })

  it('drops only the clue that breaks a rule, and the word once a format has none left', () => {
    const oneBad = read([{ ...oasis, directClue: 'An oasis in the desert' }])
    expect(oneBad[0]).toMatchObject({ clue: oasis.indirectClue })
    expect(oneBad[0]!.clues).toHaveLength(3)
    expect(read([{ ...oasis, directShort: 'A spring found far out in the desert', indirectShort: 'Oasis' }])).toEqual([])
  })

  it('reads nothing from a broken answer', () => {
    expect(readEntries('{"entries": [', 'en', 'nature', 1)).toEqual({ candidates: [], valid: [] })
    expect(readEntries('null', 'en', 'nature', 1)).toEqual({ candidates: [], valid: [] })
  })
})

describe('applyVerdicts', () => {
  const entries = read([oasis, { ...oasis, word: 'river', directClue: 'Water flowing to the sea', indirectClue: 'It has a mouth but never speaks' }])
  const apply = (verdicts: unknown) => applyVerdicts(entries, JSON.stringify({ verdicts }))

  it('stores only the clues the judge passed', () => {
    const [kept, ...rest] = apply([{ index: 0, wordOk: true, goodClues: ['b', 'c'] }, { index: 1, wordOk: false, goodClues: ['a', 'b', 'c', 'd'] }])
    expect(rest).toEqual([])
    expect(kept).toMatchObject({ clue: oasis.indirectClue, shortClue: oasis.directShort })
    expect(kept!.clues.map(({ text }) => text)).toEqual([oasis.indirectClue, oasis.directShort])
  })

  it('drops a word left without a clue for one format, and one the judge skipped', () => {
    expect(apply([{ index: 0, wordOk: true, goodClues: ['a', 'b'] }])).toEqual([])
    expect(apply([])).toEqual([])
  })

  it('throws when there is no verdict at all, so nothing unchecked is stored', () => {
    expect(() => applyVerdicts(entries, '{}')).toThrow()
    expect(() => applyVerdicts(entries, 'oops')).toThrow()
  })
})
