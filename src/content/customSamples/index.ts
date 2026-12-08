import type { Locale } from '@constants/puzzle'
import type { CustomUseCase } from '@constants/routes'
import type { CustomSample, CustomSampleLayouts, CustomSamples } from './types'

/**
 * A use-case page's sample and its grid, read on the server for that page's language only (every
 * language has all four: `tests/unit/customSamples.spec.ts`). `null` if either file is missing.
 */
export const customSample = async (
  locale: Locale,
  useCase: CustomUseCase
): Promise<{ sample: CustomSample; seed: number; grid: CustomSampleLayouts['samples'][CustomUseCase]['grid'] } | null> => {
  try {
    const [{ samples }, layouts] = await Promise.all([
      import(`./samples/${locale}.ts`) as Promise<{ samples: CustomSamples }>,
      import(`./layouts/${locale}.json`).then((module: { default: CustomSampleLayouts }) => module.default),
    ])
    const built = layouts.samples[useCase]
    return { sample: samples[useCase], seed: built.seed, grid: built.grid }
  } catch {
    return null
  }
}
