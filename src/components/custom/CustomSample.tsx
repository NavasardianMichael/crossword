'use client'

import { Wand2 } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useCustomEditorStore } from '@store/custom/editor/store'
import type { CustomGrid } from '@constants/custom'
import type { Direction } from '@constants/puzzle'
import type { CustomUseCase } from '@constants/routes'
import type { CustomSample as Sample } from '@content/customSamples/types'
import { languageName, textDirection } from '@helpers/custom/languages'
import { presetFields } from '@helpers/custom/presets'
import { newRowId } from '@helpers/custom/project'
import { sheetOf } from '@helpers/custom/sheet'
import { Button } from '@components/ui/Button'
import { CustomGridPreview } from './CustomGridPreview'

/**
 * A use-case page's sample: its finished grid (the creator's view, answers in), the clues of a
 * classic, and "Start with these words", which opens it in the maker above as a new project, kept
 * at once (the one being edited is saved first). The button waits until the maker has started, so
 * the maker's own first start cannot replace the sample.
 */
const DIRECTIONS: Direction[] = ['across', 'down']

type Props = { useCase: CustomUseCase; sample: Sample; seed: number; grid: CustomGrid; makerId: string }

export const CustomSample = ({ useCase, sample, seed, grid, makerId }: Props) => {
  const t = useTranslations()
  const locale = useLocale()
  const ready = useCustomEditorStore((state) => state.project !== null)
  const startNew = useCustomEditorStore.use.startNew()
  const clues = sample.items.map((item) => item.clue)
  const sheet = sheetOf(grid, sample, clues)
  const dir = textDirection(sample.lang)

  const start = () => {
    startNew(sample.lang, {
      ...presetFields(useCase),
      lang: sample.lang,
      format: sample.format,
      title: sample.title,
      instructions: sample.instructions,
      completionMessage: sample.completionMessage ?? '',
      rows: sample.items.map((item) => ({ ...item, id: newRowId() })),
      seed,
    })
    document.getElementById(makerId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className='panel flex flex-col gap-6 p-5 sm:p-6'>
      <div className='flex flex-wrap items-start justify-between gap-4'>
        <div className='min-w-0'>
          <p className='eyebrow text-teal-700'>
            {t(`Formats.${sample.format}.name`)} · {languageName(sample.lang, locale)}
          </p>
          <h3 lang={sample.lang} dir={dir} className='font-display text-h2 font-extrabold text-ink-900'>
            {sample.title}
          </h3>
          <p lang={sample.lang} dir={dir} className='mt-1 text-ink-700'>
            {sample.instructions}
          </p>
        </div>
        <Button icon={<Wand2 aria-hidden className='size-5' />} onClick={start} disabled={!ready}>
          {t('Custom.useCases.sampleCta')}
        </Button>
      </div>

      <div className='grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-start'>
        <CustomGridPreview
          grid={grid}
          format={sample.format}
          lang={sample.lang}
          clueOf={(id) => clues[id] ?? ''}
          label={t('Custom.useCases.sampleGridLabel', { title: sample.title })}
          className='mx-auto w-full max-w-md'
        />
        {sample.format === 'classic' ? (
          <div className='flex flex-col gap-5' dir={dir}>
            {DIRECTIONS.map((direction) => (
              <section key={direction}>
                <h4 className='mb-2 font-display text-h3 font-extrabold text-ink-900'>{t(`Play.${direction}`)}</h4>
                <ol className='flex flex-col gap-1.5' lang={sample.lang}>
                  {sheet.words
                    .filter((word) => word.dir === direction)
                    .map((word) => (
                      <li key={`${direction}-${word.number}`} className='flex gap-3'>
                        <span className='w-6 shrink-0 text-end font-display font-extrabold text-teal-700'>{word.number}</span>
                        <span className='text-ink-800'>{word.clue}</span>
                      </li>
                    ))}
                </ol>
              </section>
            ))}
          </div>
        ) : (
          <p className='text-ink-700'>{t('Custom.useCases.sampleScanwordNote')}</p>
        )}
      </div>
    </div>
  )
}
