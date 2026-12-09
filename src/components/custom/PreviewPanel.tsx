'use client'

import { useState } from 'react'
import { BarChart3, ExternalLink, FileDown, Globe, Hammer, Share2, Shuffle } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useAuthStore } from '@store/auth/store'
import { useCustomEditorStore } from '@store/custom/editor/store'
import type { CustomPreview } from '@store/custom/editor/types'
import { CUSTOM_MIN_WORDS } from '@constants/puzzle'
import { cn } from '@helpers/cn'
import { type CustomProject, layoutKey, publishKey } from '@helpers/custom/project'
import { customPuzzleUrl } from '@helpers/custom/published'
import { ShareDialog } from '@components/puzzle/ShareDialog'
import { Button } from '@components/ui/Button'
import { ErrorAlert } from '@components/ui/ErrorAlert'
import { CustomGridPreview } from './CustomGridPreview'
import { GalleryListing } from './GalleryListing'
import { PrintDialog } from './PrintDialog'
import { PublishDialog } from './PublishDialog'
import { ResultsDialog } from './ResultsDialog'

/**
 * The grid, built when the creator asks ("Build the grid", then "Shuffle" for another arrangement):
 * free, from the server's layout. An edit to the words greys the last grid until it is built again;
 * a clue edit shows at once (clues do not move a grid). An up-to-date grid can be printed and
 * published (both paid). Once published: the link, the results, the gallery switch, and a note when
 * the project has changed since (publishing again updates the same page).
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
  const play = useTranslations('Custom.play')
  const pdf = useTranslations('Play.pdf')
  const preview = useCustomEditorStore.use.preview()
  const isPending = useCustomEditorStore.use.isPending()
  const error = useCustomEditorStore.use.error()
  const build = useCustomEditorStore.use.build()
  const [printing, setPrinting] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [sharing, setSharing] = useState(false)
  const [showResults, setShowResults] = useState(false)
  // The share dialog has its own Public switch; the panel's reads the page again once it closes.
  const [listingKey, setListingKey] = useState(0)
  const signedIn = useAuthStore((state) => state.user !== null)
  const published = project.published ?? null
  const pageUrl = published ? customPuzzleUrl(published.id, project.lang) : null
  const behind = published !== null && published.key !== publishKey(project)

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
          <Button variant='sun' onClick={() => setPrinting(true)} disabled={!canBuild} icon={<FileDown aria-hidden className='size-5' />}>
            {pdf('open')}
          </Button>
        )}
        {grid && !stale && (
          <Button variant='primary' onClick={() => setPublishing(true)} disabled={!canBuild} icon={<Globe aria-hidden className='size-5' />}>
            {published ? t('publishAgain') : t('publish')}
          </Button>
        )}
      </div>

      {published && pageUrl ? (
        <div className='flex flex-col gap-3 rounded-panel border-2 border-teal-600 bg-teal-100/60 p-4'>
          <p className='font-display font-bold text-ink-900'>{t('published', { version: published.version })}</p>
          <a href={pageUrl} target='_blank' rel='noopener' className='break-all text-body-sm font-semibold text-teal-700 underline-offset-4 hover:underline'>
            {pageUrl}
          </a>
          {behind ? <p className='text-body-sm font-semibold text-sun-700'>{t('behind')}</p> : null}
          <div className='flex flex-wrap gap-2'>
            <Button variant='outline' size='sm' onClick={() => setSharing(true)} icon={<Share2 aria-hidden className='size-4' />}>
              {t('share')}
            </Button>
            <Button variant='outline' size='sm' onClick={() => setShowResults(true)} icon={<BarChart3 aria-hidden className='size-4' />}>
              {t('results')}
            </Button>
            <Button variant='ghost' size='sm' onClick={() => window.open(pageUrl, '_blank', 'noopener')} icon={<ExternalLink aria-hidden className='size-4' />}>
              {t('open')}
            </Button>
          </div>
          <GalleryListing key={listingKey} puzzleId={published.id} projectId={project.id} />
        </div>
      ) : null}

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
      <PublishDialog open={publishing} onClose={() => setPublishing(false)} project={project} onPublished={() => setSharing(true)} />
      {published && pageUrl ? (
        <>
          <ShareDialog
            open={sharing}
            onClose={() => {
              setSharing(false)
              setListingKey((key) => key + 1)
            }}
            link={{ url: pageUrl, text: project.title.trim() ? play('shareTextTitled', { title: project.title.trim() }) : play('shareText') }}
            extra={signedIn ? <GalleryListing puzzleId={published.id} projectId={project.id} /> : undefined}
          />
          <ResultsDialog open={showResults} onClose={() => setShowResults(false)} puzzleId={published.id} />
        </>
      ) : null}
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
