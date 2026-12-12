import { type Schema, Type } from '@google/genai'
import { type CandidateEntry, validateBatch, type ValidEntry } from './entryValidation.js'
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
 * `entryPool.ts`), and names the words of that slice the pool already has. Everything the model
 * returns is validated, then judged by a second model.
 */

export const BATCH_SIZE = 25

/** Bumped when the prompt changes, so `GenerationLog` can compare yields across versions. */
export const PROMPT_VARIANT = 'v3'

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
          clue: { type: Type.STRING },
          shortClue: { type: Type.STRING },
          kind: { type: Type.STRING, enum: ['common', 'proper'] },
        },
        required: ['word', 'clue', 'shortClue', 'kind'],
        propertyOrdering: ['word', 'clue', 'shortClue', 'kind'],
      },
    },
  },
  required: ['entries'],
}

const buildSystemInstruction = (locale: Locale, examples: readonly ContentExample[]): string => {
  const { name, culture, styleGuide } = LOCALE_CONTENT[locale]
  return [
    `You are a native ${name} crossword author writing answer words and clues for crossword and scanword puzzles.`,
    `Your solvers are ${name} speakers from ${culture}. Think and write directly in ${name}: never translate from English or any other language, never mix languages, never use a calque where ${name} has its own word.`,
    'Every entry has:',
    `- word: the answer — ONE word, lowercase, spelled exactly as ${name} writes it. No spaces, hyphens, digits or abbreviations.`,
    '- clue: a full crossword clue, at most 90 characters, that defines the word precisely enough for its length.',
    '- shortClue: the same idea in at most 3 words and 24 characters, to be printed inside a small scanword cell.',
    '- kind: "proper" for a proper noun (a place, a person, a named work), otherwise "common".',
    'Rules:',
    '- Neither clue may contain the answer, a word of the same root, or a part of it.',
    '- Every word is a real, well-known dictionary word (or, where allowed, a well-known proper noun) — never invented.',
    `- Standard, current ${name} that native speakers recognize: no slang, jargon, dialect or archaic words, and no foreign word where ${name} has its own (a loanword only when it is fully at home in everyday ${name}).`,
    '- Every word in its dictionary (headword) form, as the style guide specifies.',
    '- A compound only when it is a dictionary entry in its own right; never coin one.',
    '- Prefer words built mostly from letters common in the language: they cross other words easily.',
    '- Facts in clues are stable and verifiable. No politics, wars, tragedies, religious disputes, nothing rude or sexual.',
    '- All entries in a batch are different words: never two forms or derivatives of one word, nor two words of the same root.',
    `The style guide below, written in ${name}, is binding:`,
    styleGuide,
    'Examples of the tone and format:',
    ...examples.map((example) => JSON.stringify({ word: example.word, clue: example.clue, shortClue: example.shortClue })),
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
    `Write ${BATCH_SIZE} new entries.`,
    `Topic: ${topicNames[topic]}. Focus on: ${seeding.subtopic}.`,
    'Spread the batch across the whole subtopic, and across the parts of speech the style guide allows: no clusters of near-synonyms.',
    `Difficulty: ${difficultyGuide[difficulty]}`,
    VOCABULARY_FLOOR[difficulty],
    lengthLine(shortCells, seeding.lengthBand),
    PROPER_NOUN_TOPICS.includes(topic)
      ? 'Well-known proper nouns of this topic are welcome, but at most a third of the batch.'
      : 'No proper nouns at all.',
  ]
  if (seeding.letters.length) {
    lines.splice(3, 0, `Every word must start with one of these letters: ${seeding.letters.join(', ')} — at least 3 words for each letter.`)
  }
  if (seeding.avoid.length) {
    lines.push(`These words are already used — do not write any of them, or any word of the same root:\n${seeding.avoid.join(', ')}`)
  }
  return lines.join('\n')
}

const asCandidates = (text: string, difficulty: Difficulty): CandidateEntry[] => {
  let parsed: unknown
  try {
    parsed = JSON.parse(text)
  } catch {
    return []
  }
  const items = (parsed as { entries?: unknown })?.entries
  if (!Array.isArray(items)) return []
  return items.flatMap((item): CandidateEntry[] => {
    const raw = item as Record<string, unknown>
    if (typeof raw.word !== 'string' || typeof raw.clue !== 'string' || typeof raw.shortClue !== 'string') return []
    // The bucket's difficulty: the prompt aimed at it, and solvers' reveals recalibrate it later.
    return [{ word: raw.word, clue: raw.clue, shortClue: raw.shortClue, kind: raw.kind === 'proper' ? 'proper' : 'common', difficulty }]
  })
}

const JUDGE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    verdicts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        // One flag, not one per criterion: the criteria are only ever ANDed, and output tokens are billed.
        properties: {
          index: { type: Type.INTEGER },
          ok: { type: Type.BOOLEAN },
        },
        required: ['index', 'ok'],
        propertyOrdering: ['index', 'ok'],
      },
    },
  },
  required: ['verdicts'],
}

type Verdict = { index: number; ok: boolean }

/**
 * A second opinion from a different model, acting as the puzzle editor. A blind "solve it"
 * check would be the wrong test — crossword clues are legitimately open ("pet, 3 letters") —
 * so the judge grades each entry against the style guide instead. When the judge call itself
 * fails the batch is kept unverified: losing good words to a quota blip is worse.
 */
export const judgeEntries = async (
  entries: ValidEntry[],
  locale: Locale,
  generatorModel: string,
  meter: RequestMeter,
  deadline?: number
): Promise<{ entries: ValidEntry[]; verified: boolean; usage: TokenUsage }> => {
  if (!entries.length) return { entries, verified: true, usage: NO_USAGE }
  const { name, styleGuide } = LOCALE_CONTENT[locale]
  const listing = entries
    .map((entry, index) => `${index}. ${entry.word} — ${entry.clue} | ${entry.shortClue}${entry.kind === 'proper' ? ' (proper noun)' : ''}`)
    .join('\n')

  let usage = NO_USAGE
  try {
    const judged = await generateJson({
      avoidModel: generatorModel,
      deadline,
      meter,
      systemInstruction: [
        `You are a strict editor of ${name} crossword puzzles and a native ${name} speaker.`,
        'For every numbered entry "word — clue | short clue", answer ok: true only when ALL of these hold:',
        `- the word really exists in ${name} and is well known (or is a well-known proper noun when marked so);`,
        `- the word is standard, current ${name}: not slang, jargon, dialect, archaic, or a foreign word where ${name} has its own;`,
        '- the word is in the dictionary form the style guide requires;',
        '- both clues are factually right, point at this word, and do not give away its root;',
        `- both clues read as idiomatic native ${name}, not as a translation.`,
        'Style guide:',
        styleGuide,
      ].join('\n'),
      contents: listing,
      schema: JUDGE_SCHEMA,
      temperature: 0,
      maxOutputTokens: 4096,
    })
    usage = judged.usage
    const verdicts = (JSON.parse(judged.text) as { verdicts?: unknown }).verdicts
    if (!Array.isArray(verdicts)) return { entries, verified: false, usage }
    const passed = new Set((verdicts as Verdict[]).filter((verdict) => verdict.ok).map((verdict) => verdict.index))
    return { entries: entries.filter((_, index) => passed.has(index)), verified: true, usage }
  } catch {
    return { entries, verified: false, usage }
  }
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

/** One generation (plus the judge). Throws `AllModelsFailedError` when the chain is exhausted. */
export const generateEntries = async (params: GenerateParams): Promise<GenerationResult> => {
  const { text, model, usage } = await generateJson({
    systemInstruction: buildSystemInstruction(params.locale, params.seeding.examples),
    contents: buildPrompt(params),
    schema: ENTRIES_SCHEMA,
    maxOutputTokens: 8192,
    // Armenian is the language the cheapest model writes least well.
    strongestFirst: params.locale === 'hy',
    deadline: params.deadline,
    meter: params.meter,
  })

  const candidates = asCandidates(text, params.difficulty)
  const { entries: valid } = validateBatch(candidates, params.locale, params.topic)
  const judged = config.gemini.verifyEntries
    ? await judgeEntries(valid, params.locale, model, params.meter, params.deadline)
    : { entries: valid, verified: false, usage: NO_USAGE }

  const kept = new Set(judged.entries.map(({ answer }) => answer))
  const lower = (word: string) => word.trim().toLocaleLowerCase(params.locale)
  return {
    entries: judged.entries,
    model,
    verified: judged.verified && config.gemini.verifyEntries,
    calls: params.meter.requests,
    usage: addUsage(usage, judged.usage),
    returned: candidates.length,
    valid: valid.length,
    rejectedWords: candidates
      .filter(({ word }) => !kept.has(normalizeWord(word, params.locale) ?? lower(word)))
      .map(({ word }) => lower(word)),
  }
}
