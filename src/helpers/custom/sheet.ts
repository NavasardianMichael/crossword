import type { CustomGrid, CustomPuzzleWord } from '@constants/custom'
import type { PuzzleFormat } from '@constants/puzzle'
import type { PdfPuzzle } from '@helpers/puzzle/pdf'

/**
 * The PDF sheet of a custom grid, with the clue of each word (`clues[word.id]`, by the list's
 * order). A scanword keeps the layout's word order: its clue cells name words by their place in
 * that order. A classic one lists its clues by number, across first.
 */
export const sheetOf = (grid: CustomGrid, puzzle: { lang: string; format: PuzzleFormat }, clues: readonly string[]): PdfPuzzle & { words: CustomPuzzleWord[] } => {
  const words = grid.words.map((word) => ({ ...word, clue: clues[word.id] ?? '' }))
  return {
    locale: puzzle.lang,
    format: puzzle.format,
    width: grid.width,
    height: grid.height,
    cells: grid.cells,
    solution: grid.solution,
    words: puzzle.format === 'classic' ? words.sort((a, b) => (a.number ?? 0) - (b.number ?? 0) || (a.dir === 'across' ? -1 : 1)) : words,
  }
}
