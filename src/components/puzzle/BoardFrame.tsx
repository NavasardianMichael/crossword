'use client'

import { type CSSProperties, type ReactNode, useCallback, useState } from 'react'
import { useTranslations } from 'next-intl'
import { usePlayStore } from '@store/puzzle/play/store'
import { useCoarsePointer } from '@hooks/useCoarsePointer'
import { useGameLayout } from '@hooks/useGameLayout'
import { cn } from '@helpers/cn'
import { Dialog } from '@components/ui/Dialog'
import { BoardViewport } from './BoardViewport'
import { ClueBar } from './ClueBar'
import { ClueLists } from './ClueLists'
import { enterBrowserFullscreen, FocusBoard } from './FocusBoard'
import { Grid } from './Grid'
import { OnScreenKeyboard } from './OnScreenKeyboard'
import { Toolbar } from './Toolbar'

/**
 * The board's three layouts, for any puzzle the play store holds (a pool puzzle, a published
 * custom one):
 * - **phones, tablets, narrow windows** (`useGameLayout`): a full-screen game that never scrolls —
 *   a slim bar (`back`, the heading, the clock and one menu with every action), the grid in all
 *   the room left, then — within thumb reach — the active clue and, on touch, the keyboard. The
 *   clue list opens as a sheet from the menu, or sits beside the grid from `lg`. The site's header
 *   and footer step aside (globals.css `game-layout`, `game-page`);
 * - **desktop** (`lg`, a mouse): a page — heading and `actions`, toolbar, clue bar and grid, with a
 *   clue panel beside it; from `xl` Across | grid | Down;
 * - **full screen** (the toolbar's toggle, either layout): only the actions, the grid and the
 *   active clue (`FocusBoard`), until Escape or the toggle.
 *
 * `heading` renders compact in the game bar; `notice` sits under the bar or the heading (an error,
 * "this puzzle was updated"); `dialogs` are mounted in every layout.
 */
type BoardFrameProps = {
  heading: (compact: boolean) => ReactNode
  back: ReactNode
  actions: ReactNode
  compact: { onNewPuzzle?: () => void; onShare: () => void; creating?: boolean }
  notice?: ReactNode
  dialogs: ReactNode
}

export const BoardFrame = ({ heading, back, actions, compact, notice, dialogs }: BoardFrameProps) => {
  const t = useTranslations('Play')
  const coarse = useCoarsePointer()
  const game = useGameLayout()
  const puzzle = usePlayStore.use.puzzle()
  const status = usePlayStore.use.status()
  const [cluesOpen, setCluesOpen] = useState(false)
  const [focus, setFocus] = useState(false)
  const exitFocus = useCallback(() => setFocus(false), [])
  // The browser's full screen needs the tap itself, so it is asked for here, not in an effect.
  const enterFocus = () => {
    enterBrowserFullscreen()
    setFocus(true)
  }

  if (!puzzle) return null

  if (focus) {
    return (
      <>
        <FocusBoard onExit={exitFocus} />
        {dialogs}
      </>
    )
  }

  if (game) {
    const showKeyboard = coarse && status === 'playing'
    return (
      <div data-game-board className='game-layout'>
        <div className='container-page flex flex-col gap-2 pt-[calc(var(--safe-top)+0.5rem)] pb-2 [grid-area:bar]'>
          <div className='flex items-center gap-2'>
            {back}
            {heading(true)}
            <Toolbar
              compact={{ ...compact, onShowClues: () => setCluesOpen(true) }}
              fullscreen={{ active: false, onToggle: enterFocus }}
              className='ms-auto shrink-0'
            />
          </div>
          {notice}
        </div>

        <div className='flex min-h-0 items-center justify-center p-2 ps-[max(0.5rem,var(--safe-left))] [container-type:size] [grid-area:board]'>
          <BoardViewport key={puzzle.id} columns={puzzle.width} rows={puzzle.height} fit>
            <Grid focusOnOpen={!coarse} />
          </BoardViewport>
        </div>

        <aside aria-label={t('allClues')} className='hidden min-h-0 py-2 pe-6 lg:block [grid-area:clues]'>
          <ClueLists className='panel thin-scrollbar h-full overflow-y-auto p-4' />
        </aside>

        {/* Tall enough for a two-line clue, so the grid keeps still from word to word. */}
        <div className={cn('container-page [grid-area:clue]', showKeyboard ? 'pb-2' : 'pb-[max(0.75rem,var(--safe-bottom))]')}>
          <ClueBar className='min-h-20' />
        </div>
        {showKeyboard && <OnScreenKeyboard className='[grid-area:keys]' />}

        <Dialog open={cluesOpen} onClose={() => setCluesOpen(false)} title={t('allClues')} variant='sheet' size='lg'>
          <ClueLists layout='columns' onChoose={() => setCluesOpen(false)} />
        </Dialog>
        {dialogs}
      </div>
    )
  }

  // How much of the viewport the grid must leave to the chrome around it (header, heading,
  // toolbar, clue bar, zoom buttons), so it never scrolls away.
  const boardStyle = {
    maxWidth: `min(100%, 56rem, calc((100dvh - 24.25rem) * ${puzzle.width} / ${puzzle.height}))`,
  } as CSSProperties

  return (
    // Wider than the site's other pages: the grid and both clue columns use the whole screen.
    <div className='container-page grid max-w-[104rem] grid-cols-[minmax(0,1fr)_20rem] items-start gap-6 pt-6 xl:grid-cols-[19rem_minmax(0,1fr)_19rem] min-[96rem]:grid-cols-[22rem_minmax(0,1fr)_22rem]'>
      <aside aria-label={t('across')} className='sticky top-20 hidden xl:block'>
        <ClueLists only='across' className='panel thin-scrollbar max-h-[calc(100dvh-7rem)] overflow-y-auto p-4' />
      </aside>

      <div className='flex min-w-0 flex-col gap-3'>
        <div className='flex items-center gap-3'>
          {heading(false)}
          {actions}
        </div>
        {notice}
        <Toolbar fullscreen={{ active: false, onToggle: enterFocus }} />
        <ClueBar />
        <BoardViewport key={puzzle.id} columns={puzzle.width} rows={puzzle.height} className='mx-auto w-full' style={boardStyle}>
          <Grid focusOnOpen />
        </BoardViewport>
      </div>

      <aside aria-label={t('allClues')} className='sticky top-20'>
        <ClueLists className='panel thin-scrollbar max-h-[calc(100dvh-7rem)] overflow-y-auto p-4 xl:hidden' />
        <ClueLists only='down' className='panel thin-scrollbar hidden max-h-[calc(100dvh-7rem)] overflow-y-auto p-4 xl:flex' />
      </aside>
      {dialogs}
    </div>
  )
}
