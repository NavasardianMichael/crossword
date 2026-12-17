import { type Schema, Type } from '@google/genai'
import { type CandidateEntry, checkClue, type ClueOption, type ClueStyle, validateBatch, type ValidEntry } from './entryValidation.js'
import { config } from '../config.js'
import { normalizeWord } from '../lib/alphabet.js'
import { LOCALE_CONTENT } from '../lib/content/index.js'
import type { ContentExample } from '../lib/content/types.js'
import { addUsage, generateJson, NO_USAGE, type RequestMeter, type TokenUsage } from '../lib/gemini.js'
import { type Difficulty, type Locale, PROPER_NOUN_TOPICS, type Topic } from '../lib/puzzle.js'

/**
 * Writing crossword words and clues with Gemini.
 *
 * The prompt pairs precise rules in English (what each JSON field means, what is forbidden —
 * models follow constraints best in English, and code enforces them anyway) with material
 * written **natively** in the target language: its crossword style guide, worked examples, the
 * topic, a narrow subtopic. That native material is what keeps the output from reading like a
 * translation.
 *
 * Repeats are fought before the model is asked, not only after: every batch targets a narrow
 * subtopic and a handful of starting letters chosen where the pool is thin (`seeding` from
 * `entryPool.ts`), and names the words of that slice the pool already has.
 *
 * Every word gets two clues per format: a direct one and one from another angle. Difficulty lives in
 * the clue as much as in the word, so an easy puzzle prints the first and a harder one the second
 * (`clueOptions`). Everything the model returns is validated, then a second model edits: it passes
 * or strikes out each clue on its own, and only what it passed is stored.
 */

export const BATCH_SIZE = 25

/** Bumped when the prompt changes, so `GenerationLog` can compare yields across versions. */
export const PROMPT_VARIANT = 'v5'

export type Seeding = {
  subtopic: string
  /** Starting letters (cell tokens) every word must begin with. */
  letters: string[]
  /** Answers already in the pool for this slice, and words rejected on an earlier attempt. */
  avoid: string[]
  examples: ContentExample[]
  /** The length band players ran out of: the batch leans on it instead of the usual mix. */
  lengthBand?: 'short' | 'mid' | 'long'
}

export type GenerateParams = {
  locale: Locale
  topic: Topic
  difficulty: Difficulty
  seeding: Seeding
  /** Epoch ms the generation and its judge must finish by (an inline top-up on a player's request). */
  deadline?: number
  /** Counts every Gemini request, the judge's and failed ones included — read it even when this throws. */
  meter: RequestMeter
}

const ENTRIES_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    entries: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          word: { type: Type.STRING },
          kind: { type: Type.STRING, enum: ['common', 'proper'] },
          directClue: { type: Type.STRING },
          indirectClue: { type: Type.STRING },
          directShort: { type: Type.STRING },
          indirectShort: { type: Type.STRING },
        },
        required: ['word', 'kind', 'directClue', 'indirectClue', 'directShort', 'indirectShort'],
        propertyOrdering: ['word', 'kind', 'directClue', 'indirectClue', 'directShort', 'indirectShort'],
      },
    },
  },
  required: ['entries'],
}

/**
 * What a good clue is, whatever the language: the working rules of crossword editors (agreement and
 * the substitution test, a clue that leads to one answer, examples marked as examples). The native
 * style guide comes after them and decides how they look in its language.
 */
const CLUE_CRAFT = [
  'What makes a clue good:',
  '- Agreement: the clue is the same part of speech as the answer, with the same number and, for a verb, the same form and transitivity. Test it: in a sentence, the clue could stand in for the answer.',
  '- One answer: a solver who knows the number of letters should arrive at this word and not at another common one. If a synonym or a sibling fits as well ("Bird", "Kitchen item", "Small river"), name the feature only this word has.',
  '- The meaning everyone knows: clue the word in its main sense. The topic chooses the words; it never bends a clue. A step is not "a move on the wrestling mat" because the topic is sport, nor a client "someone who hires a running coach": if the word has no sense of its own in the topic, write another word.',
  '- No scenery: a clue names the topic only when the word itself belongs to it. "Flower often decorating club lounge vases" is a bad clue for a dahlia, and "Strong bond between doubles partners" for kinship: the sport in them helps nobody and is not what the word means.',
  '- The telling detail first: what it does, what it is known for, where one meets it. Not a category and a vague adjective, not a dictionary gloss copied out, not a string of synonyms.',
  '- True without exception. What is only usually true is worded so, and when the clue is an example of the answer it says so, the way the language does it ("Atlantic, for one" for ocean).',
  '- Short and natural: something an editor would print. No filler ("a type of", "something that", "a thing used for"), no exclamation, no address to the solver.',
  '- The direct clue defines the word plainly: a solver who knows the word gets it at once.',
  '- The indirect clue comes from another side: a use, a setting, a well-known saying or association, a figurative name. It takes a moment, then feels exactly right. It is fair: never a riddle with several answers, never a pun only its author understands. It is not the direct clue reworded.',
  '- Short clues are clues in their own right, not full clues cut off, and as precise as two or three words allow.',
  '- Across the batch, vary how clues are built: never the same opening or pattern again and again.',
  'Language: spelling, agreement, case endings, diacritics and punctuation are flawless, at the level of a published newspaper. Reread every clue as a proofreader before answering, and replace any entry you are not certain of: the word, the fact or the grammar.',
]

const buildSystemInstruction = (locale: Locale, examples: readonly ContentExample[]): string => {
  const { name, culture, styleGuide } = LOCALE_CONTENT[locale]
  return [
    `You are a native ${name} crossword author writing answer words and clues for crossword and scanword puzzles that people pay for.`,
    `Your solvers are ${name} speakers from ${culture}. Think and write directly in ${name}: never translate from English or any other language, never mix languages, never use a calque where ${name} has its own word.`,
    'Every entry has:',
    `- word: the answer — ONE word, lowercase, spelled exactly as ${name} writes it. No spaces, hyphens, digits or abbreviations.`,
    '- kind: "proper" for a proper noun (a place, a person, a named work), otherwise "common".',
    '- directClue and indirectClue: two different full clues for a crossword list, each at most 90 characters.',
    '- directShort and indirectShort: two different clues of at most 3 words and 24 characters, spaces included, to be printed inside a small scanword cell.',
    'Rules:',
    '- No clue may contain the answer, a word of the same root, or a part of it.',
    '- Every word is a real, well-known dictionary word (or, where allowed, a well-known proper noun) — never invented.',
    `- Standard, current ${name} that native speakers recognize: no slang, jargon, dialect or archaic words, and no foreign word where ${name} has its own (a loanword only when it is fully at home in everyday ${name}).`,
    '- Words worth finding: ones a solver is glad to have remembered, not fillers that live only in crosswords.',
    '- Every word in its dictionary (headword) form, as the style guide specifies.',
    '- A compound only when it is a dictionary entry in its own right; never coin one.',
    '- Prefer words built mostly from letters common in the language: they cross other words easily.',
    '- Facts in clues are stable and verifiable. No politics, wars, tragedies, religious disputes, nothing rude or sexual.',
    '- All entries in a batch are different words: never two forms or derivatives of one word, nor two words of the same root.',
    ...CLUE_CRAFT,
    `The style guide below, written in ${name}, is binding; where it is more specific than the rules above, follow it:`,
    styleGuide,
    'Examples of the tone, each with one full and one short clue:',
    ...examples.map((example) => JSON.stringify({ word: example.word, full: example.clue, short: example.shortClue })),
  ].join('\n')
}

/** What the native difficulty guide leaves implicit: how far the vocabulary may stray at each level. */
const VOCABULARY_FLOOR: Record<Difficulty, string> = {
  1: 'Only words every adult native speaker uses in daily life.',
  2: 'Words an educated adult knows without a dictionary.',
  3: 'Rarer still means standard and current: never archaic, dialectal, slang or specialist jargon.',
}

/** Word counts per length band: the usual mix, or one leaning on the band players ran out of. */
const LENGTH_MIX: Record<'usual' | 'short' | 'mid' | 'long', [number, number, number]> = {
  usual: [10, 10, 5],
  short: [18, 5, 2],
  mid: [5, 16, 4],
  long: [3, 8, 14],
}

const lengthLine = (shortCells: boolean, band: Seeding['lengthBand']): string => {
  const [short, mid, long] = LENGTH_MIX[band ?? 'usual']
  return shortCells
    ? `Word lengths: about ${short} words of 2–3 cells, ${mid} of 4–6 cells, ${long} of 7 cells or more. Count cells, not code points: one Han character, one Hangul syllable, one kana, or one akshara.`
    : `Word lengths: about ${short} words of 3–5 letters, ${mid} of 6–8 letters, ${long} of 9 letters or more.`
}

const buildPrompt = ({ locale, topic, difficulty, seeding }: GenerateParams): string => {
  const { topicNames, difficultyGuide } = LOCALE_CONTENT[locale]
  const shortCells = locale === 'zh' || locale === 'ja' || locale === 'ko' || locale === 'hi' || locale === 'mr' || locale === 'bn' || locale === 'ta' || locale === 'th' || locale === 'te'
  const lines = [
    `Write up to ${BATCH_SIZE} new entries. Fewer good ones are better than a full batch with fillers.`,
    `Topic: ${topicNames[topic]}. Focus on: ${seeding.subtopic}.`,
    'Every word belongs to the topic by itself: someone shown only the word would place it there. When the focus runs out of such words, take them from anywhere in the topic; when the topic runs out too, stop.',
    'Spread the batch across the whole subtopic, and across the parts of speech the style guide allows: no clusters of near-synonyms.',
    `Difficulty: ${difficultyGuide[difficulty]}`,
    VOCABULARY_FLOOR[difficulty],
    lengthLine(shortCells, seeding.lengthBand),
    PROPER_NOUN_TOPICS.includes(topic)
      ? 'Well-known proper nouns of this topic are welcome, but at most a third of the batch.'
      : 'No proper nouns at all.',
  ]
  if (seeding.letters.length) {
    lines.splice(4, 0, `Every word must start with one of these letters: ${seeding.letters.join(', ')}. Use all of them if the topic has good words for each, but never reach for an unfitting word to fill a letter.`)
  }
  if (seeding.avoid.length) {
    lines.push(`These words are already used — do not write any of them, or any word of the same root:\n${seeding.avoid.join(', ')}`)
  }
  return lines.join('\n')
}

/** The clue fields of a generated entry, and how oblique each is meant to be. */
const CLUE_FIELDS = [
  { field: 'directClue', style: 'full', indirect: false },
  { field: 'indirectClue', style: 'full', indirect: true },
  { field: 'directShort', style: 'short', indirect: false },
  { field: 'indirectShort', style: 'short', indirect: true },
] as const satisfies readonly { field: string; style: ClueStyle; indirect: boolean }[]

/**
 * The model's entries, validated. A clue that breaks a rule is dropped on its own; the word stays
 * while it has a clue left for each format.
 */
export const readEntries = (
  text: string,
  locale: Locale,
  topic: Topic,
  difficulty: Difficulty
): { candidates: CandidateEntry[]; valid: ValidEntry[] } => {
  let items: unknown
  try {
    items = (JSON.parse(text) as { entries?: unknown } | null)?.entries
  } catch {
    return { candidates: [], valid: [] }
  }
  if (!Array.isArray(items)) return { candidates: [], valid: [] }

  const candidates: CandidateEntry[] = []
  const options = new Map<string, ClueOption[]>()
  for (const item of items) {
    const raw = (item ?? {}) as Record<string, unknown>
    if (typeof raw.word !== 'string') continue
    const answer = normalizeWord(raw.word, locale)
    const clues = CLUE_FIELDS.flatMap(({ field, style, indirect }): ClueOption[] => {
      const checked = answer ? checkClue(raw[field], style, answer, locale) : null
      if (!checked || 'rejection' in checked) return []
      return [{ style, text: checked.text, difficulty: indirect ? (Math.max(2, difficulty) as Difficulty) : 1 }]
    })
    const first = (style: ClueStyle, fallback: unknown) => clues.find((clue) => clue.style === style)?.text ?? String(fallback ?? '')
    candidates.push({
      word: raw.word,
      clue: first('full', raw.directClue),
      shortClue: first('short', raw.directShort),
      kind: raw.kind === 'proper' ? 'proper' : 'common',
      // The bucket's difficulty: the prompt aimed at it, and the judge strikes out words far from it.
      difficulty,
    })
    if (answer && !options.has(answer)) options.set(answer, clues)
  }
  const { entries } = validateBatch(candidates, locale, topic)
  return { candidates, valid: entries.map((entry) => ({ ...entry, clues: options.get(entry.answer) ?? entry.clues })) }
}

/** Names a clue in the judge's listing: `a`, `b` … in the order of `ValidEntry.clues`. */
const CLUE_LABELS = ['a', 'b', 'c', 'd'] as const

const JUDGE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    verdicts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        // The verdicts only, no reasons: output tokens are billed.
        properties: {
          index: { type: Type.INTEGER },
          wordOk: { type: Type.BOOLEAN },
          goodClues: { type: Type.ARRAY, items: { type: Type.STRING, enum: [...CLUE_LABELS] } },
        },
        required: ['index', 'wordOk', 'goodClues'],
        propertyOrdering: ['index', 'wordOk', 'goodClues'],
      },
    },
  },
  required: ['verdicts'],
}

/** What the judge passed: words it accepts, each with only its good clues, and at least one per format. */
export const applyVerdicts = (entries: readonly ValidEntry[], text: string): ValidEntry[] => {
  const verdicts = (JSON.parse(text) as { verdicts?: unknown } | null)?.verdicts
  if (!Array.isArray(verdicts)) throw new Error('The judge answered without verdicts')
  const good = new Map<number, string[]>()
  for (const verdict of verdicts as { index?: unknown; wordOk?: unknown; goodClues?: unknown }[]) {
    if (typeof verdict?.index !== 'number' || verdict.wordOk !== true || !Array.isArray(verdict.goodClues)) continue
    good.set(verdict.index, verdict.goodClues.map(String))
  }
  return entries.flatMap((entry, index): ValidEntry[] => {
    const labels = good.get(index) ?? []
    const clues = entry.clues.filter((_, at) => labels.includes(CLUE_LABELS[at]!))
    const full = clues.find(({ style }) => style === 'full')
    const short = clues.find(({ style }) => style === 'short')
    return full && short ? [{ ...entry, clue: full.text, shortClue: short.text, clues }] : []
  })
}

/**
 * A second opinion from a different model, acting as the puzzle editor, on the word and on every
 * clue separately. A blind "solve it" check would be the wrong test — crossword clues are
 * legitimately open ("pet, 3 letters") — so the judge asks whether the length and this clue lead to
 * this word. Throws when no verdict comes back: nothing unchecked reaches the pool, and the refill
 * job tries again later (no player is waiting on it).
 */
export const judgeEntries = async (
  entries: ValidEntry[],
  locale: Locale,
  difficulty: Difficulty,
  generatorModel: string,
  meter: RequestMeter,
  deadline?: number
): Promise<{ entries: ValidEntry[]; usage: TokenUsage }> => {
  if (!entries.length) return { entries, usage: NO_USAGE }
  const { name, styleGuide, difficultyGuide } = LOCALE_CONTENT[locale]
  const listing = entries
    .map((entry, index) =>
      [
        `${index}. ${entry.word} (${entry.length} letters${entry.kind === 'proper' ? ', proper noun' : ''})`,
        ...entry.clues.map(({ style, text }, at) => `  ${CLUE_LABELS[at]}) ${style === 'short' ? '[short] ' : ''}${text}`),
      ].join('\n')
    )
    .join('\n')

  const judged = await generateJson({
    avoidModel: generatorModel,
    deadline,
    meter,
    systemInstruction: [
      `You are the strict chief editor and proofreader of a ${name} crossword magazine, and a native ${name} speaker.`,
      'You get numbered answer words, each with its clues a) to d). Judge every word, then every clue on its own.',
      'wordOk is true only when ALL of these hold:',
      `- the word really exists in ${name}, is correctly spelled and well known (or is a well-known proper noun when marked so);`,
      `- it is standard, current ${name}: not slang, jargon, dialect, archaic, or a foreign word where ${name} has its own;`,
      '- it is in the dictionary form the style guide requires;',
      `- it suits this level: ${difficultyGuide[difficulty]} ${VOCABULARY_FLOOR[difficulty]}`,
      'goodClues lists the letters of the clues for which ALL of these hold:',
      '- it is factually right;',
      '- it gives the main meaning of the word, the one everyone knows, not a special case of it (a step as "a move on the wrestling mat");',
      '- it agrees with the answer in part of speech, number and form, so it could stand in for it;',
      '- together with the length it leads to this word, not equally well to another common word;',
      '- it contains neither the answer nor a word of its root;',
      `- it is idiomatic ${name} with flawless spelling, grammar and punctuation, not a translation;`,
      '- it says something: not empty, not clumsy, not a fragment of a longer clue.',
      '[short] clues are printed in a small cell, so they may be terse, but must still be right and lead to the word.',
      'When you are in doubt, leave the clue out: a missing clue costs nothing, a bad one spoils a puzzle.',
      'Style guide:',
      styleGuide,
    ].join('\n'),
    contents: listing,
    schema: JUDGE_SCHEMA,
    temperature: 0,
    maxOutputTokens: 8192,
  })
  return { entries: applyVerdicts(entries, judged.text), usage: judged.usage }
}

export type GenerationResult = {
  entries: ValidEntry[]
  model: string
  verified: boolean
  /** Gemini requests sent, the judge's and failed ones included (`params.meter`). */
  calls: number
  /** Tokens billed for those calls. */
  usage: TokenUsage
  returned: number
  valid: number
  /** Proposed words that failed validation or the judge — named in the next attempt's avoid list. */
  rejectedWords: string[]
}

/** One generation and its judging. Throws when either got no answer (`AllModelsFailedError`: the chain is exhausted). */
export const generateEntries = async (params: GenerateParams): Promise<GenerationResult> => {
  const { text, model, usage } = await generateJson({
    systemInstruction: buildSystemInstruction(params.locale, params.seeding.examples),
    contents: buildPrompt(params),
    schema: ENTRIES_SCHEMA,
    // Four clues a word, in scripts that cost several tokens a letter, and the thinking counts too.
    maxOutputTokens: 24_576,
    // Armenian is the language the cheapest model writes least well.
    strongestFirst: params.locale === 'hy',
    deadline: params.deadline,
    meter: params.meter,
  })

  const { candidates, valid } = readEntries(text, params.locale, params.topic, params.difficulty)
  const judged = config.gemini.verifyEntries
    ? await judgeEntries(valid, params.locale, params.difficulty, model, params.meter, params.deadline)
    : { entries: valid, usage: NO_USAGE }

  const kept = new Set(judged.entries.map(({ answer }) => answer))
  const lower = (word: string) => word.trim().toLocaleLowerCase(params.locale)
  return {
    entries: judged.entries,
    model,
    verified: config.gemini.verifyEntries,
    calls: params.meter.requests,
    usage: addUsage(usage, judged.usage),
    returned: candidates.length,
    valid: valid.length,
    rejectedWords: candidates
      .filter(({ word }) => !kept.has(normalizeWord(word, params.locale) ?? lower(word)))
      .map(({ word }) => lower(word)),
  }
}
