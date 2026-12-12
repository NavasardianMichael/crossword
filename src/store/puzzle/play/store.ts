import { create } from 'zustand'
import { combine } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { customSolveAPI } from '@api/custom/main'
import { helpAPI, sendResultAPI } from '@api/puzzles/main'
import { appendSelectors } from '@store/appendSelectors'
import { useBillingStoreBase } from '@store/billing/store'
import { usePlaysStoreBase } from '@store/puzzle/plays/store'
import { compositionOpenIn, foldTypedIn, mergeTypedIn, spillTyped, tagLocale } from '@constants/alphabet'
import { STORAGE_KEYS } from '@constants/app'
import type { HelpAction } from '@constants/puzzle'
import { trackEvent } from '@helpers/analytics'
import { saveProgress } from '@helpers/offline/db'
import {
  checkCells,
  hasMark,
  isSolved,
  isWordFull,
  MARK_LOCKED,
  MARK_WRONG,
  revealCells,
  scopeCells as cellsOf,
  wouldCheck,
  wouldReveal,
} from '@helpers/puzzle/check'
import {
  activeWord,
  afterType,
  edgeOfWord,
  firstEmptyOfWord,
  initialCursor,
  moveCursor,
  nextWord,
  previousInWord,
  selectCell,
  toggleDirection,
} from '@helpers/puzzle/cursor'
import { type BoardPuzzle, buildModel } from '@helpers/puzzle/model'
import { reportError } from '@helpers/reportError'
import { readJson, writeJson } from '@helpers/storage'
import type { HelpMode, PlayActions, PlaySettings, PlaySource, PlayState, Scope } from './types'

const DEFAULT_SETTINGS: PlaySettings = { skipFilled: true }

const initialState: PlayState = {
  puzzle: null,
  source: null,
  help: 'paid',
  model: null,
  status: 'idle',
  entries: [],
  marks: [],
  cursor: { cell: 0, dir: 'across' },
  lastTyped: null,
  elapsedMs: 0,
  resumedAt: null,
  checks: 0,
  reveals: 0,
  revealedWordIds: [],
  helping: null,
  helpError: null,
  completedWord: null,
  announcement: null,
  settings: DEFAULT_SETTINGS,
}

const SAVE_DEBOUNCE_MS = 400
let saveTimer: ReturnType<typeof setTimeout> | undefined
let announcementId = 0

/** The board's view of what is played. A custom puzzle's id is `c:<id>`: its saved progress never meets a pool puzzle's. */
export const boardPuzzleOf = (source: PlaySource): BoardPuzzle =>
  source.kind === 'pool' ? source.puzzle : { ...source.puzzle, id: `c:${source.puzzle.id}`, locale: source.puzzle.lang }

const helpModeOf = (source: PlaySource): HelpMode => (source.kind === 'pool' ? 'paid' : source.puzzle.helpAllowed ? 'free' : 'off')

/** Korean syllables split when a vowel follows a final consonant; no other script does. */
const spillIn = (previous: string, key: string, tag: string) => {
  const locale = tagLocale(tag)
  return locale ? spillTyped(previous, key, locale) : null
}

export const elapsedOf = (state: Pick<PlayState, 'elapsedMs' | 'resumedAt'>, now = Date.now()): number =>
  state.elapsedMs + (state.resumedAt ? now - state.resumedAt : 0)

/**
 * One puzzle being played. Every rule (where the cursor goes, what counts as a letter, what a
 * check marks) lives in pure helpers; this store sequences them, keeps the clock, saves
 * progress to the device and notices the solve.
 */
export const usePlayStoreBase = create<PlayState & PlayActions>()(
  immer(
    combine(initialState, (set, get): PlayActions => {
      const save = () => {
        const state = get()
        if (!state.puzzle) return
        const custom = state.source?.kind === 'custom' ? state.source.puzzle : null
        void saveProgress({
          puzzleId: state.puzzle.id,
          entries: [...state.entries],
          marks: [...state.marks],
          cursor: { ...state.cursor },
          elapsedMs: elapsedOf(state),
          status: state.status === 'solved' ? 'solved' : 'playing',
          checks: state.checks,
          reveals: state.reveals,
          revealedWordIds: [...state.revealedWordIds],
          ...(custom
            ? {
                version: custom.version,
                custom: {
                  title: custom.title,
                  lang: custom.lang,
                  format: custom.format,
                  letters: state.puzzle.solution.filter(Boolean).length,
                },
              }
            : {}),
          updatedAt: Date.now(),
        })
        // Custom puzzles are not pool puzzles: they never join the account's seen-list.
        if (!custom) usePlaysStoreBase.getState().schedule()
      }

      const scheduleSave = () => {
        clearTimeout(saveTimer)
        saveTimer = setTimeout(save, SAVE_DEBOUNCE_MS)
      }

      /** Called after every write: completes the solve when the last letter is right. */
      const settle = () => {
        const state = get()
        if (state.status === 'playing' && state.puzzle && isSolved(state.puzzle, state.entries)) {
          const elapsedMs = elapsedOf(state)
          set((draft) => {
            draft.status = 'solved'
            draft.elapsedMs = elapsedMs
            draft.resumedAt = null
            draft.announcement = { id: ++announcementId, key: 'solved', values: { seconds: Math.round(elapsedMs / 1000) } }
          })
          const { puzzle, source, revealedWordIds, reveals } = get()
          const seconds = Math.round(elapsedMs / 1000)
          if (source?.kind === 'custom') {
            const { id, version, format } = source.puzzle
            trackEvent('custom_solved', { format, seconds, reveals })
            // The time goes on the creator's results now; a name the solver types follows.
            customSolveAPI({ id, version, seconds, helped: reveals > 0 }).catch((error: unknown) =>
              reportError(error, 'custom:solve', { silent: true })
            )
          } else {
            trackEvent('puzzle_solved', { locale: puzzle!.locale, format: puzzle!.format, seconds, reveals })
            sendResultAPI({ puzzleId: puzzle!.id, solved: true, revealedWordIds: [...revealedWordIds] }).catch((error: unknown) =>
              reportError(error, 'puzzle:result', { silent: true })
            )
          }
          clearTimeout(saveTimer)
          save()
          return
        }
        scheduleSave()
      }

      const scopeCells = (scope: Scope): number[] => {
        const { puzzle, model, cursor } = get()
        return puzzle && model ? cellsOf(puzzle, model, cursor, scope) : []
      }

      /**
       * Paid help: the server charges first and `apply` runs only once it answers, and only on
       * the same puzzle, still being played (the board may have moved on meanwhile). A custom
       * puzzle's help is free (applied at once) or off.
       */
      const payFor = async (action: HelpAction, scope: Scope, apply: () => void): Promise<void> => {
        const { puzzle, help } = get()
        if (!puzzle || help === 'off') return
        if (help === 'free') return apply()
        set((state) => {
          state.helping = { action, scope }
          state.helpError = null
        })
        try {
          const billing = await helpAPI({ puzzleId: puzzle.id, action, scope })
          if (billing) useBillingStoreBase.getState().apply(billing)
        } catch (error) {
          set((state) => {
            state.helping = null
            state.helpError = { action, scope, error }
          })
          return
        }
        set((state) => {
          state.helping = null
        })
        if (get().puzzle?.id !== puzzle.id || get().status !== 'playing') return
        apply()
      }

      return {
        start: (source, progress) => {
          clearTimeout(saveTimer)
          const puzzle = boardPuzzleOf(source)
          const model = buildModel(puzzle)
          const size = puzzle.width * puzzle.height
          const solved = progress?.status === 'solved'
          set((state) => {
            state.puzzle = puzzle
            state.source = source
            state.help = helpModeOf(source)
            state.model = model
            state.status = solved ? 'solved' : 'playing'
            state.entries = progress?.entries.length === size ? progress.entries : new Array<string>(size).fill('')
            state.marks = progress?.marks.length === size ? progress.marks : new Array<number>(size).fill(0)
            state.cursor = progress?.cursor ?? initialCursor(puzzle, model)
            state.lastTyped = null
            state.elapsedMs = progress?.elapsedMs ?? 0
            state.resumedAt = solved ? null : Date.now()
            state.checks = progress?.checks ?? 0
            state.reveals = progress?.reveals ?? 0
            state.revealedWordIds = progress?.revealedWordIds ?? []
            state.helping = null
            state.helpError = null
            state.completedWord = null
            state.announcement = null
          })
          if (!progress) save()
        },

        type: (key) => {
          const { puzzle, model, status, lastTyped, entries, cursor, marks } = get()
          if (!puzzle || !model || status !== 'playing') return false

          // A follow-up keystroke can finish the previous cell: Armenian ո+ւ, Dutch i+j,
          // a vowel sign, or the next jamo of a Hangul syllable.
          if (lastTyped !== null && entries[lastTyped] && !hasMark(marks, lastTyped, MARK_LOCKED)) {
            const merged = mergeTypedIn(entries[lastTyped]!, key, puzzle.locale)
            if (merged) {
              set((state) => {
                state.entries[lastTyped] = merged
                state.lastTyped = compositionOpenIn(merged, puzzle.locale) ? lastTyped : null
                state.marks[lastTyped] = state.marks[lastTyped]! & ~MARK_WRONG
              })
              settle()
              return true
            }
            const spilled = spillIn(entries[lastTyped]!, key, puzzle.locale)
            if (spilled) {
              set((state) => {
                state.entries[lastTyped] = spilled.stay
                state.marks[lastTyped] = state.marks[lastTyped]! & ~MARK_WRONG
              })
              key = spilled.next
            }
          }

          const token = foldTypedIn(key, puzzle.locale)
          if (!token) return false
          const word = activeWord(model, cursor)
          const wasFull = isWordFull(entries, model.wordCells[word]!)

          set((state) => {
            const cell = cursor.cell
            if (!hasMark(state.marks, cell, MARK_LOCKED)) {
              state.entries[cell] = token
              state.marks[cell] = state.marks[cell]! & ~MARK_WRONG
            }
            state.lastTyped = cell
            state.completedWord = !wasFull && isWordFull(state.entries, model.wordCells[word]!) ? word : null
            state.cursor = afterType(puzzle, model, state.entries, cursor, state.settings.skipFilled)
          })
          settle()
          return true
        },

        erase: () => {
          const { puzzle, model, status, entries, cursor, marks } = get()
          if (!puzzle || !model || status !== 'playing') return
          const target = entries[cursor.cell] && !hasMark(marks, cursor.cell, MARK_LOCKED) ? cursor : previousInWord(puzzle, model, cursor)
          set((state) => {
            if (!hasMark(state.marks, target.cell, MARK_LOCKED)) {
              state.entries[target.cell] = ''
              state.marks[target.cell] = 0
            }
            state.cursor = target
            state.lastTyped = null
            state.completedWord = null
          })
          scheduleSave()
        },

        deleteCell: () => {
          const { status, cursor, marks } = get()
          if (status !== 'playing' || hasMark(marks, cursor.cell, MARK_LOCKED)) return
          set((state) => {
            state.entries[cursor.cell] = ''
            state.marks[cursor.cell] = 0
            state.lastTyped = null
          })
          scheduleSave()
        },

        move: (key) => {
          const { puzzle, model, cursor } = get()
          if (!puzzle || !model) return
          set((state) => {
            state.cursor = moveCursor(puzzle, model, cursor, key)
            state.lastTyped = null
          })
        },

        select: (cell) => {
          const { model, cursor } = get()
          if (!model) return
          set((state) => {
            state.cursor = selectCell(model, cursor, cell)
            state.lastTyped = null
          })
        },

        selectWord: (wordId) => {
          const { puzzle, model, entries } = get()
          if (!puzzle || !model || !puzzle.words[wordId]) return
          set((state) => {
            state.cursor = firstEmptyOfWord(puzzle, model, entries, wordId)
            state.lastTyped = null
          })
        },

        toggleDirection: () => {
          const { model, cursor } = get()
          if (!model) return
          set((state) => {
            state.cursor = toggleDirection(model, cursor)
          })
        },

        nextWord: (back = false) => {
          const { puzzle, model, entries, cursor } = get()
          if (!puzzle || !model) return
          set((state) => {
            state.cursor = nextWord(puzzle, model, entries, cursor, back)
            state.lastTyped = null
          })
        },

        jumpToEdge: (end) => {
          const { puzzle, model, cursor } = get()
          if (!puzzle || !model) return
          set((state) => {
            state.cursor = edgeOfWord(puzzle, model, cursor, end)
          })
        },

        check: async (scope) => {
          const { puzzle, status, helping, entries, marks } = get()
          if (!puzzle || status !== 'playing' || helping) return
          // The cells asked for when the player chose; the cursor may move while the server answers.
          const cells = scopeCells(scope)
          const apply = () => {
            set((state) => {
              const wrong = checkCells(puzzle, state.entries, state.marks, cells)
              state.checks++
              state.announcement = wrong
                ? { id: ++announcementId, key: 'checked', values: { count: wrong } }
                : { id: ++announcementId, key: 'allCorrect' }
            })
            scheduleSave()
          }
          // Nothing to check (empty, or already marked): the menu offers it greyed out, so nothing to do.
          if (!wouldCheck(entries, marks, cells)) return
          await payFor('check', scope, apply)
        },

        reveal: async (scope) => {
          const { puzzle, model, status, helping, entries } = get()
          if (!puzzle || !model || status !== 'playing' || helping) return
          const cells = scopeCells(scope)
          if (!wouldReveal(puzzle, entries, cells)) return

          await payFor('reveal', scope, () => {
            set((state) => {
              const count = revealCells(puzzle, state.entries, state.marks, cells)
              if (!count) return
              state.reveals += count
              const touched = new Set(state.revealedWordIds)
              for (const cell of cells) {
                if (model.across[cell]! >= 0) touched.add(model.across[cell]!)
                if (model.down[cell]! >= 0) touched.add(model.down[cell]!)
              }
              state.revealedWordIds = [...touched]
              state.announcement = { id: ++announcementId, key: 'revealed', values: { count } }
            })
            settle()
          })
        },

        dismissHelpError: () => {
          set((state) => {
            state.helpError = null
          })
        },

        clearWrong: async () => {
          const { status, helping, marks } = get()
          if (status !== 'playing' || helping || !marks.some((mark) => mark & MARK_WRONG)) return
          await payFor('clearWrong', 'puzzle', () => {
            set((state) => {
              state.marks.forEach((mark, cell) => {
                if (mark & MARK_WRONG) {
                  state.entries[cell] = ''
                  state.marks[cell] = 0
                }
              })
            })
            scheduleSave()
          })
        },

        pause: () => {
          const state = get()
          if (state.status !== 'playing' || !state.resumedAt) return
          const elapsedMs = elapsedOf(state)
          set((draft) => {
            draft.elapsedMs = elapsedMs
            draft.resumedAt = null
          })
          scheduleSave()
        },

        resume: () => {
          const { status, resumedAt } = get()
          if (status !== 'playing' || resumedAt) return
          set((state) => {
            state.resumedAt = Date.now()
          })
        },

        setSetting: (key, value) => {
          set((state) => {
            state.settings[key] = value
          })
          writeJson(STORAGE_KEYS.settings, get().settings)
        },

        hydrateSettings: () => {
          // Only settings that still exist: a removed one (check as I type) stays in old storage.
          const stored = readJson<Partial<PlaySettings>>(STORAGE_KEYS.settings, {})
          set((state) => {
            state.settings = { skipFilled: typeof stored.skipFilled === 'boolean' ? stored.skipFilled : DEFAULT_SETTINGS.skipFilled }
          })
        },

        flush: () => {
          clearTimeout(saveTimer)
          usePlayStoreBase.getState().pause()
          save()
          if (get().source?.kind !== 'custom') void usePlaysStoreBase.getState().sync()
        },
      }
    })
  )
)

export const usePlayStore = appendSelectors(usePlayStoreBase)

/** The pool puzzle being played, for what only pool puzzles have (topic, difficulty, sharing, reports); null on a custom one. */
export const usePoolPuzzle = () => usePlayStoreBase((state) => (state.source?.kind === 'pool' ? state.source.puzzle : null))
