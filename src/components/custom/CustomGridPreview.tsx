import type { CSSProperties } from 'react'
import { displayCellIn } from '@constants/alphabet'
import type { CustomGrid } from '@constants/custom'
import type { PuzzleFormat } from '@constants/puzzle'
import { cn } from '@helpers/cn'
import { textDirection } from '@helpers/custom/languages'
import { ARROW_ICONS, ARROW_POSITION, STICKERS } from '@components/puzzle/gridParts'

/**
 * The creator's view of a custom grid: filled with the answers, numbers and scanword clues in
 * place. Read-only and decorative for assistive tech (the word list is the accessible version).
 * `empty`: the grid as a solver starts it, on a published puzzle's page (the creator's preview never
 * shows it: the empty grid is what the PDF and the page give).
 */
type Props = {
  grid: CustomGrid
  format: PuzzleFormat
  lang: string
  /** The clue of word `id` (its row's current text). */
  clueOf: (id: number) => string
  label: string
  empty?: boolean
  className?: string
}

export const CustomGridPreview = ({ grid, format, lang, clueOf, label, empty, className }: Props) => (
  <div
    role='img'
    aria-label={label}
    lang={lang}
    dir={textDirection(lang)}
    className={cn('@container mx-auto w-full select-none', className)}
    style={{ aspectRatio: `${grid.width} / ${grid.height}` } as CSSProperties}
  >
    <div className='grid h-full gap-[0.5cqi]' style={{ gridTemplateColumns: `repeat(${grid.width}, minmax(0, 1fr))` }}>
      {grid.cells.map((cell, index) => {
        if (cell.k === 'L') {
          return (
            <span
              key={index}
              className='relative flex items-center justify-center rounded-[14%] border-[0.3cqi] border-ink-900 bg-white font-display font-bold text-ink-900'
              style={{ fontSize: `calc(100cqi / ${grid.width} * 0.5)` }}
            >
              {cell.n !== undefined && (
                <span className='absolute inset-s-[8%] top-[2%] text-[0.5em] leading-none font-bold text-ink-700'>{cell.n}</span>
              )}
              {empty ? null : displayCellIn(grid.solution[index]!, lang)}
            </span>
          )
        }
        if (cell.k === 'C') {
          return (
            <span
              key={index}
              className='relative flex flex-col overflow-visible rounded-[14%] border-[0.3cqi] border-teal-600/60 bg-teal-100 text-center leading-[1.05] font-bold'
              style={{ fontSize: `calc(100cqi / ${grid.width} * 0.15)` }}
            >
              {/* A clue cell names words by their place in the layout's list; `word.id` is the creator's row. */}
              {cell.clues.map((place, slot) => {
                const word = grid.words[place]
                const Icon = word?.arrow ? ARROW_ICONS[word.arrow] : null
                return (
                  <span
                    key={place}
                    className={cn('relative flex flex-1 items-center justify-center px-[6%] wrap-break-word hyphens-auto text-ink-900', slot > 0 && 'border-t border-teal-600/40')}
                  >
                    <span className='line-clamp-3'>{word ? clueOf(word.id) : ''}</span>
                    {Icon && word?.arrow && (
                      <Icon
                        aria-hidden
                        className={cn('absolute z-10 size-[0.75em] min-h-2 min-w-2 text-teal-700', ARROW_POSITION[word.arrow], word.arrow !== 'down' && 'rtl:-scale-x-100')}
                        strokeWidth={3.5}
                      />
                    )}
                  </span>
                )
              })}
            </span>
          )
        }
        return format === 'scanword' ? (
          <span key={index} className={cn('rounded-[18%] border border-line-subtle', STICKERS[(cell.d ?? 0) % STICKERS.length])} />
        ) : (
          <span key={index} />
        )
      })}
    </div>
  </div>
)
