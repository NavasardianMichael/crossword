import { normalizeWordIn, toCellsIn } from './alphabet.js'
import {
  type Arrow,
  type CellView,
  CUSTOM_MAX_CLUE_LENGTH,
  CUSTOM_MAX_WORD_LENGTH,
  CUSTOM_MAX_WORDS,
  CUSTOM_MIN_WORD_LENGTH,
  CUSTOM_MIN_WORDS,
  type Direction,
  MAX_SHORT_CLUE_LENGTH,
  type PuzzleFormat,
} from './puzzle.js'

/**
 * The custom maker's rules (`docs/CUSTOM_PLAN.md`): what makes a creator's word list buildable,
 * and the layout on the wire. The editor runs these checks as the creator types; the API runs
 * the same ones before it lays a list out, and never trusts the browser's verdict.
 *
 * **Twin file.** `src/constants/custom.ts` (web) and `server/src/lib/custom.ts` (API) must stay
 * byte-identical below the marker line — `tests/unit/twins.spec.ts` fails on drift.
 */
// --- twin: keep identical below this line ---

/** A row as the creator typed it: the answer as written (any case), and its clue. */
export type CustomItem = { answer: string; clue: string }

/**
 * What is wrong with a row. `letters`: a space, hyphen, apostrophe or digit (the form refuses
 * them, never strips them); `script`: letters, but not ones the language's grid can hold.
 */
export const CUSTOM_ISSUES = [
  'answerMissing',
  'letters',
  'script',
  'tooShort',
  'tooLong',
  'duplicate',
  'clueMissing',
  'clueTooLong',
  'clueHasAnswer',
] as const
export type CustomIssue = (typeof CUSTOM_ISSUES)[number]

/** Shown, but a list with them still builds. */
export const CUSTOM_WARNINGS: readonly CustomIssue[] = ['clueHasAnswer']

export const isCustomError = (issue: CustomIssue): boolean => !CUSTOM_WARNINGS.includes(issue)

export type CustomRowCheck = {
  /** The answer as the grid stores it, or `null` when it is not one word of letters. */
  answer: string | null
  cells: string[]
  issues: CustomIssue[]
}

export type CustomListCheck = {
  /** One per item, in order. Blank items (no answer, no clue) have no issues and are not counted. */
  rows: CustomRowCheck[]
  /** Items with an answer or a clue. */
  count: number
  countIssue: 'tooFew' | 'tooMany' | null
}

export const isBlankItem = (item: CustomItem): boolean => !item.answer.trim() && !item.clue.trim()

/** Clue lengths are counted in code points, so a letter outside the BMP counts once. */
export const clueLength = (clue: string): number => [...clue.trim()].length

/** A scanword clue must fit its cell; a classic one sits in a list. */
export const maxClueLength = (format: PuzzleFormat): number =>
  format === 'scanword' ? MAX_SHORT_CLUE_LENGTH : CUSTOM_MAX_CLUE_LENGTH

const INVISIBLE_MARKS = /[­​-‍⁠﻿]/g

/** Scripts written without spaces between words: there a clue "contains" an answer anywhere in it. */
const UNSPACED_LANGUAGES = new Set(['zh', 'ja', 'th', 'lo', 'km', 'my'])

const clueHasAnswer = (clue: string, answer: string, tag: string): boolean => {
  if (UNSPACED_LANGUAGES.has(new Intl.Locale(tag).language)) {
    return toCellsIn(answer, tag).length >= 2 && (normalizeWordIn(clue.replace(/[^\p{L}\p{M}]+/gu, ''), tag) ?? '').includes(answer)
  }
  return clue.split(/[^\p{L}\p{M}]+/u).some((token) => token && normalizeWordIn(token, tag) === answer)
}

/** One row on its own (duplicates need the list: `checkCustomItems`). `tag` must pass `isLanguageTag`. */
export const checkCustomItem = (item: CustomItem, tag: string, format: PuzzleFormat): CustomRowCheck => {
  const issues: CustomIssue[] = []
  const raw = item.answer.normalize('NFC').trim().replace(INVISIBLE_MARKS, '')
  const clue = item.clue.trim()
  let answer: string | null = null
  let cells: string[] = []

  if (!raw) {
    if (clue) issues.push('answerMissing')
  } else if (!/^[\p{L}\p{M}]+$/u.test(raw)) {
    issues.push('letters')
  } else {
    answer = normalizeWordIn(raw, tag)
    if (!answer) issues.push('script')
    else {
      cells = toCellsIn(answer, tag)
      if (cells.length < CUSTOM_MIN_WORD_LENGTH) issues.push('tooShort')
      if (cells.length > CUSTOM_MAX_WORD_LENGTH) issues.push('tooLong')
    }
  }

  if (!clue) {
    if (raw) issues.push('clueMissing')
  } else {
    if (clueLength(clue) > maxClueLength(format)) issues.push('clueTooLong')
    if (answer && clueHasAnswer(clue, answer, tag)) issues.push('clueHasAnswer')
  }
  return { answer, cells, issues }
}

/** Every row, duplicates (the second and later of one answer) and the list's size. */
export const checkCustomItems = (items: readonly CustomItem[], tag: string, format: PuzzleFormat): CustomListCheck => {
  const seen = new Set<string>()
  let count = 0
  const rows = items.map((item) => {
    if (isBlankItem(item)) return { answer: null, cells: [], issues: [] }
    count++
    const row = checkCustomItem(item, tag, format)
    if (row.answer) {
      if (seen.has(row.answer)) row.issues.push('duplicate')
      seen.add(row.answer)
    }
    return row
  })
  const countIssue = count < CUSTOM_MIN_WORDS ? 'tooFew' : count > CUSTOM_MAX_WORDS ? 'tooMany' : null
  return { rows, count, countIssue }
}

/** Whether the list may be laid out: the right size, and no row with an error (warnings pass). */
export const isCustomListReady = (check: CustomListCheck): boolean =>
  check.countIssue === null && check.rows.every((row) => !row.issues.some(isCustomError))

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

/** A placed word of a custom grid; `id` is its index in the list that was laid out (blank items left out). */
export type CustomWordView = {
  id: number
  dir: Direction
  row: number
  col: number
  length: number
  number?: number
  clueCell?: number
  arrow?: Arrow
}

/** A custom grid without clue texts: the creator's list holds them. */
export type CustomGrid = {
  width: number
  height: number
  cells: CellView[]
  words: CustomWordView[]
  /** Per cell: the letter token, '' for blocks and clue cells. */
  solution: string[]
}

/**
 * `POST /custom/layout`'s answer. `words` are indexes into the list sent: the ones that share no
 * letter with the rest (`unconnectable`), or the ones the fullest attempt left out (`noFit`).
 */
export type CustomLayoutView =
  | { ok: true; seed: number; grid: CustomGrid }
  | { ok: false; reason: 'unconnectable' | 'noFit'; words: number[] }

/** Free-text extras, in code points. */
export const CUSTOM_MAX_TITLE_LENGTH = 80
export const CUSTOM_MAX_INSTRUCTIONS_LENGTH = 600
export const CUSTOM_MAX_MESSAGE_LENGTH = 300

/** Layout seeds: any non-negative 31-bit integer, so a shuffle can pick one at random. */
export const CUSTOM_MAX_SEED = 2 ** 31 - 1

// --- Published puzzles ------------------------------------------------------------------------

/** A solver's name on the results, in code points. */
export const CUSTOM_MAX_SOLVER_NAME_LENGTH = 40

/** A solve's time is believed up to a week; anything longer is a tab left open. */
export const CUSTOM_MAX_SOLVE_SECONDS = 7 * 24 * 60 * 60

/** A word of a published puzzle: its place, and the creator's clue. */
export type CustomPuzzleWord = CustomWordView & { clue: string }

/**
 * `GET /custom/puzzles/:id`: a published puzzle, everything its page and board need. The solution and
 * the completion message travel with it, as every puzzle's do (the editor says so).
 */
export type CustomPuzzleView = {
  id: string
  /** Goes up with every republish; a solver's progress on an older version starts over. */
  version: number
  /** A BCP-47 tag: any language. */
  lang: string
  format: PuzzleFormat
  title: string
  instructions: string
  width: number
  height: number
  cells: CellView[]
  /** Classic: by number, across first; scanword: in the creator's order. */
  words: CustomPuzzleWord[]
  solution: string[]
  /** The answers are listed under the puzzle. */
  wordBank: boolean
  /** Solvers may check and reveal, free. */
  helpAllowed: boolean
  completionMessage: string
  publishedAt: string
  updatedAt: string
}

/** One solve on the creator's results. */
export type CustomSolveView = { name: string | null; seconds: number; helped: boolean; version: number; at: string }

/** `GET /custom/puzzles/:id/results`, for its creator only. */
export type CustomResultsView = { version: number; playCount: number; solveCount: number; solves: CustomSolveView[] }
