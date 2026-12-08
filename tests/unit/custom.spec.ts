import { describe, expect, it } from 'vitest'
import { checkCustomItem, checkCustomItems, isCustomListReady } from '@constants/custom'

/** The custom maker's row checks (`src/constants/custom.ts`), shared by the editor and the API. */
const issues = (answer: string, clue = 'A clue', tag = 'en', format: 'classic' | 'scanword' = 'classic') =>
  checkCustomItem({ answer, clue }, tag, format).issues

describe('custom row checks', () => {
  it('accepts one word of letters in any case, and stores it lowercase', () => {
    expect(checkCustomItem({ answer: ' Planet ', clue: 'Earth is one' }, 'en', 'classic')).toEqual({
      answer: 'planet',
      cells: ['p', 'l', 'a', 'n', 'e', 't'],
      issues: [],
    })
  })

  it('refuses spaces, hyphens, apostrophes and digits instead of stripping them', () => {
    for (const answer of ['ice cream', 'well-known', "o'clock", 'o’clock', 'r2d2']) expect(issues(answer)).toEqual(['letters'])
  })

  it("leaves out Ukrainian's apostrophe inside a word, however it is typed", () => {
    for (const answer of ["м'ята", 'м’ята', 'мʼята', "М'ЯТА"]) {
      expect(checkCustomItem({ answer, clue: 'Запашна трава' }, 'uk', 'classic')).toMatchObject({ answer: 'мята', issues: [] })
    }
    expect(checkCustomItem({ answer: "сім'я", clue: 'Батьки й діти' }, 'uk-UA', 'classic').cells).toHaveLength(4)
    expect(issues("'мята", 'Трава', 'uk')).toEqual(['letters'])
    expect(issues("мята'", 'Трава', 'uk')).toEqual(['letters'])
    expect(issues("п'ять", "Число після чотирьох, п'ять", 'uk')).toEqual(['clueHasAnswer'])
    expect(issues("м'ята", 'Mint', 'ru')).toEqual(['letters'])
  })

  it('refuses letters a language of the 33 cannot hold, but takes any script for other tags', () => {
    expect(issues('house', 'Дом', 'ru')).toEqual(['script'])
    expect(issues('დედა', 'Mother', 'ka')).toEqual([])
    expect(issues('İstanbul', 'Bir şehir', 'tr')).toEqual([])
  })

  it('counts length in cells, not characters', () => {
    // Armenian ու is one cell: «ձու» is two cells.
    expect(checkCustomItem({ answer: 'ձու', clue: 'Հավի' }, 'hy', 'classic').cells).toHaveLength(2)
    expect(issues('a', 'First letter')).toEqual(['tooShort'])
    expect(issues('a'.repeat(21))).toEqual(['tooLong'])
  })

  it('needs a clue that fits the format', () => {
    expect(issues('planet', '')).toEqual(['clueMissing'])
    expect(issues('', 'A clue with no answer')).toEqual(['answerMissing'])
    const long = 'A clue longer than any scanword cell can hold'
    expect(issues('planet', long, 'en', 'classic')).toEqual([])
    expect(issues('planet', long, 'en', 'scanword')).toEqual(['clueTooLong'])
    expect(issues('planet', 'x'.repeat(121))).toEqual(['clueTooLong'])
  })

  it('warns when the clue gives the answer away, without blocking the build', () => {
    expect(issues('star', 'The Sun is a star')).toEqual(['clueHasAnswer'])
    expect(issues('art', 'Every party needs one')).toEqual([])
    expect(issues('长城', '中国的长城很长', 'zh')).toEqual(['clueHasAnswer'])
    expect(issues('ふじさん', 'ふじさんはどこ', 'ja')).toEqual(['clueHasAnswer'])
    expect(issues('長城', '中国の城', 'zh')).toEqual([])
  })
})

describe('custom list checks', () => {
  const words = ['planet', 'orbit', 'comet', 'moon', 'star'].map((answer) => ({ answer, clue: 'A clue' }))

  it('ignores blank rows, flags duplicates after the first, and counts the list', () => {
    const check = checkCustomItems([...words, { answer: '', clue: '' }, { answer: 'MOON', clue: 'Again' }], 'en', 'classic')
    expect(check.count).toBe(6)
    expect(check.rows[5]!.issues).toEqual([])
    expect(check.rows[3]!.issues).toEqual([])
    expect(check.rows[6]!.issues).toEqual(['duplicate'])
    expect(isCustomListReady(check)).toBe(false)
  })

  it('is ready with 5 to 50 rows and only warnings', () => {
    expect(isCustomListReady(checkCustomItems(words, 'en', 'classic'))).toBe(true)
    expect(checkCustomItems(words.slice(0, 4), 'en', 'classic').countIssue).toBe('tooFew')
    const many = Array.from({ length: 51 }, (_, index) => ({ answer: 'word'.padEnd(4 + (index % 10), 'x'), clue: 'c' }))
    expect(checkCustomItems(many, 'en', 'classic').countIssue).toBe('tooMany')
    const warned = [...words.slice(0, 4), { answer: 'star', clue: 'The Sun is a star' }]
    expect(isCustomListReady(checkCustomItems(warned, 'en', 'classic'))).toBe(true)
  })
})
