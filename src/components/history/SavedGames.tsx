'use client'

import { useEffect, useState } from 'react'
import { PlayCircle } from 'lucide-react'
import { useFormatter, useLocale, useTranslations } from 'next-intl'
import { customPuzzlePath, puzzlePath, ROUTES } from '@constants/routes'
import { TOPIC_STYLES } from '@constants/topicStyles'
import { cn } from '@helpers/cn'
import { languageName } from '@helpers/custom/languages'
import { listCustomGames, listSavedGames, type Progress, type SavedGame } from '@helpers/offline/db'
import { AppLink } from '@components/ui/bare/AppLink'

/**
 * Unfinished puzzles on this device, most recently played first — opening one restores the
 * letters, cursor and clock. The AI puzzles of this page's language, and published custom puzzles
 * (someone's link) in any language, which open on their page with "Continue". Read after mount
 * (IndexedDB does not exist on the server), so the server render shows nothing here. Finished
 * puzzles and ones never opened stay out.
 */
type SavedGamesProps = {
  limit?: number
  className?: string
  emptyText?: string
  /** A heading above the list, shown only when there is something to list (home's "Continue"). */
  title?: string
}

/** `track`: the progress bar's empty part, visible on the tile's colour. */
type Item = { key: string; at: number; href: string; title: string; titleLang?: string; detail: string; percent: number; tile: string; track: string }

const PLAIN = { tile: 'border-line-strong bg-white', track: 'bg-cream-200' }
const tileOf = (tile: string | undefined) => (tile ? { tile, track: 'bg-white/70' } : PLAIN)

const progressOf = ({ puzzle, progress }: SavedGame): number => {
  const letters = puzzle.solution.filter(Boolean).length
  const filled = progress?.entries.filter((entry, cell) => entry && puzzle.solution[cell]).length ?? 0
  return letters ? Math.round((filled / letters) * 100) : 0
}

const unfinished = (game: SavedGame): boolean => game.progress?.status === 'playing'

export const SavedGames = ({ limit, className, emptyText, title }: SavedGamesProps) => {
  const t = useTranslations()
  const format = useFormatter()
  const locale = useLocale()
  const [lists, setLists] = useState<{ games: SavedGame[]; custom: Progress[] } | null>(null)

  useEffect(() => {
    let cancelled = false
    void Promise.all([listSavedGames(), listCustomGames()]).then(([games, custom]) => {
      if (!cancelled) setLists({ games, custom })
    })
    return () => {
      cancelled = true
    }
  }, [])

  if (!lists) return null

  const pool: Item[] = lists.games
    .filter((game) => game.puzzle.locale === locale && unfinished(game))
    .map((game) => {
      const { puzzle } = game
      const percent = progressOf(game)
      return {
        key: puzzle.id,
        at: game.progress?.updatedAt ?? 0,
        href: puzzlePath(puzzle.id),
        title: `${t(`Formats.${puzzle.format}.name`)} · ${t(puzzle.topic === 'any' ? 'Topics.any' : `Topics.${puzzle.topic}.name`)}`,
        detail: t('History.detail', { percent, difficulty: t(`Difficulty.${puzzle.difficulty}`), size: `${puzzle.width}×${puzzle.height}` }),
        percent,
        ...tileOf(puzzle.topic === 'any' ? undefined : TOPIC_STYLES[puzzle.topic]?.tile),
      }
    })
  const custom: Item[] = lists.custom.map(({ puzzleId, entries, updatedAt, custom: summary }) => {
    const percent = summary!.letters ? Math.round((entries.filter(Boolean).length / summary!.letters) * 100) : 0
    return {
      key: puzzleId,
      at: updatedAt,
      href: customPuzzlePath(puzzleId.slice('c:'.length)),
      title: summary!.title || t(`Formats.${summary!.format}.name`),
      titleLang: summary!.title ? summary!.lang : undefined,
      detail: `${format.number(percent / 100, { style: 'percent' })} · ${languageName(summary!.lang, locale)}`,
      percent,
      ...PLAIN,
    }
  })
  const pending = [...pool, ...custom].sort((a, b) => b.at - a.at)
  const shown = pending.slice(0, limit)
  if (!shown.length) return emptyText ? <p className='text-ink-700'>{emptyText}</p> : null

  return (
    <div className={className}>
      {title && <h2 className='mb-4 text-h3 font-extrabold'>{title}</h2>}
      <ul className='grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
        {shown.map((item) => (
          <li key={item.key}>
            <AppLink
              href={item.href}
              className={cn('flex items-center gap-3 rounded-panel border-2 p-4 transition-all hover:-translate-y-0.5 hover:shadow-chunky', item.tile)}
            >
              <PlayCircle aria-hidden className='size-9 shrink-0 text-coral-600' />
              <span className='min-w-0 flex-1'>
                <span className='block truncate font-display font-bold text-ink-900' lang={item.titleLang}>
                  {item.title}
                </span>
                <span className='block text-body-sm text-ink-700'>{item.detail}</span>
                <span aria-hidden className={cn('mt-2 block h-1.5 overflow-hidden rounded-full', item.track)}>
                  <span className='block h-full rounded-full bg-coral-500' style={{ width: `${item.percent}%` }} />
                </span>
              </span>
            </AppLink>
          </li>
        ))}
      </ul>
      {limit !== undefined && pending.length > limit && (
        <p className='mt-4'>
          <AppLink href={ROUTES.history} className='font-bold text-teal-700 underline-offset-4 hover:text-coral-700 hover:underline'>
            {t('History.seeAll')}
          </AppLink>
        </p>
      )}
    </div>
  )
}
