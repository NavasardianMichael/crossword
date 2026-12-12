import { describe, expect, it } from 'vitest'
import {
  cellCount,
  cellCountIn,
  compositionOpenIn,
  displayCell,
  displayWord,
  displayWordIn,
  foldTyped,
  foldTypedIn,
  isLanguageTag,
  mergeTyped,
  mergeTypedIn,
  normalizeWord,
  normalizeWordIn,
  tagLocale,
  toCells,
  toCellsIn,
} from '../../server/src/lib/alphabet.js'

describe('normalizeWord', () => {
  it('lowercases and keeps a plain word', () => {
    expect(normalizeWord('Garden', 'en')).toBe('garden')
    expect(normalizeWord(' Самовар ', 'ru')).toBe('самовар')
    expect(normalizeWord('Ծիրան', 'hy')).toBe('ծիրան')
  })

  it('rejects anything that is not one word of the alphabet', () => {
    for (const word of ['ice cream', 'well-being', "o'clock", 'b52', 'café', '']) expect(normalizeWord(word, 'en')).toBeNull()
    for (const word of ['кто-то', 'Ivan', 'ёлка2']) expect(normalizeWord(word, 'ru')).toBeNull()
    for (const word of ['կարմիր խնձոր', 'Erevan', 'Մոսկվա-Երևան']) expect(normalizeWord(word, 'hy')).toBeNull()
  })

  it('keeps the Nordic letters and folds other accents only in Danish and Norwegian', () => {
    expect(normalizeWord('Ærø', 'da')).toBe('ærø')
    expect(normalizeWord('idé', 'da')).toBe('ide')
    expect(normalizeWord('fôr', 'nb')).toBe('for')
    expect(normalizeWord('Hämeenlinna', 'fi')).toBe('hämeenlinna')
    expect(normalizeWord('šakki', 'fi')).toBeNull()
    expect(normalizeWord('idé', 'fi')).toBeNull()
  })

  it('gives Croatian dž, lj and nj one cell, and drops words that split them across a prefix', () => {
    expect(toCells('njuška', 'hr')).toEqual(['nj', 'u', 'š', 'k', 'a'])
    expect(toCells('ljubav', 'hr')).toEqual(['lj', 'u', 'b', 'a', 'v'])
    expect(cellCount('džep', 'hr')).toBe(3)
    expect(normalizeWord('ǈubav', 'hr')).toBe('ljubav')
    for (const word of ['podžupan', 'nadživjeti', 'injekcija', 'konjugacija']) expect(normalizeWord(word, 'hr')).toBeNull()
    expect(normalizeWord('konj', 'hr')).toBe('konj')
    expect(displayWord('njuška', 'hr')).toBe('NJUŠKA')
    expect(mergeTyped('n', 'j', 'hr')).toBe('nj')
    expect(normalizeWord('xilofon', 'hr')).toBeNull()
  })

  it('keeps Slovak marks with ch as two cells, and folds Bulgarian ѝ', () => {
    expect(toCells('chlieb', 'sk')).toEqual(['c', 'h', 'l', 'i', 'e', 'b'])
    expect(normalizeWord('Ľaliová', 'sk')).toBe('ľaliová')
    expect(normalizeWord('ѝ', 'bg')).toBe('и')
    expect(normalizeWord('Ябълка', 'bg')).toBe('ябълка')
    expect(normalizeWord('ёлка', 'bg')).toBeNull()
  })

  it('prints Georgian without capitals and reads Mtavruli as the plain letters', () => {
    expect(normalizeWord('ᲡᲐᲥᲐᲠᲗᲕᲔᲚᲝ', 'ka')).toBe('საქართველო')
    expect(displayWord('საქართველო', 'ka')).toBe('საქართველო')
    expect(cellCount('საქართველო', 'ka')).toBe(10)
    expect(normalizeWord('ჱჲ', 'ka')).toBeNull()
  })

  it('counts Telugu in aksharas, a vowel sign sharing its consonant’s cell', () => {
    expect(toCells('తెలుగు', 'te')).toEqual(['తె', 'లు', 'గు'])
    expect(normalizeWord('తెలుగు', 'te')).toBe('తెలుగు')
    expect(normalizeWord('telugu', 'te')).toBeNull()
    expect(mergeTyped('త', 'ె', 'te')).toBe('తె')
  })

  it('folds ё into е but never touches й', () => {
    expect(normalizeWord('Ёлка', 'ru')).toBe('елка')
    expect(normalizeWord('чайник', 'ru')).toBe('чайник')
    expect(normalizeWord('чайник'.normalize('NFD'), 'ru')).toBe('чайник')
  })

  it('strips stress marks and invisible characters', () => {
    expect(normalizeWord('мука́', 'ru')).toBe('мука')
    expect(normalizeWord('co­conut', 'en')).toBe('coconut')
    expect(normalizeWord('Երևա՛ն', 'hy')).toBe('երևան')
  })

  it('reads Armenian ու as one letter and և in either spelling', () => {
    expect(normalizeWord('ՈՒՂԻՂ', 'hy')).toBe('ուղիղ')
    expect(normalizeWord('Երեւան', 'hy')).toBe('երևան')
    expect(cellCount('երևան', 'hy')).toBe(5)
    expect(cellCount('ուղիղ', 'hy')).toBe(4)
  })

  it('rejects classical Armenian spelling', () => {
    expect(normalizeWord('իւղ', 'hy')).toBeNull()
  })
})

describe('cells', () => {
  it('splits ու as one cell, other letters one by one', () => {
    expect(toCells('կուլա', 'hy')).toEqual(['կ', 'ու', 'լ', 'ա'])
    expect(toCells('ձու', 'hy')).toEqual(['ձ', 'ու'])
    expect(toCells('ночь', 'ru')).toEqual(['н', 'о', 'ч', 'ь'])
  })

  it('prints grid capitals, keeping և as written', () => {
    expect(displayCell('ու', 'hy')).toBe('ՈՒ')
    expect(displayCell('և', 'hy')).toBe('և')
    expect(displayWord('երևան', 'hy')).toBe('ԵՐևԱՆ')
    expect(displayCell('й', 'ru')).toBe('Й')
    expect(displayCell('i', 'en')).toBe('I')
  })
})

describe('typing', () => {
  it('folds keystrokes into cell tokens', () => {
    expect(foldTyped('Ё', 'ru')).toBe('е')
    expect(foldTyped('Q', 'en')).toBe('q')
    expect(foldTyped('և', 'hy')).toBe('և')
    expect(foldTyped('ՈՒ', 'hy')).toBe('ու')
    expect(foldTyped('ւ', 'hy')).toBeNull()
    expect(foldTyped('1', 'en')).toBeNull()
    expect(foldTyped('q', 'ru')).toBeNull()
  })

  it('merges ո then ւ into ու, and nothing else', () => {
    expect(mergeTyped('ո', 'ւ', 'hy')).toBe('ու')
    expect(mergeTyped('ո', 'Ւ', 'hy')).toBe('ու')
    expect(mergeTyped('ա', 'ւ', 'hy')).toBeNull()
    expect(mergeTyped('ու', 'ւ', 'hy')).toBeNull()
    expect(mergeTyped('е', 'е', 'ru')).toBeNull()
  })
})

describe('any language tag (custom puzzles)', () => {
  it('accepts BCP-47 tags and maps the site locales to their rules', () => {
    for (const tag of ['tr', 'pt-BR', 'ka', 'sr-Latn', 'yo']) expect(isLanguageTag(tag)).toBe(true)
    for (const tag of ['', 'not a tag!', 'en_US_x']) expect(isLanguageTag(tag)).toBe(false)
    expect(tagLocale('pt-BR')).toBe('pt')
    expect(tagLocale('en-GB')).toBe('en')
    expect(tagLocale('tr')).toBeNull()
  })

  it('uses a locale’s exact rules when the tag names one', () => {
    expect(normalizeWordIn('Ёлка', 'ru-RU')).toBe('елка')
    expect(toCellsIn('ուղու', 'hy-AM')).toEqual(['ու', 'ղ', 'ու'])
    expect(normalizeWordIn('café', 'en-GB')).toBeNull()
  })

  it('lowercases and prints capitals the language’s own way', () => {
    expect(normalizeWordIn('Istanbul', 'tr')).toBe('ıstanbul')
    expect(displayWordIn('istanbul', 'tr')).toBe('İSTANBUL')
    expect(normalizeWordIn('სახლი', 'ka')).toBe('სახლი')
    expect(displayWordIn('სახლი', 'ka')).toBe('სახლი')
    expect(normalizeWordIn('ᏣᎳᎩ', 'chr')).toBe('ᏣᎳᎩ')
  })

  it('keeps marks in their letter’s cell and drops only invisibles', () => {
    expect(normalizeWordIn('Ọ̀run', 'yo')).toBe('ọ̀run'.normalize('NFC'))
    expect(cellCountIn('ọ̀run', 'yo')).toBe(4)
    expect(normalizeWordIn('pa­rau​la', 'ca')).toBe('paraula')
  })

  it('rejects anything that is not one word of letters', () => {
    for (const word of ['ice cream', 'well-being', "o'clock", 'b52', 'col·legi', '', '́a']) expect(normalizeWordIn(word, 'tr')).toBeNull()
  })

  it('types one grapheme per cell and lets a mark join its letter', () => {
    expect(foldTypedIn('I', 'tr')).toBe('ı')
    expect(foldTypedIn('1', 'tr')).toBeNull()
    expect(foldTypedIn('ab', 'tr')).toBeNull()
    expect(mergeTypedIn('o', '̀', 'yo')).toBe('ò')
    expect(mergeTypedIn('o', 'b', 'yo')).toBeNull()
    expect(compositionOpenIn('a', 'yo')).toBe(true)
    expect(compositionOpenIn('a', 'en')).toBe(false)
  })
})
