import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { checkCustomItems, CUSTOM_MAX_INSTRUCTIONS_LENGTH, CUSTOM_MAX_MESSAGE_LENGTH, CUSTOM_MAX_TITLE_LENGTH, isCustomListReady } from '@constants/custom'
import { LOCALES } from '@constants/puzzle'
import { CUSTOM_USE_CASES } from '@constants/routes'
import type { CustomSampleLayouts, CustomSamples } from '@content/customSamples/types'
import { CUSTOM_PRESETS } from '@helpers/custom/presets'
import { layoutCustom } from '../../server/src/lib/layout/custom.js'
import { LAYOUT_VERSION } from '../../server/src/lib/layout/index.js'

/**
 * The maker's use-case samples (`src/content/customSamples`): one per page in every language, valid
 * by the maker's own rules, and their stored grids still what the layout makes (else run
 * `pnpm exec tsx scripts/custom-samples.ts <locale>`).
 */
const DIR = path.resolve(__dirname, '../../src/content/customSamples')

const samplesOf = async (locale: string): Promise<CustomSamples> =>
  ((await import(`../../src/content/customSamples/samples/${locale}.ts`)) as { samples: CustomSamples }).samples

const layoutsOf = (locale: string): CustomSampleLayouts =>
  JSON.parse(readFileSync(path.join(DIR, 'layouts', `${locale}.json`), 'utf8')) as CustomSampleLayouts

const codePoints = (text: string) => [...text].length

describe('custom samples', () => {
  it('has samples and their grids for every language, and nothing else', () => {
    const names = (folder: string, ext: string) =>
      readdirSync(path.join(DIR, folder))
        .filter((name) => name.endsWith(ext))
        .map((name) => name.slice(0, -ext.length))
        .sort()
    expect(names('samples', '.ts')).toEqual([...LOCALES].sort())
    expect(names('layouts', '.json')).toEqual([...LOCALES].sort())
  })

  for (const locale of LOCALES) {
    describe(locale, () => {
      it('writes every page’s sample by the maker’s rules', async () => {
        const samples = await samplesOf(locale)
        expect(Object.keys(samples).sort()).toEqual([...CUSTOM_USE_CASES].sort())
        for (const useCase of CUSTOM_USE_CASES) {
          const sample = samples[useCase]
          const label = `${locale}/${useCase}`
          if (useCase === 'learners') expect(sample.lang, label).toBe(locale === 'en' ? 'es' : 'en')
          else expect(sample.lang, label).toBe(locale)
          const preset = CUSTOM_PRESETS[useCase].format
          if (preset) expect(sample.format, label).toBe(preset)
          expect(sample.items.length, label).toBeGreaterThanOrEqual(8)
          expect(sample.items.length, label).toBeLessThanOrEqual(10)
          expect(sample.title.trim(), label).not.toBe('')
          expect(codePoints(sample.title), label).toBeLessThanOrEqual(CUSTOM_MAX_TITLE_LENGTH)
          expect(codePoints(sample.instructions), label).toBeLessThanOrEqual(CUSTOM_MAX_INSTRUCTIONS_LENGTH)
          if (useCase === 'gifts') expect(sample.completionMessage?.trim(), label).toBeTruthy()
          else expect(sample.completionMessage, label).toBeUndefined()
          expect(codePoints(sample.completionMessage ?? ''), label).toBeLessThanOrEqual(CUSTOM_MAX_MESSAGE_LENGTH)
          const check = checkCustomItems(sample.items, sample.lang, sample.format)
          const issues = check.rows.flatMap((row, index) => (row.issues.length ? [`${sample.items[index]!.answer}: ${row.issues.join(', ')}`] : []))
          expect(issues, label).toEqual([])
          expect(isCustomListReady(check), label).toBe(true)
        }
      })

      it('stores the grids the layout makes', async () => {
        const samples = await samplesOf(locale)
        const layouts = layoutsOf(locale)
        expect(layouts.layoutVersion).toBe(LAYOUT_VERSION)
        for (const useCase of CUSTOM_USE_CASES) {
          const sample = samples[useCase]
          const stored = layouts.samples[useCase]
          const cells = checkCustomItems(sample.items, sample.lang, sample.format).rows.map((row) => row.cells)
          const result = layoutCustom(sample.format, cells, { seed: stored.seed })
          expect(result.ok, `${locale}/${useCase}`).toBe(true)
          if (!result.ok) continue
          const { width, height, cells: grid, words, solution } = result.layout
          expect(
            { width, height, cells: grid, solution, words: words.map(({ word, ...placement }) => ({ id: word, ...placement })) },
            `${locale}/${useCase}: run scripts/custom-samples.ts ${locale}`
          ).toEqual(stored.grid)
        }
      })
    })
  }
})
