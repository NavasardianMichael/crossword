import { describe, expect, it } from 'vitest'
import { looksLikeHeader, parseCsv, parsePasted, tableToItems } from '@helpers/custom/importRows'
import { canonicalTag, textDirection } from '@helpers/custom/languages'

/** Bringing word lists into the custom maker: pasted text, CSV, spreadsheet rows (`helpers/custom`). */
describe('pasted word lists', () => {
  it('splits each line at a tab, a spaced dash or a colon', () => {
    const { items, rejected } = parsePasted(
      ['planet\tEarth is one\textra column', 'orbit - A path around a star', 'comet – An icy visitor', 'moon — It lights the night', 'star: The Sun is one: really'].join('\n')
    )
    expect(items).toEqual([
      { answer: 'planet', clue: 'Earth is one' },
      { answer: 'orbit', clue: 'A path around a star' },
      { answer: 'comet', clue: 'An icy visitor' },
      { answer: 'moon', clue: 'It lights the night' },
      { answer: 'star', clue: 'The Sun is one: really' },
    ])
    expect(rejected).toEqual([])
  })

  it('keeps a lone word for its clue to be written, and reports lines that are no pair', () => {
    const { items, rejected } = parsePasted('\r\nnebula\r\n\r\njust some words here\r\nwell-known - Famous')
    expect(items).toEqual([
      { answer: 'nebula', clue: '' },
      // Not judged here: the maker's row check refuses the hyphen, visibly.
      { answer: 'well-known', clue: 'Famous' },
    ])
    expect(rejected).toEqual([{ line: 4, text: 'just some words here' }])
  })
})

describe('CSV files', () => {
  it('reads quoted fields, doubled quotes and line breaks inside quotes', () => {
    expect(parseCsv('word,clue\r\nplanet,"Earth, for one"\r\nquote,"Say ""hi""\nthen go"\n')).toEqual([
      ['word', 'clue'],
      ['planet', 'Earth, for one'],
      ['quote', 'Say "hi"\nthen go'],
    ])
  })

  it('detects semicolons (Excel in much of Europe) and tabs, and drops a byte-order mark', () => {
    expect(parseCsv('﻿wort;hinweis\nhaus;Man wohnt darin, oft')).toEqual([
      ['wort', 'hinweis'],
      ['haus', 'Man wohnt darin, oft'],
    ])
    expect(parseCsv('a\tb, c\n')).toEqual([['a', 'b, c']])
  })
})

describe('spreadsheet rows', () => {
  it('recognises a header row in the site languages', () => {
    expect(looksLikeHeader([['Word', 'Clue'], ['planet', 'Earth is one']])).toBe(true)
    expect(looksLikeHeader([['Слово', 'Вопрос']])).toBe(true)
    expect(looksLikeHeader([['planet', 'Earth is one']])).toBe(false)
  })

  it('takes the first two columns, skips empty rows and reports rows with no word', () => {
    const rows = [['Word', 'Clue'], ['planet', 'Earth is one', 'ignored'], ['', ''], ['', 'A clue alone'], ['moon']]
    expect(tableToItems(rows, true)).toEqual({
      items: [
        { answer: 'planet', clue: 'Earth is one' },
        { answer: 'moon', clue: '' },
      ],
      rejected: [{ line: 4, text: 'A clue alone' }],
    })
    expect(tableToItems(rows, false).items[0]).toEqual({ answer: 'Word', clue: 'Clue' })
  })
})

describe('puzzle languages', () => {
  it('knows which tags are written right to left', () => {
    for (const tag of ['ar', 'he', 'fa', 'ur', 'ps', 'yi', 'ckb', 'dv', 'ku-Arab']) expect(textDirection(tag)).toBe('rtl')
    for (const tag of ['en', 'hy', 'ka', 'tr', 'ku', 'zh-Hant', 'not a tag']) expect(textDirection(tag)).toBe('ltr')
  })

  it('canonicalises a typed tag, or refuses it', () => {
    expect(canonicalTag(' PT-br ')).toBe('pt-BR')
    expect(canonicalTag('sr-latn')).toBe('sr-Latn')
    expect(canonicalTag('gsw')).toBe('gsw')
    expect(canonicalTag('georg')).toBeNull()
    expect(canonicalTag('not a tag')).toBeNull()
    expect(canonicalTag('')).toBeNull()
  })
})
