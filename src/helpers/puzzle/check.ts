import { type HelpScope, WORD_STATES, type WordState } from '@constants/puzzle'
import { activeWord, type Cursor } from './cursor'
import type { BoardPuzzle, PuzzleModel } from './model'

/**
 * Per-cell marks, as bit flags so a cell can be both revealed and checked. The solution is on
 * the device (a casual game); a check is paid, so the store asks the server before marking.
 */
export const MARK_WRONG = 1
export const MARK_REVEALED = 2
/** Checked and right: locked, typing skips over it. */
export const MARK_LOCKED = 4

export const hasMark = (marks: readonly number[], cell: number, mark: number): boolean => ((marks[cell] ?? 0) & mark) !== 0

export const isSolved = (puzzle: BoardPuzzle, entries: readonly string[]): boolean =>
  puzzle.solution.every((token, cell) => !token || entries[cell] === token)

export const isWordFull = (entries: readonly string[], cells: readonly number[]): boolean => cells.every((cell) => entries[cell])

export const isWordCorrect = (puzzle: BoardPuzzle, entries: readonly string[], cells: readonly number[]): boolean =>
  cells.every((cell) => entries[cell] === puzzle.solution[cell])

/** Marks the filled cells among `cells`: wrong ones flagged, right ones locked. Returns how many were wrong. */
export const checkCells = (puzzle: BoardPuzzle, entries: readonly string[], marks: number[], cells: readonly number[]): number => {
  let wrong = 0
  for (const cell of cells) {
    if (!entries[cell]) continue
    if (entries[cell] === puzzle.solution[cell]) {
      marks[cell] = ((marks[cell] ?? 0) & ~MARK_WRONG) | MARK_LOCKED
    } else {
      marks[cell] = (marks[cell] ?? 0) | MARK_WRONG
      wrong++
    }
  }
  return wrong
}

/**
 * Whether checking `cells` would tell something new: a letter neither locked (checked right) nor
 * already marked wrong. A paid check that would not is answered from the marks, free.
 */
export const wouldCheck = (entries: readonly string[], marks: readonly number[], cells: readonly number[]): boolean =>
  cells.some((cell) => Boolean(entries[cell]) && !hasMark(marks, cell, MARK_LOCKED) && !hasMark(marks, cell, MARK_WRONG))

/** Whether revealing `cells` would change a letter — a paid reveal that would not is never sent. */
export const wouldReveal = (puzzle: BoardPuzzle, entries: readonly string[], cells: readonly number[]): boolean =>
  cells.some((cell) => entries[cell] !== puzzle.solution[cell])

/** Fills `cells` with the solution, flagged as revealed and locked. Returns how many changed. */
export const revealCells = (puzzle: BoardPuzzle, entries: string[], marks: number[], cells: readonly number[]): number => {
  let revealed = 0
  for (const cell of cells) {
    if (entries[cell] === puzzle.solution[cell] && hasMark(marks, cell, MARK_LOCKED)) continue
    if (entries[cell] !== puzzle.solution[cell]) revealed++
    entries[cell] = puzzle.solution[cell]!
    marks[cell] = MARK_REVEALED | MARK_LOCKED
  }
  return revealed
}

const STATE_CODE = Object.fromEntries(WORD_STATES.map((state, code) => [state, code])) as Record<WordState, number>

/**
 * How each word went, as `WORD_STATES` codes in word order (`wordCells` from the board model):
 * open until every letter is right, then solved, helped (some letters revealed) or revealed.
 */
export const wordStates = (
  puzzle: BoardPuzzle,
  wordCells: readonly (readonly number[])[],
  entries: readonly string[],
  marks: readonly number[]
): number[] =>
  wordCells.map((cells) => {
    if (!isWordCorrect(puzzle, entries, cells)) return STATE_CODE.open
    const revealed = cells.filter((cell) => hasMark(marks, cell, MARK_REVEALED)).length
    if (!revealed) return STATE_CODE.solved
    return revealed === cells.length ? STATE_CODE.revealed : STATE_CODE.helped
  })

/** Every letter cell, for whole-puzzle checks. */
export const letterCells = (puzzle: BoardPuzzle): number[] =>
  puzzle.solution.flatMap((token, cell) => (token ? [cell] : []))

/** The cells a check or reveal covers: the cursor's letter, its word, or every letter. */
export const scopeCells = (puzzle: BoardPuzzle, model: PuzzleModel, cursor: Cursor, scope: HelpScope): number[] => {
  if (scope === 'cell') return [cursor.cell]
  if (scope === 'word') return [...model.wordCells[activeWord(model, cursor)]!]
  return letterCells(puzzle)
}
