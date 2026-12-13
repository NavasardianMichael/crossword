'use client'

import { useEffect, useState } from 'react'
import { House, Plus, Share2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useBillingStore } from '@store/billing/store'
import { useLeaveGuardStoreBase } from '@store/navigation/guard/store'
import { useCreateStore } from '@store/puzzle/create/store'
import { usePlayStore, usePlayStoreBase, usePoolPuzzle } from '@store/puzzle/play/store'
import { confirmLeave, useLeaveGuard } from '@hooks/useLeaveGuard'
import { usePendingRouter } from '@hooks/useNavigationPending'
import { puzzleCredits, type PuzzleView } from '@constants/puzzle'
import { puzzlePath } from '@constants/routes'
import { loadProgress, loadPuzzle, savePuzzle } from '@helpers/offline/db'
import { addSeen } from '@helpers/puzzle/seen'
import { CreateErrorAlert } from '@components/billing/CreateErrorAlert'
import { CreditsRefusalDialog } from '@components/billing/CreditsRefusalDialog'
import { PuzzleCost } from '@components/billing/PuzzleCost'
import { Button } from '@components/ui/Button'
import { Dialog } from '@components/ui/Dialog'
import { IconLink } from '@components/ui/IconLink'
import { Spinner } from '@components/ui/Spinner'
import { BoardFrame } from './BoardFrame'
import { MissingPuzzle } from './MissingPuzzle'
import { PuzzleHeading } from './PuzzleHeading'
import { ShareDialog } from './ShareDialog'
import { SolvedDialog } from './SolvedDialog'

/**
 * A pool puzzle, playable on any screen (the layouts are `BoardFrame`'s), with what only pool
 * puzzles have: a new puzzle like this one (its price confirmed when bought credits pay), sharing,
 * and the seen-list.
 *
 * The puzzle comes from the server render when online, otherwise from the device (it was saved
 * when it arrived), so a started game reopens offline. Progress is restored and saved as you go.
 */
type PuzzleBoardProps = { id: string; initial: PuzzleView | null }

type LoadState = { status: 'loading' } | { status: 'ready' } | { status: 'missing' }

export const PuzzleBoard = ({ id, initial }: PuzzleBoardProps) => {
  const t = useTranslations('Play')
  const tNav = useTranslations('Nav')
  const router = usePendingRouter()
  const [load, setLoad] = useState<LoadState>({ status: 'loading' })
  const [shareOpen, setShareOpen] = useState(false)
  const [costOpen, setCostOpen] = useState(false)
  const [dismissedSolve, setDismissedSolve] = useState<number | null>(null)
  const puzzle = usePoolPuzzle()
  const status = usePlayStore.use.status()
  const announcement = usePlayStore.use.announcement()
  const start = usePlayStore.use.start()
  // A game with letters in it and not yet solved: leaving asks first.
  const unfinished = usePlayStore((state) => state.status === 'playing' && state.entries.some(Boolean))
  const createPuzzle = useCreateStore.use.createPuzzle()
  const creating = useCreateStore.use.isPending()
  const createError = useCreateStore.use.error()
  const options = useCreateStore.use.options()
  const hydrateOptions = useCreateStore.use.hydrateOptions()
  const billing = useBillingStore.use.status()

  // "New puzzle" keeps this puzzle's format, topic and difficulty, and the player's last size.
  useEffect(() => {
    hydrateOptions()
  }, [hydrateOptions])

  useEffect(() => {
    let cancelled = false
    const open = async () => {
      const stored = await loadPuzzle(id)
      const found = initial ?? stored ?? null
      if (cancelled) return
      if (!found) return setLoad({ status: 'missing' })
      // Opened from a shared link: its words are seen now, and it is kept for offline play.
      if (!stored) {
        addSeen(
          found.locale,
          found.words.map(({ entryId }) => entryId)
        )
        await savePuzzle(found)
      } else if (initial?.daily && !stored.daily) {
        // Kept from before dailies were marked: offline, its PDF must still be the paid one.
        await savePuzzle(initial)
      }
      const progress = await loadProgress(id)
      if (cancelled) return
      start({ kind: 'pool', puzzle: found }, progress)
      setLoad({ status: 'ready' })
    }
    void open()
    return () => {
      cancelled = true
      usePlayStoreBase.getState().flush()
    }
  }, [id, initial, start])

  // The clock stops while nobody is looking; progress is written before the page can be killed.
  useEffect(() => {
    const onVisibility = () => {
      const play = usePlayStoreBase.getState()
      if (document.visibilityState === 'hidden') play.flush()
      else play.resume()
    }
    const onPageHide = () => usePlayStoreBase.getState().flush()
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pagehide', onPageHide)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pagehide', onPageHide)
    }
  }, [])

  useLeaveGuard(unfinished)

  // Solved just now (not reopened solved): celebrate, until dismissed.
  const solvedOpen = announcement?.key === 'solved' && announcement.id !== dismissedSolve
  const closeSolved = () => setDismissedSolve(announcement?.id ?? null)

  const newPuzzle = async () => {
    if (!puzzle) return
    // The clock is already running, so this asks even before the first letter. A solved puzzle does not.
    if (!(await confirmLeave(status === 'playing'))) return
    const next = await createPuzzle(puzzle.locale, { format: puzzle.format, topic: puzzle.topic, difficulty: puzzle.difficulty })
    // Solved or not, the dialog steps aside: a refusal opens its sign-in / buy-credits dialog instead.
    closeSolved()
    if (!next) {
      useLeaveGuardStoreBase.getState().keepGuarding()
      return
    }
    router.push(puzzlePath(next.id))
  }

  // A puzzle that spends bought credits is never one tap away: the price is shown and confirmed
  // first. One the free credits cover needs no confirmation, and a guest's refusal explains itself.
  const requestNewPuzzle = () => {
    if (puzzle && billing?.signedIn && puzzleCredits(options.size, puzzle.difficulty) > billing.freeCredits) setCostOpen(true)
    else void newPuzzle()
  }
  const confirmNewPuzzle = () => {
    setCostOpen(false)
    void newPuzzle()
  }

  if (load.status === 'loading' || (load.status === 'ready' && puzzle?.id !== id)) {
    return (
      // Marked as a board already, so on a phone the site's header never flashes in and out.
      <div data-game-board className='flex min-h-[50dvh] items-center justify-center game:h-dvh'>
        <Spinner size='lg' label={t('loading')} />
      </div>
    )
  }

  if (load.status === 'missing' || !puzzle) return <MissingPuzzle />

  const announcementText = announcement
    ? t(`announce.${announcement.key}`, announcement.values as Record<string, number>)
    : ''

  const dialogs = (
    <>
      <div aria-live='polite' aria-atomic className='sr-only'>
        {announcementText}
      </div>
      <SolvedDialog
        open={solvedOpen}
        onClose={closeSolved}
        onNewPuzzle={newPuzzle}
        pending={creating}
        cost={<PuzzleCost size={options.size} difficulty={puzzle.difficulty} />}
      />
      <Dialog
        open={costOpen}
        onClose={() => setCostOpen(false)}
        title={t('newPuzzleConfirm.title')}
        description={t('newPuzzleConfirm.text')}
        footer={
          <>
            <Button variant='ghost' size='sm' onClick={() => setCostOpen(false)}>
              {t('newPuzzleConfirm.cancel')}
            </Button>
            <Button variant='primary' size='sm' onClick={confirmNewPuzzle} icon={<Plus aria-hidden className='size-5' />}>
              {t('newPuzzleConfirm.create')}
            </Button>
          </>
        }
      >
        <PuzzleCost size={options.size} difficulty={puzzle.difficulty} />
      </Dialog>
      <ShareDialog open={shareOpen} onClose={() => setShareOpen(false)} />
      <CreditsRefusalDialog />
    </>
  )

  return (
    <BoardFrame
      heading={(compact) => <PuzzleHeading puzzle={puzzle} compact={compact} />}
      back={<IconLink href='/' label={tNav('home')} icon={<House aria-hidden className='size-5' />} />}
      actions={
        <>
          <Button
            variant='outline'
            size='sm'
            className='ms-auto shrink-0 px-3 sm:px-4'
            onClick={() => setShareOpen(true)}
            aria-label={t('share')}
            icon={<Share2 aria-hidden className='size-5' />}
          >
            <span className='hidden sm:inline'>{t('shareShort')}</span>
          </Button>
          <Button
            variant='primary'
            size='sm'
            className='shrink-0 px-3 sm:px-4'
            onClick={requestNewPuzzle}
            loading={creating}
            aria-label={t('newPuzzle')}
            icon={<Plus aria-hidden className='size-5' />}
          >
            <span className='hidden sm:inline'>{t('newPuzzle')}</span>
          </Button>
        </>
      }
      compact={{ onNewPuzzle: requestNewPuzzle, onShare: () => setShareOpen(true), creating }}
      notice={createError ? <CreateErrorAlert error={createError} onRetry={newPuzzle} /> : null}
      dialogs={dialogs}
    />
  )
}
