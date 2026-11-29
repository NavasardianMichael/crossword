'use client'

import { useEffect } from 'react'
import { usePlayStore } from '@store/puzzle/play/store'
import { useCoarsePointer } from '@hooks/useCoarsePointer'
import { cn } from '@helpers/cn'
import { reportError } from '@helpers/reportError'
import { BoardViewport } from './BoardViewport'
import { ClueBar } from './ClueBar'
import { Grid } from './Grid'
import { OnScreenKeyboard } from './OnScreenKeyboard'
import { Toolbar } from './Toolbar'

/** Asks the browser to show the page full screen; not every browser can (an iPhone cannot), and the cover works without it. */
export const enterBrowserFullscreen = () => {
  if (document.fullscreenElement || !document.documentElement.requestFullscreen) return
  document.documentElement.requestFullscreen().catch((error: unknown) => reportError(error, 'fullscreen:enter', { silent: true }))
}

/**
 * Full screen: the game and nothing else — the actions on top, the grid in all the room left,
 * the active clue at the bottom (and, on touch, the keyboard). It covers the page; where the
 * browser allows, the browser is full screen too. Escape, the toggle, or leaving the browser's
 * full screen ends it.
 */
export const FocusBoard = ({ onExit }: { onExit: () => void }) => {
  const coarse = useCoarsePointer()
  const puzzle = usePlayStore.use.puzzle()
  const status = usePlayStore.use.status()

  useEffect(() => {
    // Escape closes an open dialog first; only a bare Escape leaves.
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented || document.querySelector('[role="dialog"]')) return
      onExit()
    }
    // The browser's own Escape (or its controls) left full screen: leave with it.
    const onFullscreen = () => {
      if (!document.fullscreenElement) onExit()
    }
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    document.addEventListener('fullscreenchange', onFullscreen)
    return () => {
      document.documentElement.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('fullscreenchange', onFullscreen)
      if (document.fullscreenElement) document.exitFullscreen().catch((error: unknown) => reportError(error, 'fullscreen:exit', { silent: true }))
    }
  }, [onExit])

  if (!puzzle) return null
  const showKeyboard = coarse && status === 'playing'

  return (
    <div data-game-board className='fixed inset-0 z-50 flex flex-col bg-cream-100'>
      <div className='container-page flex w-full justify-end pt-[calc(var(--safe-top)+0.5rem)] pb-2'>
        <Toolbar fullscreen={{ active: true, onToggle: onExit }} />
      </div>
      <div className='flex min-h-0 flex-1 items-center justify-center p-2 [container-type:size]'>
        <BoardViewport key={puzzle.id} columns={puzzle.width} rows={puzzle.height} fit>
          <Grid focusOnOpen={!coarse} />
        </BoardViewport>
      </div>
      <div className={cn('container-page w-full max-w-4xl', showKeyboard ? 'pb-2' : 'pb-[max(0.75rem,var(--safe-bottom))]')}>
        <ClueBar className='min-h-20' />
      </div>
      {showKeyboard && <OnScreenKeyboard />}
    </div>
  )
}
