import { localePath } from '@i18n/pathname'
import { displayCellIn, tagLocale } from '@constants/alphabet'
import type { CustomPuzzleView } from '@constants/custom'
import type { Locale } from '@constants/puzzle'
import { customPuzzlePath } from '@constants/routes'
import { cellsOfWord } from '@helpers/puzzle/model'
import { absoluteUrl } from '@helpers/url'

/** A published puzzle's one canonical prefix: its language when that is a site language, else English. */
export const canonicalLocaleOf = (tag: string): Locale => tagLocale(tag) ?? 'en'

/** The link to a published puzzle, at its canonical URL. */
export const customPuzzleUrl = (id: string, tag: string): string => absoluteUrl(localePath(canonicalLocaleOf(tag), customPuzzlePath(id)))

/** A published puzzle's word bank: its answers in grid letters, in the language's order. */
export const wordBankOf = (puzzle: CustomPuzzleView): string[] =>
  puzzle.words
    .map((word) =>
      cellsOfWord(word, puzzle.width)
        .map((cell) => displayCellIn(puzzle.solution[cell] ?? '', puzzle.lang))
        .join('')
    )
    .sort(new Intl.Collator(puzzle.lang).compare)
