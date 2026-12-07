'use client'

import { type FormEvent, useEffect, useState } from 'react'
import { ArrowLeft, PenLine, Share2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { customSolveAPI } from '@api/custom/main'
import { usePlayStore, usePlayStoreBase } from '@store/puzzle/play/store'
import { toast } from '@store/toast/store'
import { useLeaveGuard } from '@hooks/useLeaveGuard'
import { CUSTOM_MAX_SOLVER_NAME_LENGTH, type CustomPuzzleView } from '@constants/custom'
import { ROUTES } from '@constants/routes'
import { textDirection } from '@helpers/custom/languages'
import { customPuzzleUrl } from '@helpers/custom/published'
import { classifyError } from '@helpers/error'
import { reportError } from '@helpers/reportError'
import { BoardFrame } from '@components/puzzle/BoardFrame'
import { ShareDialog } from '@components/puzzle/ShareDialog'
import { SolvedDialog } from '@components/puzzle/SolvedDialog'
import { ButtonLink } from '@components/ui/bare/AppLink'
import { Button } from '@components/ui/Button'
import { IconButton } from '@components/ui/IconButton'
import { CustomPuzzleHeading } from './CustomPuzzleHeading'

/**
 * A published custom puzzle's board, started by `CustomPuzzlePage` (which put it in the play
 * store). The layouts are `BoardFrame`'s; help is free or off as its creator chose; there is no new
 * puzzle, and solving shows the creator's message, offers the solver's name for the creator's
 * results, and points to the maker. `updated`: an older version's progress was dropped.
 */
type Props = { puzzle: CustomPuzzleView; updated: boolean; onBack: () => void }

export const CustomBoard = ({ puzzle, updated, onBack }: Props) => {
  const t = useTranslations('Custom.play')
  const play = useTranslations('Play')
  const announcement = usePlayStore.use.announcement()
  const unfinished = usePlayStore((state) => state.status === 'playing' && state.entries.some(Boolean))
  const [shareOpen, setShareOpen] = useState(false)
  const [dismissedSolve, setDismissedSolve] = useState<number | null>(null)

  // The clock stops while nobody is looking; progress is written before the page can be killed.
  useEffect(() => {
    const onVisibility = () => {
      const state = usePlayStoreBase.getState()
      if (document.visibilityState === 'hidden') state.flush()
      else state.resume()
    }
    const onPageHide = () => usePlayStoreBase.getState().flush()
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pagehide', onPageHide)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pagehide', onPageHide)
      usePlayStoreBase.getState().flush()
    }
  }, [])

  useLeaveGuard(unfinished)

  const solvedOpen = announcement?.key === 'solved' && announcement.id !== dismissedSolve
  const closeSolved = () => setDismissedSolve(announcement?.id ?? null)
  const announcementText = announcement ? play(`announce.${announcement.key}`, announcement.values as Record<string, number>) : ''
  const link = { url: customPuzzleUrl(puzzle.id, puzzle.lang), text: puzzle.title ? t('shareTextTitled', { title: puzzle.title }) : t('shareText') }
  const back = () => {
    usePlayStoreBase.getState().flush()
    onBack()
  }

  const dialogs = (
    <>
      <div aria-live='polite' aria-atomic className='sr-only'>
        {announcementText}
      </div>
      <SolvedDialog
        open={solvedOpen}
        onClose={closeSolved}
        timeOnly={!puzzle.helpAllowed}
        action={
          <ButtonLink href={ROUTES.custom} variant='primary' size='sm'>
            <PenLine aria-hidden className='size-4' />
            {t('makeOwnCta')}
          </ButtonLink>
        }
      >
        {puzzle.completionMessage ? (
          <figure className='rounded-control border-2 border-teal-600 bg-teal-100/60 p-4'>
            <figcaption className='text-caption font-bold text-teal-700'>{t('messageTitle')}</figcaption>
            <blockquote lang={puzzle.lang} dir={textDirection(puzzle.lang)} className='mt-1 font-display text-h3 font-bold whitespace-pre-line text-ink-900'>
              {puzzle.completionMessage}
            </blockquote>
          </figure>
        ) : null}
        <SolverName puzzle={puzzle} />
      </SolvedDialog>
      <ShareDialog open={shareOpen} onClose={() => setShareOpen(false)} link={link} />
    </>
  )

  return (
    <BoardFrame
      heading={(compact) => <CustomPuzzleHeading puzzle={puzzle} compact={compact} />}
      back={<IconButton label={t('back')} icon={<ArrowLeft aria-hidden className='size-5 rtl:-scale-x-100' />} onClick={back} />}
      actions={
        <Button
          variant='outline'
          size='sm'
          className='ms-auto shrink-0 px-3 sm:px-4'
          onClick={() => setShareOpen(true)}
          aria-label={play('share')}
          icon={<Share2 aria-hidden className='size-5' />}
        >
          <span className='hidden sm:inline'>{play('shareShort')}</span>
        </Button>
      }
      compact={{ onShare: () => setShareOpen(true) }}
      notice={
        updated ? (
          <p role='status' className='rounded-control border-2 border-sun-500 bg-sun-100 px-3 py-2 text-body-sm font-semibold text-ink-900'>
            {t('updated')}
          </p>
        ) : null
      }
      dialogs={dialogs}
    />
  )
}

/** The solver's name for the creator's results: optional, sent with the time already recorded. */
const SolverName = ({ puzzle }: { puzzle: CustomPuzzleView }) => {
  const t = useTranslations('Custom.play')
  const errors = useTranslations('Errors')
  const elapsedMs = usePlayStore.use.elapsedMs()
  const reveals = usePlayStore.use.reveals()
  const [name, setName] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const value = name.trim()
    if (!value) return
    setState('sending')
    try {
      await customSolveAPI({ id: puzzle.id, version: puzzle.version, seconds: Math.round(elapsedMs / 1000), helped: reveals > 0, name: value })
      setState('sent')
    } catch (error) {
      setState('idle')
      toast(errors(classifyError(error).kind), 'error')
      reportError(error, 'custom:solveName', { silent: true })
    }
  }

  if (state === 'sent') return <p className='text-body-sm font-semibold text-teal-700'>{t('nameSaved')}</p>

  return (
    <form onSubmit={submit} className='flex flex-col gap-2'>
      <label htmlFor='solver-name' className='text-body-sm font-bold text-ink-900'>
        {t('nameLabel')}
      </label>
      <div className='flex gap-2'>
        <input
          id='solver-name'
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={CUSTOM_MAX_SOLVER_NAME_LENGTH}
          autoComplete='nickname'
          placeholder={t('namePlaceholder')}
          className='h-11 min-w-0 flex-1 rounded-control border-2 border-line-strong bg-white px-3 text-body text-ink-900 outline-none focus:border-ink-900'
        />
        <Button type='submit' variant='secondary' size='sm' className='h-11' loading={state === 'sending'} disabled={!name.trim()}>
          {t('nameSave')}
        </Button>
      </div>
    </form>
  )
}
