import { type CustomItem, isBlankItem } from '@constants/custom'
import { CUSTOM_MIN_WORDS, type PuzzleFormat } from '@constants/puzzle'

/**
 * A custom crossword project as the device keeps it (`docs/CUSTOM_PLAN.md`): free to create and
 * edit, autosaved to IndexedDB. Signed-in creators' projects will also sync to the account (phase 5)
 * in this shape, minus the row ids, which only key the editor's rows.
 */
export type CustomRow = CustomItem & { id: string }

/** The page this project was last published to: its id, version, and `publishKey` of what was sent. */
export type CustomPublished = { id: string; version: number; key: string }

export type CustomProject = {
  id: string
  title: string
  instructions: string
  /** The puzzle's language, a BCP-47 tag: separate from the interface's. */
  lang: string
  format: PuzzleFormat
  rows: CustomRow[]
  /** The answers listed under the puzzle (PDF and page). */
  wordBank: boolean
  /** A last PDF page with the filled grid. */
  answerKey: boolean
  /** Solvers may check and reveal (free for them); applies when published. */
  helpAllowed: boolean
  /** Shown when the puzzle is solved. Not a secret: it travels with the page. */
  completionMessage: string
  /** The layout the creator last built; a print or a publish lays out the same grid again. */
  seed: number | null
  /** Its published page, republished at the same link; absent in projects saved before publishing existed. */
  published?: CustomPublished | null
  createdAt: number
  updatedAt: number
}

const randomId = (length: number): string => {
  const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
  const bytes = crypto.getRandomValues(new Uint8Array(length))
  return Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join('')
}

export const newRowId = (): string => randomId(8)

export const blankRow = (): CustomRow => ({ id: newRowId(), answer: '', clue: '' })

export const newProject = (lang: string): CustomProject => {
  const now = Date.now()
  return {
    id: randomId(12),
    title: '',
    instructions: '',
    lang,
    format: 'classic',
    rows: Array.from({ length: CUSTOM_MIN_WORDS }, blankRow),
    wordBank: false,
    answerKey: true,
    helpAllowed: true,
    completionMessage: '',
    seed: null,
    published: null,
    createdAt: now,
    updatedAt: now,
  }
}

/** Worth keeping: a project with any word, clue or title in it. An untouched one is never saved. */
export const hasContent = (project: CustomProject): boolean =>
  Boolean(project.title.trim()) || project.rows.some((row) => !isBlankItem(row))

/** The rows sent to be laid out: blank ones left out, ids dropped. */
export const filledRows = (project: CustomProject): CustomRow[] => project.rows.filter((row) => !isBlankItem(row))

/** What a layout depends on: a preview built for another key is out of date. Clues do not move a grid. */
export const layoutKey = (project: Pick<CustomProject, 'lang' | 'format' | 'rows'>): string =>
  JSON.stringify([project.lang, project.format, project.rows.filter((row) => !isBlankItem(row)).map((row) => row.answer.trim())])

export const randomSeed = (): number => crypto.getRandomValues(new Uint32Array(1))[0]! >>> 1

/** Everything a published page shows: an edit to any of it means the page is behind the project. */
export const publishKey = (project: CustomProject): string =>
  JSON.stringify([
    project.lang,
    project.format,
    project.seed,
    filledRows(project).map(({ answer, clue }) => [answer.trim(), clue.trim()]),
    project.title.trim(),
    project.instructions.trim(),
    project.wordBank,
    project.helpAllowed,
    project.completionMessage.trim(),
  ])
