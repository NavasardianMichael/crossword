import type { StateCommonProps } from '@interfaces/store'
import type { CustomItem, CustomLayoutView } from '@constants/custom'
import type { CustomProject } from '@helpers/custom/project'

/** The last layout the creator asked for, and what it was built from. */
export type CustomPreview = {
  /** `layoutKey` of the project it was built from: another key means the words changed since. */
  key: string
  /** Row ids in the order sent, so word `i` of the grid is the row `rowIds[i]` (and its current clue). */
  rowIds: string[]
  result: CustomLayoutView
}

export type ProjectSettings = Pick<
  CustomProject,
  'title' | 'instructions' | 'lang' | 'format' | 'wordBank' | 'answerKey' | 'helpAllowed' | 'completionMessage' | 'published'
>

export type CustomEditorState = StateCommonProps & {
  project: CustomProject | null
  /** `missing`: the link named a project this device does not have. */
  status: 'idle' | 'loading' | 'ready' | 'missing'
  /** Whether the project has been stored at least once (an untouched new one never is). */
  saved: boolean
  preview: CustomPreview | null
}

export type CustomEditorActions = {
  /**
   * A fresh project in this language, kept only once something is typed into it; `start` sets its
   * first fields (a use-case preset, or a sample's words, which are kept at once).
   */
  startNew: (lang: string, start?: Partial<CustomProject>) => void
  /** The project this device holds (after a sync, signed in, when it holds none): `missing` otherwise. */
  open: (id: string) => Promise<void>
  /** After a sync: takes a later edit of the open project made on another device, unless an edit here waits to be saved. */
  refresh: () => Promise<void>
  /** Shows `missing`: the open project is no longer this visitor's (someone signed out). */
  close: () => void
  update: (settings: Partial<ProjectSettings>) => void
  setRow: (id: string, patch: Partial<CustomItem>) => void
  /** A blank row after `afterId` (at the end without it); its id, or `null` at the word limit. */
  addRow: (afterId?: string) => string | null
  removeRow: (id: string) => void
  /** Fills blank rows first, then appends, up to the word limit. How many went in and how many did not fit. */
  importRows: (items: CustomItem[]) => { added: number; skipped: number }
  /** Lays the words out: the project's own seed, or a new one when `shuffle` (or none yet). */
  build: (shuffle?: boolean) => Promise<void>
  /** Writes a pending autosave now (the page is hiding). */
  flush: () => void
  dismissError: () => void
}
