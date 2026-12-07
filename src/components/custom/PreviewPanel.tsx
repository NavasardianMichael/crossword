'use client'

import { useState } from 'react'
import { Hammer, Printer, Shuffle } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useCustomEditorStore } from '@store/custom/editor/store'
import type { CustomPreview } from '@store/custom/editor/types'
import { CUSTOM_MIN_WORDS } from '@constants/puzzle'
import { cn } from '@helpers/cn'
import { type CustomProject, layoutKey } from '@helpers/custom/project'
import { Button } from '@components/ui/Button'
import { ErrorAlert } from '@components/ui/ErrorAlert'
import { CustomGridPreview } from './CustomGridPreview'
import { PrintDialog } from './PrintDialog'

/**
 * The grid, built when the creator asks ("Build the grid", then "Shuffle" for another arrangement):
 * free, from the server's layout. An edit to the words greys the last grid until it is built again;
 * a clue edit shows at once (clues do not move a grid). An up-to-date grid can be printed (paid).
 */
type Props = {
  project: CustomProject
  /** Every row is fine and the list is the right size. */
  ready: boolean
  /** Words that share no letter with the rest (checked before asking the server). */
  unconnectable: number
  /** The rows that the last layout could not place, by their current words. */
  leftOut: string[]
}

export const PreviewPanel = ({ project, ready, unconnectable, leftOut }: Props) => {
  const t = useTranslations('Custom.preview')
  const preview = useCustomEditorStore.use.preview()
  const isPending = useCustomEditorStore.use.isPending()
  const error = useCustomEditorStore.use.error()
  const build = useCustomEditorStore.use.build()
  const [printing, setPrinting] = useState(false)

  const stale = preview !== null && preview.key !== layoutKey(project)
  const grid = preview?.result.ok ? preview.result.grid : null
  const canBuild = ready && unconnectable === 0 && !isPending

  return (
    <section aria-labelledby='custom-preview-title' className='panel flex flex-col gap-4 p-5 sm:p-6'>
      <div>
        <h2 id='custom-preview-title' className='font-display text-h3 font-bold'>
          {t('title')}
        </h2>
        <p className='text-body-sm text-ink-700'>{t('hint')}</p>
      </div>

      <div className='flex flex-wrap gap-3'>
        <Button
          onClick={() => void build(false)}
          // An up-to-date grid has nothing to rebuild: Shuffle gives another one.
          disabled={!canBuild || (grid !== null && !stale)}
          loading={isPending}
          icon={isPending ? undefined : <Hammer aria-hidden className='size-5' />}
        >
          {isPending ? t('building') : grid && stale ? t('rebuild') : t('build')}
        </Button>
        {preview && (
          <Button variant='secondary' onClick={() => void build(true)} disabled={!canBuild} icon={<Shuffle aria-hidden className='size-5' />}>
            {t('shuffle')}
          </Button>
        )}
        {grid && !stale && (
          <Button variant='sun' onClick={() => setPrinting(true)} disabled={!canBuild} icon={<Printer aria-hidden className='size-5' />}>
            {t('print')}
          </Button>
        )}
      </div>

      <div aria-live='polite' className='flex flex-col gap-3'>
        {!ready && <p className='text-body-sm text-ink-700'>{project.rows.some((row) => row.answer.trim()) ? t('notReady') : t('empty', { min: CUSTOM_MIN_WORDS })}</p>}
        {ready && unconnectable > 0 && <p className='text-body-sm font-semibold text-coral-700'>{t('unconnectable', { count: unconnectable })}</p>}
        {preview && !preview.result.ok && !stale && <LayoutFailure preview={preview} format={project.format} leftOut={leftOut} />}
        {grid && stale && <p className='text-body-sm font-semibold text-sun-700'>{t('stale')}</p>}
      </div>

      {error ? <ErrorAlert error={error} onRetry={() => void build(false)} /> : null}

      {grid && (
        <figure className='flex flex-col gap-2'>
          <CustomGridPreview
            grid={grid}
            format={project.format}
            lang={project.lang}
            label={t('label')}
            clueOf={(id) => project.rows.find((row) => row.id === preview!.rowIds[id])?.clue ?? ''}
            className={cn('max-w-xl transition-opacity', stale && 'opacity-40')}
          />
          <figcaption className='text-center text-body-sm text-ink-500'>
            {t('size', { words: grid.words.length, width: grid.width, height: grid.height })}
          </figcaption>
        </figure>
      )}
      <PrintDialog open={printing} onClose={() => setPrinting(false)} project={project} />
    </section>
  )
}

const LayoutFailure = ({ preview, format, leftOut }: { preview: CustomPreview; format: CustomProject['format']; leftOut: string[] }) => {
  const t = useTranslations('Custom.preview')
  const locale = useLocale()
  if (preview.result.ok) return null
  if (preview.result.reason === 'unconnectable') return <p className='text-body-sm font-semibold text-coral-700'>{t('unconnectable', { count: preview.result.words.length })}</p>
  return (
    <div className='rounded-panel border-2 border-coral-500 bg-coral-100/50 p-4 text-body-sm'>
      <p className='font-semibold text-coral-700'>{t('noFit', { words: new Intl.ListFormat(locale, { type: 'unit', style: 'short' }).format(leftOut) })}</p>
      <p className='mt-1 text-ink-700'>{t(format === 'scanword' ? 'noFitHintScanword' : 'noFitHintClassic')}</p>
    </div>
  )
}
