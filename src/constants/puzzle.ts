/**
 * Puzzle vocabulary shared by the web app and the API: locales, formats, topics, sizes and
 * the shape of a puzzle on the wire.
 *
 * **Twin file.** `src/constants/puzzle.ts` (web) and `server/src/lib/puzzle.ts` (API) must stay
 * byte-identical below the marker line — `tests/unit/twins.spec.ts` fails on drift. The server
 * cannot import from `src/` (separate package, NodeNext resolution), which is why the rules
 * are duplicated rather than shared.
 */
// --- twin: keep identical below this line ---

/**
 * The languages puzzles are written in. Each has its own word pool, never translated.
 * `en`, `ru` and `hy` stay first: English is the default, and the other two were here from the start.
 * Marathi (`mr`) stands in for Turkish. `zh` is Simplified Chinese; `nb` is Norwegian Bokmål.
 */
export const LOCALES = [
  'en',
  'ru',
  'hy',
  'es',
  'pt',
  'fr',
  'de',
  'id',
  'mr',
  'it',
  'pl',
  'vi',
  'uk',
  'ar',
  'hi',
  'ko',
  'bn',
  'ja',
  'zh',
  'fa',
  'nl',
  'ro',
  'el',
  'cs',
  'sv',
  'hu',
  'he',
  'fil',
  'ms',
  'ur',
  'th',
  'ta',
  'sw',
  'fi',
  'da',
  'nb',
  'sk',
  'bg',
  'hr',
  'ka',
  'te',
] as const
export type Locale = (typeof LOCALES)[number]

export const isLocale = (value: unknown): value is Locale => LOCALES.includes(value as Locale)

/**
 * `classic`: a free-form grid with numbered Across/Down clue lists.
 * `scanword` (сканворд, սկանվորդ): clues printed inside grid cells, arrows pointing to the answer.
 */
export const FORMATS = ['classic', 'scanword'] as const
export type PuzzleFormat = (typeof FORMATS)[number]

export const isFormat = (value: unknown): value is PuzzleFormat => FORMATS.includes(value as PuzzleFormat)

export const TOPICS = [
  'general',
  'nature',
  'animals',
  'food',
  'geography',
  'history',
  'science',
  'sport',
  'arts',
  'home',
  'professions',
  'localCulture',
] as const
export type Topic = (typeof TOPICS)[number]

/** A request may leave the topic open: the puzzle is then built from every topic. */
export type TopicChoice = Topic | 'any'

export const isTopic = (value: unknown): value is Topic => TOPICS.includes(value as Topic)
export const isTopicChoice = (value: unknown): value is TopicChoice => value === 'any' || isTopic(value)

/** Proper nouns (cities, rivers, heroes) are fair answers only where the topic is about them. */
export const PROPER_NOUN_TOPICS: readonly Topic[] = ['geography', 'localCulture']

/** 1 — everyday words with direct clues · 2 — broader vocabulary · 3 — rarer words, oblique clues. */
export const DIFFICULTIES = [1, 2, 3] as const
export type Difficulty = (typeof DIFFICULTIES)[number]

export const isDifficulty = (value: unknown): value is Difficulty => DIFFICULTIES.includes(value as Difficulty)

export const SIZES = ['small', 'medium', 'large'] as const
export type PuzzleSize = (typeof SIZES)[number]

export const isSize = (value: unknown): value is PuzzleSize => SIZES.includes(value as PuzzleSize)

export type GridSpec = { width: number; height: number; minWords: number; maxWords: number }

/**
 * The box each layout fills. Classic grids are cropped to what was placed; scanwords keep
 * their rectangle and are portrait-first, because most of them are solved on a phone.
 */
export const GRID_SPECS: Record<PuzzleFormat, Record<PuzzleSize, GridSpec>> = {
  classic: {
    small: { width: 9, height: 9, minWords: 8, maxWords: 14 },
    medium: { width: 13, height: 13, minWords: 16, maxWords: 24 },
    large: { width: 15, height: 15, minWords: 22, maxWords: 34 },
  },
  scanword: {
    small: { width: 8, height: 10, minWords: 8, maxWords: 22 },
    medium: { width: 10, height: 13, minWords: 13, maxWords: 34 },
    large: { width: 13, height: 17, minWords: 22, maxWords: 52 },
  },
}

/** Word lengths, in cells. */
export const MIN_WORD_LENGTH = 3
export const MAX_WORD_LENGTH = 14

/** Seen entry ids a device keeps per locale and sends as `exclude`: about 130 puzzles. */
export const MAX_EXCLUDE = 4000

/**
 * How each word of a puzzle went for a signed-in player, one byte per word in the puzzle's word
 * order (`PuzzlePlay.states`): `open` until the word is right; then `solved` with no letter
 * revealed, `helped` with some, `revealed` with every one. The first outcome stays.
 */
export const WORD_STATES = ['open', 'solved', 'helped', 'revealed'] as const
export type WordState = (typeof WORD_STATES)[number]

/** Puzzles in one `POST /puzzles/plays`. */
export const MAX_SYNCED_PLAYS = 50

/** A full clue (classic lists) and a short one (scanword cells). */
export const MAX_CLUE_LENGTH = 90
export const MAX_SHORT_CLUE_LENGTH = 24

/**
 * The custom maker (`docs/CUSTOM_PLAN.md`): the creator's own words and clues, in any language.
 * Every word is placed, so the grid is sized to the list and these bounds keep it solvable.
 */
export const CUSTOM_MIN_WORDS = 5
export const CUSTOM_MAX_WORDS = 50
export const CUSTOM_MIN_WORD_LENGTH = 2
export const CUSTOM_MAX_WORD_LENGTH = 20
/** A classic custom clue; a scanword's must still fit a cell (`MAX_SHORT_CLUE_LENGTH`). */
export const CUSTOM_MAX_CLUE_LENGTH = 120
/**
 * Printing a custom puzzle, or publishing a version of it, in credits (`docs/BILLING.md`): making
 * and editing are free, and two a month fit in the free credits.
 */
export const CUSTOM_ACTION_CREDITS = 5

/**
 * Saving a daily crossword as PDF, in credits, each time (`docs/BILLING.md`): playing the daily is
 * free. Any other stored puzzle's PDF is free, since building it was paid for.
 */
export const DAILY_PRINT_CREDITS = 5

export const REPORT_REASONS = ['wrongClue', 'notAWord', 'offensive', 'typo', 'other'] as const
export type ReportReason = (typeof REPORT_REASONS)[number]

/** A custom note, only when the reason is `other`. */
export const MAX_REPORT_NOTE = 500

export const isReportReason = (value: unknown): value is ReportReason => REPORT_REASONS.includes(value as ReportReason)

export type Direction = 'across' | 'down'

/**
 * Where a scanword clue's answer runs, seen from its clue cell: `right` and `down` start in the
 * neighbouring cell; `downRight` starts below and runs right, `rightDown` starts right and runs down.
 */
export type Arrow = 'right' | 'down' | 'downRight' | 'rightDown'

/**
 * One grid cell, row-major. `L` holds a letter (`n` is the classic clue number), `B` is a block
 * — in a scanword a decorative tile, `d` naming which sticker it shows — and `C` is a scanword
 * clue cell holding one or two clues.
 */
export type CellView = { k: 'L'; n?: number } | { k: 'B'; d?: number } | { k: 'C'; clues: number[] }

export type WordView = {
  id: number
  dir: Direction
  row: number
  col: number
  length: number
  clue: string
  /** Classic: the printed number. */
  number?: number
  /** Scanword: the clue cell and how the arrow bends from it. */
  clueCell?: number
  arrow?: Arrow
  /** The pool entry — what the device adds to its seen-list. */
  entryId: number
}

export type PuzzleView = {
  id: string
  locale: Locale
  format: PuzzleFormat
  topic: TopicChoice
  difficulty: Difficulty
  width: number
  height: number
  cells: CellView[]
  words: WordView[]
  /** Per cell: the letter token (`ու` and `և` are one token), '' for blocks and clue cells. */
  solution: string[]
  createdAt: string
  /** A daily crossword's (today's or an earlier day's): saving it as PDF costs `DAILY_PRINT_CREDITS`. */
  daily?: true
}

/**
 * Credits: what a new puzzle costs, by size plus a step per difficulty — 5 to 17. Opening a
 * stored puzzle (a shared link, history) is free; building one and help on the board (check, reveal, clear) are charged.
 * `docs/BILLING.md` is the business model in one page — change both together.
 */
export const SIZE_CREDITS: Record<PuzzleSize, number> = { small: 5, medium: 10, large: 15 }
export const DIFFICULTY_CREDITS: Record<Difficulty, number> = { 1: 0, 2: 1, 3: 2 }

export const puzzleCredits = (size: PuzzleSize, difficulty: Difficulty): number => SIZE_CREDITS[size] + DIFFICULTY_CREDITS[difficulty]

/**
 * Free credits every holder — a guest device, an account — gets each calendar month: a medium
 * puzzle at medium difficulty (`docs/BILLING.md`). Spent before bought credits; what is left at
 * the end of the month does not carry over.
 */
export const FREE_MONTHLY_CREDITS = puzzleCredits('medium', 2)

/** Paid once; credits never expire. `usd` is the list price, shown until Paddle's localized one arrives. */
export const CREDIT_PACKS = [
  { id: 'starter', credits: 200, usd: 4.99 },
  { id: 'popular', credits: 600, usd: 11.99 },
  { id: 'big', credits: 2000, usd: 29.99 },
] as const
export type CreditPackId = (typeof CREDIT_PACKS)[number]['id']

export const isCreditPackId = (value: unknown): value is CreditPackId => CREDIT_PACKS.some(({ id }) => id === value)

/**
 * Balances are kept in tenths of a credit (as money is kept in cents), so a letter check or reveal can
 * cost 0.1. Prices and the wire speak credits; only the database and the charge speak tenths.
 */
export const CREDIT_TENTHS = 10
export const toTenths = (credits: number): number => Math.round(credits * CREDIT_TENTHS)
export const fromTenths = (tenths: number): number => tenths / CREDIT_TENTHS

/**
 * What help on the board costs, in credits — on every puzzle, the daily and shared ones too
 * (`docs/BILLING.md`). Checking and revealing work on a letter, a word or the whole puzzle;
 * clearing wrong letters always works on the whole puzzle (scope `puzzle`).
 */
export const HELP_ACTIONS = ['check', 'reveal', 'clearWrong'] as const
export type HelpAction = (typeof HELP_ACTIONS)[number]
export const HELP_SCOPES = ['cell', 'word', 'puzzle'] as const
export type HelpScope = (typeof HELP_SCOPES)[number]
export const CHECK_CREDITS: Record<HelpScope, number> = { cell: 0.1, word: 0.5, puzzle: 1 }
export const REVEAL_CREDITS: Record<HelpScope, number> = { cell: 0.1, word: 1, puzzle: 3 }
export const CLEAR_WRONG_CREDITS = 0.5

export const helpCredits = (action: HelpAction, scope: HelpScope): number =>
  action === 'clearWrong' ? CLEAR_WRONG_CREDITS : (action === 'check' ? CHECK_CREDITS : REVEAL_CREDITS)[scope]

export const isHelpAction = (value: unknown): value is HelpAction => HELP_ACTIONS.includes(value as HelpAction)
export const isHelpScope = (value: unknown): value is HelpScope => HELP_SCOPES.includes(value as HelpScope)

/** Envelope codes of a refused `POST /puzzles` or `POST /puzzles/:id/help`: HTTP 402, or 429 for `freeBusy`. */
export const BILLING_CODE = {
  /** A guest's free credits do not cover the puzzle: signing in gives more each month and lets them buy credits. */
  signInRequired: 4021,
  /** Signed in, and free plus bought credits are below the puzzle's price. */
  insufficientCredits: 4022,
  /** The puzzle would spend free credits, but they are paused for a while: too many puzzles took them in the last hour. */
  freeBusy: 4291,
} as const
