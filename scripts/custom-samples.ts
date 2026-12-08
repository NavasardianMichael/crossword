/**
 * Lays out the maker's use-case samples (`src/content/customSamples/samples/<locale>.ts`) ahead of
 * time, into `layouts/<locale>.json`: the pages are static, and the layout engine lives in the API.
 * For each sample it checks the words with the maker's own rules, tries seeds 1–60 and keeps the
 * most compact grid. Run it after writing or changing a sample, or after `LAYOUT_VERSION` changes:
 *
 *   pnpm exec tsx scripts/custom-samples.ts [locale …]
 *
 * `tests/unit/customSamples.spec.ts` fails when a stored grid is no longer what the layout makes.
 */
import { readdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { checkCustomItems, isCustomListReady } from '../server/src/lib/custom.js'
import { layoutCustom } from '../server/src/lib/layout/custom.js'
import { LAYOUT_VERSION } from '../server/src/lib/layout/index.js'
import type { CustomSample, CustomSampleLayouts, CustomSamples } from '../src/content/customSamples/types'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIR = path.join(ROOT, 'src/content/customSamples')
const SEEDS = 60

type Built = CustomSampleLayouts['samples'][keyof CustomSamples]

/** The most compact grid over the seeds (the smaller side's square first, then the area), or why there is none. */
export const layoutSample = (sample: CustomSample): { ok: true; built: Built } | { ok: false; problem: string } => {
  const check = checkCustomItems(sample.items, sample.lang, sample.format)
  if (!isCustomListReady(check)) {
    const issues = check.rows.flatMap((row, index) => (row.issues.length ? [`${sample.items[index]!.answer}: ${row.issues.join(', ')}`] : []))
    return { ok: false, problem: `not ready (${check.countIssue ?? ''}) ${issues.join('; ')}` }
  }
  const cells = check.rows.map((row) => row.cells)
  let best: Built | null = null
  let score = Infinity
  let failure = ''
  for (let seed = 1; seed <= SEEDS; seed++) {
    const result = layoutCustom(sample.format, cells, { seed })
    if (!result.ok) {
      failure = `${result.reason}: ${result.words.map((index) => sample.items[index]!.answer).join(', ')}`
      continue
    }
    const { width, height, cells: gridCells, words, solution } = result.layout
    const next = Math.max(width, height) ** 2 * 1000 + width * height
    if (next < score) {
      score = next
      best = { seed, grid: { width, height, cells: gridCells, solution, words: words.map(({ word, ...placement }) => ({ id: word, ...placement })) } }
    }
  }
  return best ? { ok: true, built: best } : { ok: false, problem: failure }
}

const main = async () => {
  const requested = process.argv.slice(2)
  const locales = requested.length
    ? requested
    : readdirSync(path.join(DIR, 'samples'))
        .filter((name) => name.endsWith('.ts'))
        .map((name) => name.replace(/\.ts$/, ''))
  let failed = false
  for (const locale of locales) {
    const { samples } = (await import(pathToFileURL(path.join(DIR, 'samples', `${locale}.ts`)).href)) as { samples: CustomSamples }
    const out: Partial<CustomSampleLayouts['samples']> = {}
    for (const [useCase, sample] of Object.entries(samples) as [keyof CustomSamples, CustomSample][]) {
      const result = layoutSample(sample)
      if (!result.ok) {
        failed = true
        console.error(`${locale}/${useCase}: ${result.problem}`)
        continue
      }
      out[useCase] = result.built
      console.log(`${locale}/${useCase}: seed ${result.built.seed}, ${result.built.grid.width}×${result.built.grid.height}`)
    }
    if (Object.keys(out).length !== Object.keys(samples).length) continue
    const data: CustomSampleLayouts = { layoutVersion: LAYOUT_VERSION, samples: out as CustomSampleLayouts['samples'] }
    // eslint-disable-next-line security/detect-non-literal-fs-filename -- a locale's file in this folder
    writeFileSync(path.join(DIR, 'layouts', `${locale}.json`), `${JSON.stringify(data)}\n`)
  }
  if (failed) process.exitCode = 1
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) void main()
