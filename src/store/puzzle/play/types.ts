import type { CustomPuzzleView } from '@constants/custom'
import type { HelpAction, PuzzleView } from '@constants/puzzle'
import type { Progress } from '@helpers/offline/db'
import type { ArrowKey, Cursor } from '@helpers/puzzle/cursor'
import type { BoardPuzzle, PuzzleModel } from '@helpers/puzzle/model'

/** What is being played: a puzzle from the pool, or a published custom puzzle (`/c/<id>`). */
export type PlaySource = { kind: 'pool'; puzzle: PuzzleView } | { kind: 'custom'; puzzle: CustomPuzzleView }

/** Pool puzzles' help is paid; a custom puzzle's is free, or off when its creator turned it off. */
export type HelpMode = 'paid' | 'free' | 'off'

export type PlaySettings = {
  /** Typing jumps over cells that already hold a letter. */
  skipFilled: boolean
}

export type Scope = 'cell' | 'word' | 'puzzle'

/** What the live region says next; the component translates `key` under `Play.announce`. */
export type Announcement = { id: number; key: 'checked' | 'allCorrect' | 'revealed' | 'solved'; values?: Record<string, number | string> }

export type PlayState = {
  /** The board's view of `source`; a custom puzzle's `id` is `c:<id>`, so its progress is kept apart. */
  puzzle: BoardPuzzle | null
  source: PlaySource | null
  help: HelpMode
  model: PuzzleModel | null
  status: 'idle' | 'playing' | 'solved'
  /** Per cell: the typed token, '' when empty. */
  entries: string[]
  /** Per cell: `MARK_*` bit flags from `helpers/puzzle/check.ts`. */
  marks: number[]
  cursor: Cursor
  /** The cell the last letter went into, so Armenian `ւ` can complete the `ո` there. */
  lastTyped: number | null
  /** Play time banked so far; `resumedAt` is when the running stretch started (null while paused). */
  elapsedMs: number
  resumedAt: number | null
  checks: number
  reveals: number
  revealedWordIds: number[]
  /** Paid help waiting for the server to charge it; the board changes when it answers. */
  helping: { action: HelpAction; scope: Scope } | null
  /** The last help the server refused (credits) or could not be reached for, until dismissed. */
  helpError: { action: HelpAction; scope: Scope; error: unknown } | null
  /** The word just completed, for its little celebration; cleared on the next action. */
  completedWord: number | null
  announcement: Announcement | null
  settings: PlaySettings
}

export type PlayActions = {
  start: (source: PlaySource, progress?: Progress) => void
  /** A keystroke or on-screen key. Returns whether it was a letter of the puzzle's language. */
  type: (key: string) => boolean
  erase: () => void
  deleteCell: () => void
  move: (key: ArrowKey) => void
  select: (cell: number) => void
  selectWord: (wordId: number) => void
  toggleDirection: () => void
  nextWord: (back?: boolean) => void
  jumpToEdge: (end: boolean) => void
  /**
   * Check, reveal and clearing wrong letters: on a pool puzzle paid (`helpCredits`), charged by the
   * server first, so they need a connection, and one that would change nothing is never sent. On a
   * custom puzzle free, or nothing at all when its creator turned help off.
   */
  check: (scope: Scope) => Promise<void>
  reveal: (scope: Scope) => Promise<void>
  clearWrong: () => Promise<void>
  dismissHelpError: () => void
  pause: () => void
  resume: () => void
  setSetting: <K extends keyof PlaySettings>(key: K, value: PlaySettings[K]) => void
  hydrateSettings: () => void
  /** Writes the progress now instead of after the debounce — on hide and unload. */
  flush: () => void
}
