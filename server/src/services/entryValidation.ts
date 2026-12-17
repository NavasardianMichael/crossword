import { createHash } from 'node:crypto'
import { cellCount, CLUE_FOREIGN, normalizeWord, SCRIPTS, toCells } from '../lib/alphabet.js'
import { minStem } from '../lib/layout/grid.js'
import {
  type Difficulty,
  type Locale,
  LOCALES,
  MAX_CLUE_LENGTH,
  MAX_SHORT_CLUE_LENGTH,
  MAX_WORD_LENGTH,
  MIN_WORD_LENGTH,
  PROPER_NOUN_TOPICS,
  type Topic,
} from '../lib/puzzle.js'

/**
 * The checks every word and clue passes before it reaches the pool — generated or seeded.
 * Each one is a reason a puzzle would be wrong or unfair; a failing item is dropped, never
 * repaired. The model writes, code decides.
 */

export type CandidateEntry = {
  word: string
  clue: string
  shortClue: string
  kind: 'common' | 'proper'
  difficulty: Difficulty
}

export type ClueStyle = 'full' | 'short'

/** One clue to store: `difficulty` is the clue's own, 1 a direct definition … 3 oblique. */
export type ClueOption = { style: ClueStyle; text: string; difficulty: Difficulty }

export type ValidEntry = CandidateEntry & {
  /** Every clue that passed; at least one of each style. */
  clues: ClueOption[]
  /** Normalized cell string. */
  answer: string
  length: number
  firstCell: string
}

export type Rejection =
  | 'notAWord'
  | 'length'
  | 'properNoun'
  | 'clueLength'
  | 'shortClueLength'
  | 'clueScript'
  | 'giveaway'
  | 'duplicate'

const MIN_CLUE_LENGTH = 6
const MIN_SHORT_CLUE_LENGTH = 3
const MAX_SHORT_CLUE_WORDS = 3
/** Letters an inflection or a close derivation adds to a stem: `лес` → `лесами`, `garden` → `gardener`. */
const MAX_INFLECTION = 3

/** Letters of another script in a clue mean the model mixed languages. Owned by `alphabet.ts`. */
const FOREIGN_SCRIPTS = CLUE_FOREIGN

/** Chinese, Japanese, Korean and the abugidas keep two-cell words; everyone else starts at 3. */
const TWO_CELL = new Set<Locale>(['zh', 'ja', 'ko', 'hi', 'mr', 'bn', 'ta', 'th', 'te'])

/** The shortest answer a language allows, in cells — what validation accepts is what the draw may use. */
export const minWordLength = (locale: Locale): number => (TWO_CELL.has(locale) ? 2 : MIN_WORD_LENGTH)

/** Collapses whitespace and trims; non-strings become ''. */
export const clip = (text: unknown, maxLength: number): string =>
  typeof text === 'string' ? text.trim().replace(/\s+/g, ' ').slice(0, maxLength + 1) : ''

/** Clue words, folded the way answers are, so `Лесной` and `лес` compare. Marks stay in the word (`सतयुग`). */
const clueTokens = (clue: string, locale: Locale): string[] =>
  clue
    .split(/[^\p{L}\p{M}]+/u)
    .map((token) => normalizeWord(token, locale))
    .filter((token): token is string => Boolean(token))

const sharedPrefix = (a: readonly string[], b: readonly string[]): number => {
  let k = 0
  while (k < a.length && k < b.length && a[k] === b[k]) k++
  return k
}

/**
 * Whether one clue word carries the whole answer inside it: a compound built on it (`Soeplepel` →
 * `lepel`), a prefixed derivative (`محصن` → `حصن`, `सतयुग` → `युग`), or, in a script
 * without spaces, the answer anywhere in the clue. From 4 cells anywhere in the word (2 where a cell
 * is a syllable or a character); a 3-cell answer only as the word's end — the head of a compound or a
 * prefixed form — since at its start it is mostly chance ("cardinal", "Antarctica"). Not in
 * Vietnamese, whose clue words are single syllables: `ong` in `trong` is always chance.
 */
const containsAnswer = (token: string, answer: string, answerLength: number, locale: Locale): boolean => {
  if (locale === 'vi' || token.length <= answer.length || !token.includes(answer)) return false
  if (answerLength >= (TWO_CELL.has(locale) ? 2 : 4)) return true
  return answerLength === 3 && token.endsWith(answer)
}

type PreparedClue = { tokens: { text: string; cells: string[] }[]; joined: string }
type PreparedAnswer = { text: string; cells: string[]; stem: number }

const prepareClue = (clue: string, locale: Locale): PreparedClue => {
  const tokens = clueTokens(clue, locale)
  return { tokens: tokens.map((text) => ({ text, cells: toCells(text, locale) })), joined: tokens.join('') }
}

const prepareAnswer = (answer: string, locale: Locale): PreparedAnswer => {
  const cells = toCells(answer, locale)
  return { text: answer, cells, stem: minStem(cells.length) }
}

const givesAway = (answer: PreparedAnswer, clue: PreparedClue, locale: Locale): boolean => {
  const length = answer.cells.length
  // Long answers only: a short one turns up across word boundaries by chance ("greatest earn" → "tear").
  if (length >= 6 && clue.joined.includes(answer.text)) return true

  return clue.tokens.some(({ text, cells }) => {
    if (text === answer.text) return true
    if (containsAnswer(text, answer.text, length, locale)) return true
    // Both must carry the whole stem, so "for" is no giveaway for "forest", but "лесной" is for "лес";
    // and an inflection adds a few letters at most, so "cardinal" is no giveaway for "car".
    // Deliberately strict for short answers: "часть" is wrongly caught for "час", but "лесной" for "лес"
    // must be — a dropped clue costs one retry, a giveaway spoils the grid.
    if (cells.length >= answer.stem && cells.length <= length + MAX_INFLECTION && sharedPrefix(cells, answer.cells) >= answer.stem) {
      return true
    }
    return cells.length >= 4 && cells.length * 2 >= length && answer.text.includes(text)
  })
}

/**
 * Whether a clue gives its answer away: the answer itself, a word of the same root (`лес` →
 * `лесник`), a word containing it (`Kookpot` → `pot`), a long part of a compound (`пароход` →
 * `ход`), or the answer hidden across words.
 */
export const isGiveaway = (answer: string, clue: string, locale: Locale): boolean =>
  givesAway(prepareAnswer(answer, locale), prepareClue(clue, locale), locale)

/**
 * Per word, the others that must not share its grid: every clue it has gives the other word away
 * (or the other way round), or the two would print the same clue. The editor's rule that an answer
 * never appears in another word's clue, settled before the layout picks the words.
 */
export const clueConflicts = (words: readonly { answer: string; clues: readonly string[] }[], locale: Locale): number[][] => {
  const answers = words.map(({ answer }) => prepareAnswer(answer, locale))
  const clues = words.map(({ clues: texts }) => texts.map((text) => prepareClue(text, locale)))
  const only = words.map(({ clues: texts }) => (texts.length === 1 ? clueKey(texts[0]!) : null))
  const spoils = (from: number, to: number) => clues[from]!.length > 0 && clues[from]!.every((clue) => givesAway(answers[to]!, clue, locale))

  const conflicts: number[][] = words.map(() => [])
  for (let i = 0; i < words.length; i++) {
    for (let j = i + 1; j < words.length; j++) {
      if ((only[i] !== null && only[i] === only[j]) || spoils(i, j) || spoils(j, i)) {
        conflicts[i]!.push(j)
        conflicts[j]!.push(i)
      }
    }
  }
  return conflicts
}

/** A clue's text without case, punctuation or spaces: two clues with one key read the same. */
const clueKey = (text: string): string => text.toLocaleLowerCase().replace(/[\p{P}\p{S}\s]+/gu, '')

export const clueHash = (text: string): string =>
  createHash('sha1').update(clueKey(text)).digest('hex')

/** One clue against the rules of its style: length, script, and not giving its own answer away. */
export const checkClue = (
  raw: unknown,
  style: ClueStyle,
  answer: string,
  locale: Locale
): { text: string } | { rejection: 'clueLength' | 'shortClueLength' | 'clueScript' | 'giveaway' } => {
  const [min, max] = style === 'full' ? [MIN_CLUE_LENGTH, MAX_CLUE_LENGTH] : [MIN_SHORT_CLUE_LENGTH, MAX_SHORT_CLUE_LENGTH]
  const text = clip(raw, max)
  const tooManyWords = style === 'short' && text.split(' ').length > MAX_SHORT_CLUE_WORDS
  if (text.length < min || text.length > max || tooManyWords) return { rejection: style === 'full' ? 'clueLength' : 'shortClueLength' }
  if (!SCRIPTS[locale].test(text) || FOREIGN_SCRIPTS[locale].test(text)) return { rejection: 'clueScript' }
  return isGiveaway(answer, text, locale) ? { rejection: 'giveaway' } : { text }
}

export type ValidationResult = { entry: ValidEntry } | { rejection: Rejection }

export const validateEntry = (candidate: CandidateEntry, locale: Locale, topic: Topic): ValidationResult => {
  const answer = normalizeWord(candidate.word, locale)
  if (!answer) return { rejection: 'notAWord' }

  const length = cellCount(answer, locale)
  const minimum = minWordLength(locale)
  if (length < minimum || length > MAX_WORD_LENGTH) return { rejection: 'length' }
  if (candidate.kind === 'proper' && !PROPER_NOUN_TOPICS.includes(topic)) return { rejection: 'properNoun' }

  const full = checkClue(candidate.clue, 'full', answer, locale)
  if ('rejection' in full) return full
  const short = checkClue(candidate.shortClue, 'short', answer, locale)
  if ('rejection' in short) return short

  return {
    entry: {
      ...candidate,
      clue: full.text,
      shortClue: short.text,
      clues: [
        { style: 'full', text: full.text, difficulty: candidate.difficulty },
        { style: 'short', text: short.text, difficulty: candidate.difficulty },
      ],
      answer,
      length,
      firstCell: toCells(answer, locale)[0]!,
    },
  }
}

/** Validates a batch, dropping failures and in-batch duplicates; also counts why items failed. */
export const validateBatch = (
  candidates: readonly CandidateEntry[],
  locale: Locale,
  topic: Topic
): { entries: ValidEntry[]; rejections: Partial<Record<Rejection, number>> } => {
  const entries: ValidEntry[] = []
  const rejections: Partial<Record<Rejection, number>> = {}
  const seen = new Set<string>()

  for (const candidate of candidates) {
    const result = validateEntry(candidate, locale, topic)
    const rejection = 'rejection' in result ? result.rejection : seen.has(result.entry.answer) ? 'duplicate' : null
    if (rejection) {
      rejections[rejection] = (rejections[rejection] ?? 0) + 1
      continue
    }
    if ('entry' in result) {
      seen.add(result.entry.answer)
      entries.push(result.entry)
    }
  }
  return { entries, rejections }
}

export const isContentLocale = (value: string): value is Locale => LOCALES.includes(value as Locale)
