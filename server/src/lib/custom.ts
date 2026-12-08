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
 * them, never strips them; only a language that writes an apostrophe inside its words, as Ukrainian
 * does, has it left out); `script`: letters, but not ones the language's grid can hold.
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

/** Languages whose words carry an apostrophe the grid leaves out: Ukrainian `м'ята` is `мята`. */
const APOSTROPHE_LANGUAGES = new Set(['uk'])
const INNER_APOSTROPHE = /(?<=[\p{L}\p{M}])['’ʼ](?=\p{L})/gu

const withoutApostrophes = (text: string, tag: string): string =>
  APOSTROPHE_LANGUAGES.has(new Intl.Locale(tag).language) ? text.replace(INNER_APOSTROPHE, '') : text

/** Scripts written without spaces between words: there a clue "contains" an answer anywhere in it. */
const UNSPACED_LANGUAGES = new Set(['zh', 'ja', 'th', 'lo', 'km', 'my'])

const clueHasAnswer = (text: string, answer: string, tag: string): boolean => {
  const clue = withoutApostrophes(text, tag)
  if (UNSPACED_LANGUAGES.has(new Intl.Locale(tag).language)) {
    return toCellsIn(answer, tag).length >= 2 && (normalizeWordIn(clue.replace(/[^\p{L}\p{M}]+/gu, ''), tag) ?? '').includes(answer)
  }
  return clue.split(/[^\p{L}\p{M}]+/u).some((token) => token && normalizeWordIn(token, tag) === answer)
}

/** One row on its own (duplicates need the list: `checkCustomItems`). `tag` must pass `isLanguageTag`. */
export const checkCustomItem = (item: CustomItem, tag: string, format: PuzzleFormat): CustomRowCheck => {
  const issues: CustomIssue[] = []
  const raw = withoutApostrophes(item.answer.normalize('NFC').trim().replace(INVISIBLE_MARKS, ''), tag)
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
  /** In the gallery: public, past the checks, not unlisted. Only then is the page indexed. */
  listed: boolean
  publishedAt: string
  updatedAt: string
}

/** One solve on the creator's results. */
export type CustomSolveView = { name: string | null; seconds: number; helped: boolean; version: number; at: string }

/** `GET /custom/puzzles/:id/results`, for its creator only. */
export type CustomResultsView = { version: number; playCount: number; solveCount: number; solves: CustomSolveView[] }

// --- Projects on the account ------------------------------------------------------------------

/**
 * A draft row's bounds, in UTF-16 units (the editor's `maxLength`): looser than the checks, so a
 * draft keeps what was typed or pasted while it is flagged, yet a synced project stays small.
 */
export const CUSTOM_DRAFT_ANSWER_LENGTH = 60
export const CUSTOM_DRAFT_CLUE_LENGTH = 200

/** `text` cut to `max` UTF-16 units, never between the two halves of a surrogate pair. */
export const clampDraft = (text: string, max: number): string => {
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  const last = cut.charCodeAt(cut.length - 1)
  return last >= 0xd800 && last <= 0xdbff ? cut.slice(0, -1) : cut
}

/** A signed-in creator's projects the account keeps; more stay on the device they were made on. */
export const CUSTOM_MAX_PROJECTS = 500

/** Projects in one sync request (each one at most about 45 KB of JSON). */
export const CUSTOM_SYNC_BATCH = 10

/** Deletions in one sync request. */
export const CUSTOM_SYNC_DELETES = 100

const PROJECT_ID_PATTERN = /^[0-9A-Za-z]{12}$/

/** A project's id, made on the device that started it (12 base62 characters). */
export const isCustomProjectId = (value: unknown): value is string => typeof value === 'string' && PROJECT_ID_PATTERN.test(value)

/** The page a project was last published to: its id, version, and a digest of what was sent. */
export type CustomPublishedRef = { id: string; version: number; key: string }

/** A project as the account keeps it: the device's shape without row ids or what only that device knows. */
export type CustomProjectRecord = {
  id: string
  title: string
  instructions: string
  /** A BCP-47 tag. */
  lang: string
  format: PuzzleFormat
  /** As typed, blank rows included. */
  items: CustomItem[]
  wordBank: boolean
  answerKey: boolean
  helpAllowed: boolean
  completionMessage: string
  seed: number | null
  published: CustomPublishedRef | null
  /** The device's clock, epoch ms. The newest `updatedAt` wins. */
  createdAt: number
  updatedAt: number
}

/** `GET /custom/projects`: every project of the account, by id and last edit. */
export type CustomProjectStamp = { id: string; updatedAt: number }

/**
 * `POST /custom/projects`, per project sent: `kept`; `newer`, the account holds a later edit (sent
 * back); `full`, the account is at `CUSTOM_MAX_PROJECTS` and this one stays on the device.
 */
export type CustomProjectSaveResult =
  | { id: string; status: 'kept' }
  | { id: string; status: 'newer'; project: CustomProjectRecord }
  | { id: string; status: 'full' }

// --- Public puzzles: the gallery and reports --------------------------------------------------

/**
 * What a solver may report about a published puzzle. Not the pool's reasons: a typo or a wrong clue
 * is the creator's own business, while these are why a page should leave the gallery.
 */
export const CUSTOM_REPORT_REASONS = ['offensive', 'spam', 'personal', 'other'] as const
export type CustomReportReason = (typeof CUSTOM_REPORT_REASONS)[number]

export const isCustomReportReason = (value: unknown): value is CustomReportReason =>
  CUSTOM_REPORT_REASONS.includes(value as CustomReportReason)

/** Open reports that unlist a page by themselves (one `offensive` is enough). */
export const CUSTOM_UNLIST_REPORTS = 2

/** A public page joins the gallery with at least this many words... */
export const CUSTOM_LISTING_MIN_WORDS = 10

/** ...and this many solves of its live version, each from a different device. */
export const CUSTOM_LISTING_MIN_SOLVES = 3

/**
 * `GET /custom/puzzles/:id/listing`, for its creator: whether it is public, whether the gallery
 * shows it, and what it still lacks. `unlisted`: taken out after reports (the link still works).
 */
export type CustomListingView = {
  isPublic: boolean
  listed: boolean
  unlisted: boolean
  words: number
  solves: number
  verified: boolean
  openReports: number
}

/** A card in the gallery. */
export type CustomGalleryItem = {
  id: string
  title: string
  /** A BCP-47 tag. */
  lang: string
  format: PuzzleFormat
  words: number
  solveCount: number
  listedAt: string
}

/** `GET /custom/gallery?locale=`: the page's language first, then the others. */
export type CustomGalleryView = { here: CustomGalleryItem[]; other: CustomGalleryItem[] }

/** `GET /custom/sitemap`: the gallery's puzzles, newest first, each at its one canonical URL. */
export type CustomSitemapEntry = { id: string; lang: string; updatedAt: string }
