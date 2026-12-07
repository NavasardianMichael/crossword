import {
  clampDraft,
  CUSTOM_DRAFT_ANSWER_LENGTH,
  CUSTOM_DRAFT_CLUE_LENGTH,
  CUSTOM_MAX_INSTRUCTIONS_LENGTH,
  CUSTOM_MAX_MESSAGE_LENGTH,
  CUSTOM_MAX_TITLE_LENGTH,
  type CustomItem,
  type CustomProjectRecord,
  type CustomPublishedRef,
  isBlankItem,
} from '@constants/custom'
import { CUSTOM_MIN_WORDS, type PuzzleFormat } from '@constants/puzzle'

/**
 * A custom crossword project as the device keeps it (`docs/CUSTOM_PLAN.md`): free to create and
 * edit, autosaved to IndexedDB. Signed-in creators' projects also go to the account
 * (`store/custom/sync`) as a `CustomProjectRecord`: this shape minus the row ids, which only key the
 * editor's rows, and minus what only this device knows (`account`, `syncedAt`, `deletedAt`).
 */
export type CustomRow = CustomItem & { id: string }

/** The page this project was last published to: its id, version, and `publishKey` of what was sent. */
export type CustomPublished = CustomPublishedRef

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
  /**
   * The account it belongs to (a user id), set when it is started signed in or first reaches an
   * account; null or absent: a guest's, which goes to the next account signed in here. Another
   * account's projects stay on the device, hidden, until that account signs in again.
   */
  account?: string | null
  /** The `updatedAt` the account holds; null or absent: never synced. Behind `updatedAt`: edits to send. */
  syncedAt?: number | null
  /** Deleted here after it was synced: kept, hidden, until the deletion reaches the account. */
  deletedAt?: number | null
}

const randomId = (length: number): string => {
  const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
  const bytes = crypto.getRandomValues(new Uint8Array(length))
  return Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join('')
}

export const newRowId = (): string => randomId(8)

export const blankRow = (): CustomRow => ({ id: newRowId(), answer: '', clue: '' })

export const newProject = (lang: string, account: string | null = null): CustomProject => {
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
    account,
    syncedAt: null,
    deletedAt: null,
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
const publishContent = (project: CustomProject): string =>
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

/** cyrb53: a fast 53-bit string hash. For telling contents apart, not for secrets. */
const cyrb53 = (text: string, seed: number): string => {
  let h1 = 3735928559 ^ seed
  let h2 = 1103547991 ^ seed
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i)
    h1 = Math.imul(h1 ^ code, 2654435761)
    h2 = Math.imul(h2 ^ code, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36)
}

const digest = (text: string): string => `${cyrb53(text, 0)}${cyrb53(text, 1)}`

/** A digest of everything the published page shows (short, so a synced project stays small). */
export const publishKey = (project: CustomProject): string => digest(publishContent(project))

/** Projects published before keys were digests held the content itself: its digest is the same key. */
const LEGACY_KEY_LENGTH = 40

/** A project as read from storage, brought to the current shape. */
export const normalizeProject = (project: CustomProject): CustomProject =>
  project.published && project.published.key.length > LEGACY_KEY_LENGTH
    ? { ...project, published: { ...project.published, key: digest(project.published.key) } }
    : project

/** Shown on this device to `userId` (null: signed out): not deleted, and a guest's or that account's. */
export const isVisibleTo = (project: CustomProject, userId: string | null): boolean =>
  !project.deletedAt && (!project.account || project.account === userId)

/** Has edits the account `userId` does not hold yet (or is a guest's, to hand over). */
export const needsSync = (project: CustomProject, userId: string): boolean =>
  isVisibleTo(project, userId) && hasContent(project) && project.syncedAt !== project.updatedAt

/** What the account keeps; rows and extras cut to the editor's bounds (an old import may hold more). */
export const toRecord = (project: CustomProject): CustomProjectRecord => {
  const { published } = normalizeProject(project)
  return {
    id: project.id,
    title: clampDraft(project.title, CUSTOM_MAX_TITLE_LENGTH),
    instructions: clampDraft(project.instructions, CUSTOM_MAX_INSTRUCTIONS_LENGTH),
    lang: project.lang,
    format: project.format,
    items: project.rows.map(({ answer, clue }) => ({
      answer: clampDraft(answer, CUSTOM_DRAFT_ANSWER_LENGTH),
      clue: clampDraft(clue, CUSTOM_DRAFT_CLUE_LENGTH),
    })),
    wordBank: project.wordBank,
    answerKey: project.answerKey,
    helpAllowed: project.helpAllowed,
    completionMessage: clampDraft(project.completionMessage, CUSTOM_MAX_MESSAGE_LENGTH),
    seed: project.seed,
    published: published ?? null,
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
  }
}

/** The account's copy as this device keeps it: new row ids, synced as of its own edit. */
export const fromRecord = ({ items, ...record }: CustomProjectRecord, account: string): CustomProject => ({
  ...record,
  rows: (items.length ? items : [{ answer: '', clue: '' }]).map((item) => ({ ...item, id: newRowId() })),
  account,
  syncedAt: record.updatedAt,
  deletedAt: null,
})
