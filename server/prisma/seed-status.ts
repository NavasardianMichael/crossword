import path from 'node:path'
import { readSeedFiles } from './seedFiles.js'
import { isLocale, LOCALES } from '../src/lib/puzzle.js'

/**
 * Where the word seeding stands, per language: hand-written words, Claude-written files and words,
 * and the next file a writer should create. What a session continuing the seeding reads first
 * (`docs/WORD_SEEDING_PLAN.md`, "Continuing the seeding").
 *
 *   pnpm --filter crossword-server exec tsx prisma/seed-status.ts             # the table
 *   pnpm --filter crossword-server exec tsx prisma/seed-status.ts hy          # every word hy has, for a writer
 *   pnpm --filter crossword-server exec tsx prisma/seed-status.ts hy --sample=40   # random entries of the newest file, for review
 *
 * The word list is what a writer reads instead of the files themselves (a fraction of the tokens);
 * `check-seed.ts` still rejects any repeat.
 */
const args = process.argv.slice(2)
const locale = args.find((arg) => !arg.startsWith('--'))
const sample = Number(args.find((arg) => arg.startsWith('--sample='))?.slice('--sample='.length) ?? 0)

if (locale !== undefined) {
  if (!isLocale(locale)) {
    console.error(`Unknown locale "${locale}": expected one of ${LOCALES.join(' ')}`)
    process.exit(1)
  }
  const files = await readSeedFiles(locale)

  if (sample > 0) {
    const newest = files.filter(({ origin }) => origin === 'claude').at(-1)
    if (!newest) {
      console.error(`${locale} has no Claude-written file yet.`)
      process.exit(1)
    }
    const pool = [...newest.entries]
    const picked = Array.from({ length: Math.min(sample, pool.length) }, () =>
      pool.splice(Math.floor(Math.random() * pool.length), 1)[0]!
    )
    console.log(`${picked.length} of ${newest.entries.length} entries from ${path.relative(process.cwd(), newest.file)}:`)
    for (const entry of picked)
      console.log(
        `${entry.word} · ${entry.topics.join('/')} · d${entry.difficulty}${entry.kind === 'proper' ? ' · proper' : ''} · ${entry.clue} | ${entry.shortClue}`
      )
  } else {
    const words = [...new Set(files.flatMap(({ entries }) => entries.map(({ word }) => word)))].sort((a, b) =>
      a.localeCompare(b, locale)
    )
    console.log(`${words.length} words ${locale} already has (hand-written and every Claude file); none may appear again:`)
    console.log(words.join(', '))
  }
} else {
  const rows = await Promise.all(
    LOCALES.map(async (each) => {
      const files = await readSeedFiles(each)
      const claude = files.filter(({ origin }) => origin === 'claude')
      const last = claude.map(({ file }) => Number.parseInt(path.basename(file), 10)).filter(Number.isFinite)
      const next = String((last.length ? Math.max(...last) : 0) + 1).padStart(2, '0')
      return {
        locale: each,
        handWritten: files.find(({ origin }) => origin === 'seed')?.entries.length ?? 0,
        claudeFiles: claude.length,
        claudeWords: claude.reduce((sum, { entries }) => sum + entries.length, 0),
        next: `seed/claude/${each}/${next}.json`,
      }
    })
  )

  console.table(rows.sort((a, b) => a.claudeWords - b.claudeWords || a.locale.localeCompare(b.locale)))
  console.log(`Claude-written words in all: ${rows.reduce((sum, row) => sum + row.claudeWords, 0)}`)
}
