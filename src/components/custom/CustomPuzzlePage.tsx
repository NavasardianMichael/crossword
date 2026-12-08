'use client'

import { useEffect, useState } from 'react'
import { Flag, PenLine, Play, Share2 } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { customStartAPI } from '@api/custom/main'
import { usePlayStoreBase } from '@store/puzzle/play/store'
import type { CustomPuzzleView } from '@constants/custom'
import type { Direction } from '@constants/puzzle'
import { ROUTES } from '@constants/routes'
import { languageName, textDirection } from '@helpers/custom/languages'
import { customPuzzleUrl, wordBankOf } from '@helpers/custom/published'
import { loadProgress, type Progress } from '@helpers/offline/db'
import { reportError } from '@helpers/reportError'
import { ShareDialog } from '@components/puzzle/ShareDialog'
import { ButtonLink } from '@components/ui/bare/AppLink'
import { Button } from '@components/ui/Button'
import { CustomBoard } from './CustomBoard'
import { CustomGridPreview } from './CustomGridPreview'
import { CustomReportDialog } from './CustomReportDialog'

/**
 * `/[lang]/c/<id>`: a published custom puzzle. First its page — title, instructions, the empty
 * grid, the clues (a classic's lists; a scanword's are in its grid), the word bank if the creator
 * turned it on — server-rendered, then **Play** opens the board (`CustomBoard`) at the same URL.
 *
 * Anyone may report the page (`CustomReportDialog`). Progress is the device's, per version: when the creator has republished since, it starts over
 * and says so. A first start of a version counts as a play on the creator's results.
 */
const DIRECTIONS: Direction[] = ['across', 'down']

type Saved = { progress: Progress | undefined; updated: boolean }

export const CustomPuzzlePage = ({ puzzle }: { puzzle: CustomPuzzleView }) => {
  const t = useTranslations('Custom.play')
  const tPlay = useTranslations('Play')
  const tAll = useTranslations()
  const uiLocale = useLocale()
  const [saved, setSaved] = useState<Saved | null>(null)
  const [playing, setPlaying] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [reportOpen, setReportOpen] = useState(false)

  // Read after mount: the server render cannot know what this device has played.
  useEffect(() => {
    let cancelled = false
    void loadProgress(`c:${puzzle.id}`).then((progress) => {
      if (cancelled) return
      const updated = progress !== undefined && progress.version !== puzzle.version
      setSaved({ progress: updated ? undefined : progress, updated })
    })
    return () => {
      cancelled = true
    }
  }, [puzzle.id, puzzle.version])

  const start = () => {
    const progress = saved?.progress
    if (!progress) customStartAPI({ id: puzzle.id }).catch((error: unknown) => reportError(error, 'custom:start', { silent: true }))
    usePlayStoreBase.getState().start({ kind: 'custom', puzzle }, progress)
    setPlaying(true)
    window.scrollTo({ top: 0 })
  }

  if (playing) return <CustomBoard puzzle={puzzle} updated={saved?.updated ?? false} onBack={() => setPlaying(false)} />

  const title = puzzle.title || tAll(`Formats.${puzzle.format}.name`)
  const dir = textDirection(puzzle.lang)
  const progress = saved?.progress
  const startLabel = progress?.status === 'solved' ? t('reopen') : progress?.entries.some(Boolean) ? t('continue') : t('start')
  const link = { url: customPuzzleUrl(puzzle.id, puzzle.lang), text: puzzle.title ? t('shareTextTitled', { title: puzzle.title }) : t('shareText') }
  const sortedWords = puzzle.words
    .filter((word) => word.number !== undefined)
    .sort((a, b) => a.number! - b.number!)

  return (
    <div className='container-page flex flex-col gap-10 pt-10 pb-16 sm:pt-14'>
      <header className='flex flex-col items-center gap-4 text-center'>
        <p className='eyebrow'>
          {t('kind', { format: puzzle.format, count: puzzle.words.length })} · {t('language', { language: languageName(puzzle.lang, uiLocale) })}
        </p>
        <h1 lang={puzzle.lang} dir='auto' className='text-h1 font-extrabold text-ink-900'>
          {title}
        </h1>
        {puzzle.instructions ? (
          <p lang={puzzle.lang} dir={dir} className='max-w-3xl text-body whitespace-pre-line text-ink-700 sm:text-h3 sm:font-normal'>
            {puzzle.instructions}
          </p>
        ) : null}
        <p className='text-body-sm text-ink-700'>{puzzle.helpAllowed ? t('helpOn') : t('helpOff')}</p>
        {saved?.updated ? (
          <p role='status' className='rounded-control border-2 border-sun-500 bg-sun-100 px-3 py-2 text-body-sm font-semibold text-ink-900'>
            {t('updated')}
          </p>
        ) : null}
        <div className='flex flex-wrap justify-center gap-3'>
          <Button variant='primary' size='lg' onClick={start} icon={<Play aria-hidden className='size-5' />}>
            {startLabel}
          </Button>
          <Button variant='outline' size='lg' onClick={() => setShareOpen(true)} icon={<Share2 aria-hidden className='size-5' />}>
            {t('share')}
          </Button>
        </div>
      </header>

      <div className={puzzle.format === 'classic' ? 'grid items-start gap-10 lg:grid-cols-[minmax(0,30rem)_1fr]' : 'flex flex-col items-center gap-10'}>
        <CustomGridPreview
          grid={puzzle}
          format={puzzle.format}
          lang={puzzle.lang}
          clueOf={(id) => puzzle.words.find((word) => word.id === id)?.clue ?? ''}
          label={t('gridLabel', { width: puzzle.width, height: puzzle.height })}
          empty
          className={puzzle.format === 'classic' ? 'max-w-md' : 'max-w-2xl'}
        />
        {puzzle.format === 'classic' ? (
          <div className='grid gap-8 sm:grid-cols-2' lang={puzzle.lang} dir={dir}>
            {DIRECTIONS.map((direction) => (
              <section key={direction} aria-labelledby={`custom-clues-${direction}`}>
                <h2 id={`custom-clues-${direction}`} className='mb-3 font-display text-h3 font-extrabold text-ink-900'>
                  {tPlay(direction)}
                </h2>
                <ol className='flex flex-col gap-2'>
                  {sortedWords
                    .filter((word) => word.dir === direction)
                    .map((word) => (
                      <li key={`${direction}-${word.number}`} className='flex gap-3'>
                        <span className='w-7 shrink-0 text-end font-display font-extrabold text-teal-700'>{word.number}</span>
                        <span className='text-ink-800'>
                          {word.clue} <span className='text-body-sm text-ink-500'>({word.length})</span>
                        </span>
                      </li>
                    ))}
                </ol>
              </section>
            ))}
          </div>
        ) : null}
      </div>

      {puzzle.wordBank ? (
        <section aria-labelledby='custom-word-bank' className='mx-auto w-full max-w-3xl rounded-panel border-2 border-ink-900 bg-white p-5'>
          <h2 id='custom-word-bank' className='mb-3 font-display text-h3 font-extrabold text-ink-900'>
            {tAll('Custom.extras.wordBank')}
          </h2>
          <ul lang={puzzle.lang} dir={dir} className='flex flex-wrap gap-2'>
            {wordBankOf(puzzle).map((answer, index) => (
              <li key={`${answer}-${index}`} className='rounded-full border-2 border-line-strong bg-cream-50 px-3 py-1 font-display font-bold tracking-wider text-ink-900'>
                {answer}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <aside className='mx-auto flex w-full max-w-3xl flex-col items-start gap-3 rounded-panel border-2 border-ink-900 bg-sun-100 p-6'>
        <h2 className='font-display text-h3 font-extrabold text-ink-900'>{t('makeOwnTitle')}</h2>
        <p className='text-ink-700'>{t('makeOwnText')}</p>
        <ButtonLink href={ROUTES.custom} variant='secondary'>
          <PenLine aria-hidden className='size-4' />
          {t('makeOwnCta')}
        </ButtonLink>
      </aside>

      <div className='flex justify-center'>
        <Button variant='ghost' size='sm' onClick={() => setReportOpen(true)} icon={<Flag aria-hidden className='size-4' />}>
          {tAll('Custom.report.open')}
        </Button>
      </div>

      <ShareDialog open={shareOpen} onClose={() => setShareOpen(false)} link={link} />
      <CustomReportDialog open={reportOpen} onClose={() => setReportOpen(false)} puzzleId={puzzle.id} />
    </div>
  )
}
