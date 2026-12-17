import { Prisma } from '@prisma/client'
import { generateEntries, type GenerationResult, PROMPT_VARIANT, type Seeding } from './entryGen.js'
import { clueHash, type ClueStyle, minWordLength, type ValidEntry } from './entryValidation.js'
import { config, isGeminiConfigured } from '../config.js'
import { ALPHABETS } from '../lib/alphabet.js'
import { LOCALE_CONTENT } from '../lib/content/index.js'
import type { RequestMeter } from '../lib/gemini.js'
import { createRandom, type Random } from '../lib/layout/rng.js'
import { prisma } from '../lib/prisma.js'
import type { Difficulty, Locale, Topic, TopicChoice } from '../lib/puzzle.js'

/**
 * The word pool: **every word Gemini writes is kept**, so Gemini is paid once per word
 * rather than once per puzzle, and a puzzle the pool can fill costs no API call at all.
 *
 * Repeats are ruled out by identity, not by luck: one `Entry` per (locale, answer), devices
 * exclude the entry ids they were shown, and entries are retired, never deleted.
 */

/** Letters (almost) no word of the language starts with: never asked for as starting letters. */
const NON_INITIAL: Partial<Record<Locale, readonly string[]>> = {
  en: ['x'],
  ru: ['ъ', 'ы', 'ь', 'й'],
  hy: ['և'],
  uk: ['ь'],
  bg: ['ь'],
  he: ['ך', 'ם', 'ן', 'ף', 'ץ'],
  ja: ['ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ', 'ゃ', 'ゅ', 'ょ', 'っ', 'ー'],
}

const DAY_MS = 24 * 60 * 60 * 1000
const SUBTOPIC_WINDOW_MS = 30 * DAY_MS
const STARTING_LETTERS = 4
const MAX_AVOID = 200
const EXAMPLES_PER_PROMPT = 3

// ---------------------------------------------------------------------------------------------
// Writing into the pool

export type InsertResult = { inserted: number; mergedClues: number; ids: number[] }

/**
 * Upserts entries with their clues. A word the pool already has keeps its id and gains the
 * new topic and clues; a **retired** word is never revived.
 */
export const insertEntries = async (
  locale: Locale,
  topic: Topic | readonly Topic[],
  entries: readonly ValidEntry[],
  meta: { origin: 'ai' | 'seed' | 'claude'; model: string | null; verified: boolean }
): Promise<InsertResult> => {
  const topics = typeof topic === 'string' ? [topic] : [...topic]
  const result: InsertResult = { inserted: 0, mergedClues: 0, ids: [] }

  for (const entry of entries) {
    const [row] = await prisma.$queryRaw<{ id: number; inserted: boolean }[]>`
      INSERT INTO "Entry" (locale, answer, display, length, "firstCell", topics, difficulty, kind, origin, model)
      VALUES (${locale}, ${entry.answer}, ${entry.word.trim()}, ${entry.length}, ${entry.firstCell}, ${topics}::text[],
              ${entry.difficulty}, ${entry.kind}::"EntryKind", ${meta.origin}::"EntryOrigin", ${meta.model})
      ON CONFLICT (locale, answer) DO UPDATE
        SET topics = (SELECT array_agg(DISTINCT t) FROM unnest("Entry".topics || EXCLUDED.topics) AS t)
        WHERE "Entry"."retiredAt" IS NULL
      RETURNING id, (xmax = 0) AS inserted
    `
    if (!row) continue
    result.ids.push(row.id)
    if (row.inserted) result.inserted++

    const fullKeys = new Set(entry.clues.filter(({ style }) => style === 'full').map(({ text }) => clueHash(text)))
    for (const clue of entry.clues) {
      // A short clue worded like the full one is still the word's scanword clue, not a duplicate.
      const key = clueHash(clue.text)
      const hash = clue.style === 'short' && fullKeys.has(key) ? `${key}:short` : key
      const added = await prisma.$executeRaw`
        INSERT INTO "Clue" (id, "entryId", style, text, hash, difficulty, verified, model)
        VALUES (gen_random_uuid(), ${row.id}, ${clue.style}::"ClueStyle", ${clue.text}, ${hash},
                ${clue.difficulty}, ${meta.verified}, ${meta.model})
        ON CONFLICT ("entryId", hash) DO NOTHING
      `
      if (added && !row.inserted) result.mergedClues++
    }
  }
  return result
}

// ---------------------------------------------------------------------------------------------
// Steering generation away from what the pool already has

const pickWeighted = <T>(items: readonly T[], weight: (item: T) => number, random: Random): T => {
  const total = items.reduce((sum, item) => sum + weight(item), 0)
  let roll = random() * total
  for (const item of items) {
    roll -= weight(item)
    if (roll <= 0) return item
  }
  return items[items.length - 1]!
}

/**
 * Where the next batch should look: the subtopic used least lately, starting letters where the
 * pool is thinnest, and — since the letters narrow the slice — a near-complete list of the
 * words the slice already holds, so the model is told exactly what not to repeat.
 */
export const pickSeeding = async (locale: Locale, topic: Topic, random: Random): Promise<Seeding> => {
  const content = LOCALE_CONTENT[locale]

  const usage = await prisma.generationLog.groupBy({
    by: ['subtopic'],
    where: { locale, topic, createdAt: { gte: new Date(Date.now() - SUBTOPIC_WINDOW_MS) } },
    _count: { _all: true },
  })
  const usedTimes = new Map(usage.map(({ subtopic, _count }) => [subtopic, _count._all]))
  const subtopics = content.subtopics[topic]
  const leastUsed = Math.min(...subtopics.map((subtopic) => usedTimes.get(subtopic) ?? 0))
  const fresh = subtopics.filter((subtopic) => (usedTimes.get(subtopic) ?? 0) === leastUsed)
  const subtopic = fresh[Math.floor(random() * fresh.length)]!

  const counts = await prisma.$queryRaw<{ firstCell: string; count: number }[]>`
    SELECT "firstCell", COUNT(*)::int AS count FROM "Entry"
    WHERE locale = ${locale} AND topics @> ARRAY[${topic}]::text[]
    GROUP BY "firstCell"
  `
  const perLetter = new Map(counts.map(({ firstCell, count }) => [firstCell, count]))
  const letters: string[] = []
  const blocked = NON_INITIAL[locale] ?? []
  const options = ALPHABETS[locale].filter((letter) => !blocked.includes(letter))
  while (letters.length < Math.min(STARTING_LETTERS, options.length)) {
    const left = options.filter((letter) => !letters.includes(letter))
    letters.push(pickWeighted(left, (letter) => 1 / (1 + (perLetter.get(letter) ?? 0)), random))
  }

  const existing = await prisma.entry.findMany({
    where: { locale, firstCell: { in: letters }, topics: { has: topic } },
    orderBy: { createdAt: 'desc' },
    take: MAX_AVOID,
    select: { display: true },
  })

  const shuffled = [...content.examples].sort(() => random() - 0.5)
  const examples = shuffled.slice(0, EXAMPLES_PER_PROMPT)
  return {
    subtopic,
    letters,
    avoid: [...existing.map(({ display }) => display.toLocaleLowerCase(locale)), ...examples.map(({ word }) => word)],
    examples,
  }
}

const QUOTA_TIME_ZONE = 'America/Los_Angeles'

/**
 * When today's quota began: Google resets its daily quotas at midnight Pacific
 * time, not UTC. Wall-clock based, so it is an hour off on the two DST change days.
 */
export const quotaDayStart = (now = new Date()): Date => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: QUOTA_TIME_ZONE,
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now)
  const part = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((each) => each.type === type)?.value ?? 0)
  const elapsedMs = ((part('hour') * 60 + part('minute')) * 60 + part('second')) * 1000 + now.getMilliseconds()
  return new Date(now.getTime() - elapsedMs)
}

/**
 * Gemini requests per quota day (from midnight Pacific, as Google counts): generation, judge, and
 * every failed or fallen-through request. The key is paid (development and production), so this is the spending limit.
 */
export const DAILY_CALL_BUDGET = 100

/**
 * Live words a language may hold. At the cap Gemini is never called for it again; players who
 * run out of unseen words get their oldest-seen ones back (`READMIT_STEPS`). Words are never
 * deleted, so the cap stops growth, nothing more.
 */
export const POOL_MAX_WORDS = 7000

/** Live (not retired) words of a language: what the cap counts. */
export const liveWords = (locale: string): Promise<number> => prisma.entry.count({ where: { locale, retiredAt: null } })

/** The calls free play may spend in a quota day (`config.gemini.freeShare`); paid puzzles may spend the whole budget. */
export const freeCallBudget = (): number => Math.floor(DAILY_CALL_BUDGET * config.gemini.freeShare)

/** Gemini calls spent in today's quota day — the budget, and so the bill, is checked against them. */
export const callsToday = async (): Promise<number> => {
  const { _sum } = await prisma.generationLog.aggregate({ where: { createdAt: { gte: quotaDayStart() } }, _sum: { calls: true } })
  return _sum.calls ?? 0
}

export type PoolGeneration = { inserted: number; calls: number }

/** `GenerationLog.model` of a generation no model answered. */
const FAILED_MODEL = 'none'
const EMPTY_YIELD = { returned: 0, valid: 0, verified: 0, inserted: 0, mergedClues: 0 } as const

/** Concurrent requests for one bucket share one generation instead of each spending quota. */
const inFlight = new Map<string, Promise<PoolGeneration>>()

/**
 * Generates one batch into the pool: how many new words it stored, and the Gemini calls it
 * spent. Two attempts by default: an all-repeat batch is usually a fluke, and the retry names the
 * words that were rejected. The budget is checked before each attempt, for every call it may
 * spend, against `budget`: the whole daily budget for a paid puzzle, `freeCallBudget()` for free
 * play and the refill job. A player's request passes one attempt and a deadline; the refill job
 * does the rest.
 */
export const generateIntoPool = (
  locale: Locale,
  topic: Topic,
  difficulty: Difficulty,
  {
    attempts = 2,
    deadline,
    budget = DAILY_CALL_BUDGET,
    lengthBand,
  }: { attempts?: number; deadline?: number; budget?: number; lengthBand?: LengthBand | null } = {}
): Promise<PoolGeneration> => {
  const key = `${locale}:${topic}:${difficulty}`
  const existing = inFlight.get(key)
  if (existing) return existing

  const task = (async (): Promise<PoolGeneration> => {
    let calls = 0
    if (!isGeminiConfigured()) return { inserted: 0, calls }
    const callsPerAttempt = config.gemini.verifyEntries ? 2 : 1
    const random = createRandom(Date.now() >>> 0)
    const rejected: string[] = []

    for (let attempt = 0; attempt < attempts; attempt++) {
      if ((await callsToday()) + callsPerAttempt > budget) break
      const seeding = await pickSeeding(locale, topic, random)
      seeding.avoid.push(...rejected)
      if (lengthBand) seeding.lengthBand = lengthBand
      const started = Date.now()
      const meter: RequestMeter = { requests: 0 }
      const slice = { locale, topic, subtopic: seeding.subtopic, difficulty, letters: seeding.letters, promptVariant: PROMPT_VARIANT }

      let result: GenerationResult
      try {
        result = await generateEntries({ locale, topic, difficulty, seeding, deadline, meter })
      } catch (error) {
        // Every model failed (or one refused the request): the requests still count against the budget.
        if (meter.requests) {
          await prisma.generationLog.create({
            data: { ...slice, model: FAILED_MODEL, calls: meter.requests, ...EMPTY_YIELD, ms: Date.now() - started },
          })
        }
        throw error
      }
      const stored = await insertEntries(locale, topic, result.entries, {
        origin: 'ai',
        model: result.model,
        verified: result.verified,
      })

      await prisma.generationLog.create({
        data: {
          ...slice,
          model: result.model,
          calls: result.calls,
          promptTokens: result.usage.prompt,
          cachedTokens: result.usage.cached,
          outputTokens: result.usage.output,
          thoughtTokens: result.usage.thoughts,
          returned: result.returned,
          valid: result.valid,
          verified: result.entries.length,
          inserted: stored.inserted,
          mergedClues: stored.mergedClues,
          ms: Date.now() - started,
        },
      })
      calls += result.calls
      if (stored.inserted) return { inserted: stored.inserted, calls }
      rejected.push(...result.rejectedWords)
    }
    return { inserted: 0, calls }
  })().finally(() => inFlight.delete(key))

  inFlight.set(key, task)
  return task
}

// ---------------------------------------------------------------------------------------------
// Reading from the pool

export type Candidate = { id: number; answer: string; topics: string[] }

/** Length bands the draw mixes, in cells: short words knit a grid, long ones carry it. */
export const LENGTH_BANDS = ['short', 'mid', 'long'] as const
export type LengthBand = (typeof LENGTH_BANDS)[number]

export const lengthBandOf = (length: number): LengthBand => (length <= 5 ? 'short' : length <= 8 ? 'mid' : 'long')

/** How many candidates of each band a draw of `count` asks for. */
export const bandTargets = (count: number): Record<LengthBand, number> => {
  const short = Math.ceil(count * 0.45)
  const mid = Math.ceil(count * 0.4)
  return { short, mid, long: Math.max(count - short - mid, 1) }
}

/**
 * When a player has run out of unseen words: how much of their seen-list still counts. The rest,
 * the oldest part, comes back; never the words of their last ~20 puzzles. `device` is how many of
 * the newest `exclude` ids stay excluded, `plays` how many of the account's newest puzzles.
 */
export type Readmit = { device: number; plays: number }

export const READMIT_STEPS: readonly Readmit[] = [
  { device: 2000, plays: 80 },
  { device: 1000, plays: 40 },
  { device: 500, plays: 20 },
]

/** The difficulties a puzzle draws from: its own level and the one below, for an easier glue. */
const difficultyRange = (difficulty: Difficulty): [number, number] =>
  difficulty === 1 ? [1, 1] : [difficulty - 1, difficulty]

type DrawParams = {
  locale: Locale
  topic: TopicChoice | 'general'
  difficulty: Difficulty
  style: ClueStyle
  exclude: readonly number[]
  /** A signed-in player: the words of every puzzle the account was shown in this language are left out too. */
  player?: string
  count: number
  maxLength: number
  /** `custom` (default): every word but the daily reserve. `daily`: the reserve only. */
  pool?: 'custom' | 'daily'
  /** The player ran out: only the newest part of their seen-list is left out (unseen words still come first). */
  readmit?: Readmit
}

/**
 * Unseen candidates, least served first, with a length mix the layouts need: short words knit
 * a grid together, long ones carry it.
 */
export const drawCandidates = async ({
  locale,
  topic,
  difficulty,
  style,
  exclude,
  player,
  count,
  maxLength,
  pool = 'custom',
  readmit,
}: DrawParams): Promise<Candidate[]> => {
  if (count <= 0) return []
  const [minDifficulty, maxDifficulty] = difficultyRange(difficulty)
  const topicFilter = topic === 'any' ? Prisma.empty : Prisma.sql`AND e.topics @> ARRAY[${topic}]::text[]`
  const poolFilter = pool === 'daily' ? Prisma.sql`AND e."dailyReserve"` : Prisma.sql`AND NOT e."dailyReserve"`
  const accountWords = (newest?: number) =>
    player
      ? Prisma.sql`UNION
         SELECT unnest(p."entryIds") FROM (
           SELECT pp."puzzleId" FROM "PuzzlePlay" pp WHERE pp."userId" = ${player} AND pp.locale = ${locale}
           ORDER BY pp."createdAt" DESC ${newest === undefined ? Prisma.empty : Prisma.sql`LIMIT ${newest}`}
         ) r JOIN "Puzzle" p ON p.id = r."puzzleId"`
      : Prisma.empty
  // Readmitting: only the newest part of the seen-list is left out, and the whole of it still
  // sorts unseen words first.
  const excluded = readmit ? exclude.slice(-readmit.device) : exclude
  const { short, mid, long } = bandTargets(count)

  const rows = await prisma.$queryRaw<Candidate[]>`
    WITH ex AS (SELECT unnest(${[...excluded]}::int[]) AS id ${accountWords(readmit?.plays)}),
    seen AS (SELECT unnest(${readmit ? [...exclude] : []}::int[]) AS id ${readmit ? accountWords() : Prisma.empty}),
    c AS (
      SELECT e.id, e.answer, e.topics, e.length,
             ROW_NUMBER() OVER (
               PARTITION BY CASE WHEN e.length <= 5 THEN 0 WHEN e.length <= 8 THEN 1 ELSE 2 END
               ORDER BY EXISTS (SELECT 1 FROM seen WHERE seen.id = e.id), e."servedCount", random()
             ) AS rn
      FROM "Entry" e
      WHERE e.locale = ${locale} AND e."retiredAt" IS NULL
        AND e.difficulty BETWEEN ${minDifficulty} AND ${maxDifficulty}
        AND e.length BETWEEN ${minWordLength(locale)} AND ${maxLength}
        ${topicFilter}
        ${poolFilter}
        AND NOT EXISTS (SELECT 1 FROM ex WHERE ex.id = e.id)
        AND EXISTS (
          SELECT 1 FROM "Clue" k WHERE k."entryId" = e.id AND k.style = ${style}::"ClueStyle" AND k."retiredAt" IS NULL
        )
    )
    SELECT id, answer, topics FROM c
    WHERE rn <= CASE WHEN length <= 5 THEN ${short} WHEN length <= 8 THEN ${mid} ELSE ${long} END
  `
  // Sorted, so a layout's seed alone decides it — SQL's random() order does not leak in.
  return rows.sort((a, b) => a.id - b.id)
}

export type PickedClue = { id: string; entryId: number; text: string }

/**
 * Every live clue of the style for these words, best first: judged, closest in difficulty (an easy
 * puzzle defines a word directly, a hard one comes at it sideways), least served. The builder takes
 * the first that gives no other placed word away.
 */
export const clueOptions = async (
  entryIds: readonly number[],
  style: ClueStyle,
  difficulty: Difficulty
): Promise<Map<number, PickedClue[]>> => {
  const rows = await prisma.$queryRaw<PickedClue[]>`
    SELECT id, "entryId", text FROM "Clue"
    WHERE "entryId" = ANY(${[...entryIds]}::int[]) AND style = ${style}::"ClueStyle" AND "retiredAt" IS NULL
    ORDER BY "entryId", verified DESC, abs(difficulty - ${difficulty}) ASC, "servedCount" ASC, random()
  `
  const byEntry = new Map<number, PickedClue[]>()
  for (const row of rows) {
    const list = byEntry.get(row.entryId)
    if (list) list.push(row)
    else byEntry.set(row.entryId, [row])
  }
  return byEntry
}

/**
 * A request for a bucket, and the gap its player's *next* puzzle would hit (0: none). The largest
 * gap wins, not the sum: a new word is unseen by every player. A paid gap (or the daily's) is
 * refilled first, from the whole budget.
 */
export const recordShortfall = async (
  locale: Locale,
  topic: TopicChoice | 'general',
  difficulty: Difficulty,
  shortfall: number,
  { paid = false, lengthBand = null }: { paid?: boolean; lengthBand?: LengthBand | null } = {}
): Promise<void> => {
  const gap = Math.max(0, Math.ceil(shortfall))
  await prisma.$executeRaw`
    INSERT INTO "PoolDemand" (locale, topic, difficulty, requests, shortfall, paid, "lengthBand", "lastRequestedAt")
    VALUES (${locale}, ${topic}, ${difficulty}, 1, ${gap}, ${gap > 0 && paid}, ${gap > 0 ? lengthBand : null}, now())
    ON CONFLICT (locale, topic, difficulty) DO UPDATE SET
      requests = "PoolDemand".requests + 1,
      shortfall = GREATEST("PoolDemand".shortfall, EXCLUDED.shortfall),
      paid = CASE WHEN EXCLUDED.shortfall > 0 THEN "PoolDemand".paid OR EXCLUDED.paid ELSE "PoolDemand".paid END,
      "lengthBand" = CASE WHEN EXCLUDED.shortfall > 0 THEN COALESCE(EXCLUDED."lengthBand", "PoolDemand"."lengthBand") ELSE "PoolDemand"."lengthBand" END,
      "lastRequestedAt" = now()
  `
}

/** Batches in a row that must have brought almost nothing before a bucket pauses. */
const SATURATION_WINDOW = 3
const SATURATION_YIELD = 0.2

/**
 * More calls for this bucket would be money wasted: of the words the judge passed in its last
 * batches under a fifth were new, the rest being words the pool already had, or the batches brought
 * less than one new word each. Words the judge rejected do not count as repeats.
 */
export const isSaturated = async (locale: Locale, topic: Topic, difficulty: Difficulty): Promise<boolean> => {
  const recent = await prisma.generationLog.findMany({
    where: { locale, topic, difficulty, model: { not: FAILED_MODEL } },
    orderBy: { createdAt: 'desc' },
    take: SATURATION_WINDOW,
    select: { verified: true, inserted: true },
  })
  if (recent.length < SATURATION_WINDOW) return false
  const passed = recent.reduce((sum, row) => sum + row.verified, 0)
  const inserted = recent.reduce((sum, row) => sum + row.inserted, 0)
  return inserted < recent.length || inserted < passed * SATURATION_YIELD
}

export type Sample = { word: string; clue: string; length: number }

/**
 * A few hand-written words of a topic with their list clues, for the topic landing page. Seed
 * words only, because those are curated; that a handful of easy ones is public is harmless.
 */
export const topicSamples = async (locale: Locale, topic: Topic, count = 8): Promise<Sample[]> =>
  prisma.$queryRaw<Sample[]>`
    SELECT e.display AS word, e.length, k.text AS clue FROM "Entry" e
    JOIN LATERAL (
      SELECT text FROM "Clue" c WHERE c."entryId" = e.id AND c.style = 'full' AND c."retiredAt" IS NULL LIMIT 1
    ) k ON true
    WHERE e.locale = ${locale} AND e.topics @> ARRAY[${topic}]::text[] AND e.origin = 'seed' AND e."retiredAt" IS NULL
      AND e.difficulty = 1
    ORDER BY e.id
    LIMIT ${count}
  `

const POOL_SIZES_TTL_MS = 60_000
let poolSizesCache: { at: number; value: Promise<Record<string, number>> } | null = null

/**
 * Live words per locale, for `/health`. Cached for a minute: the count scans the whole table,
 * and the deploy and every sign-in page ask for it.
 */
export const poolSizes = (): Promise<Record<string, number>> => {
  if (poolSizesCache && Date.now() - poolSizesCache.at < POOL_SIZES_TTL_MS) return poolSizesCache.value
  const value = prisma.entry
    .groupBy({ by: ['locale'], where: { retiredAt: null }, _count: { _all: true } })
    .then((rows) => Object.fromEntries(rows.map(({ locale, _count }) => [locale, _count._all])))
  poolSizesCache = { at: Date.now(), value }
  // A failed count is not remembered: the next call asks the database again.
  value.catch(() => {
    poolSizesCache = null
  })
  return value
}

// ---------------------------------------------------------------------------------------------
// Player feedback

/** Reports after which an AI (or Claude) clue is retired, and such a word reported as not a word. */
const RETIRE_AFTER_REPORTS = 3

/**
 * "This clue is wrong" / "this is not a word". Idempotent per reporter. Hand-written seed material
 * is hand-checked: a report on it is a reason to look, not to retire.
 */
export const reportEntry = async (
  entryId: number,
  clueId: string,
  puzzleId: string,
  reporterKey: string,
  reason: string,
  note?: string
): Promise<void> => {
  const created = await prisma.entryReport.createMany({
    data: [{ entryId, clueId, puzzleId, reporterKey, reason, note }],
    skipDuplicates: true,
  })
  if (!created.count) return

  const entry = await prisma.entry.update({
    where: { id: entryId },
    data: { reportCount: { increment: 1 } },
    select: { origin: true },
  })
  const clue = await prisma.clue.update({
    where: { id: clueId },
    data: { reportCount: { increment: 1 } },
    select: { reportCount: true },
  })
  // Hand-written seed words were checked by a person; agent-written ones were not.
  if (entry.origin === 'seed') return

  if (clue.reportCount >= RETIRE_AFTER_REPORTS) {
    await prisma.clue.update({ where: { id: clueId }, data: { retiredAt: new Date() } })
  }

  const wordReports = await prisma.entryReport.count({
    where: { entryId, reason: { in: ['notAWord', 'offensive'] } },
  })
  // A word without a live list clue still serves scanwords; only one with no clue left retires.
  const liveClues = await prisma.clue.count({ where: { entryId, retiredAt: null } })
  if (wordReports >= RETIRE_AFTER_REPORTS || !liveClues) {
    await prisma.entry.update({ where: { id: entryId }, data: { retiredAt: new Date() } })
  }
}

/** A finished (or abandoned) game: play and solve counts, and which words needed revealing. */
export const recordResult = async (puzzleId: string, solved: boolean, revealedEntryIds: readonly number[]) => {
  await prisma.puzzle.update({
    where: { id: puzzleId },
    data: { playCount: { increment: 1 }, ...(solved ? { solveCount: { increment: 1 } } : {}) },
  })
  if (revealedEntryIds.length) {
    await prisma.entry.updateMany({
      where: { id: { in: [...revealedEntryIds] } },
      data: { revealCount: { increment: 1 } },
    })
  }
}

