import { useTranslations } from 'next-intl'
import type { CustomPuzzleView } from '@constants/custom'

/** A published puzzle's title and what it is (format, words), in the board's bar or above the grid. */
export const CustomPuzzleHeading = ({ puzzle, compact }: { puzzle: CustomPuzzleView; compact?: boolean }) => {
  const t = useTranslations()
  const title = puzzle.title || t(`Formats.${puzzle.format}.name`)
  const kind = t('Custom.play.kind', { format: puzzle.format, count: puzzle.words.length })

  if (compact)
    return (
      <div className='min-w-0'>
        <h1 className='truncate text-body leading-tight font-extrabold text-ink-900 sm:text-h3'>{title}</h1>
        <p className='truncate text-caption font-bold text-ink-700'>{kind}</p>
      </div>
    )

  return (
    <div className='flex min-w-0 flex-wrap items-center gap-2'>
      <h1 className='text-h3 font-extrabold text-ink-900'>{title}</h1>
      <span className='rounded-full border-2 border-line-strong bg-white px-2.5 py-0.5 text-caption font-bold sm:px-3 sm:text-body-sm'>{kind}</span>
    </div>
  )
}
