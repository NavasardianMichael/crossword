import { PenLine, Sparkles } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { ROUTES } from '@constants/routes'
import { cn } from '@helpers/cn'
import { AppLink } from '@components/ui/bare/AppLink'

/**
 * The two ways to make a puzzle, side by side above each page's form: the AI generator (home)
 * and the maker with the player's own words (`/custom`). Each page marks its own half, so either
 * one leads to the other.
 */
const MODES = [
  { mode: 'ai', href: ROUTES.home, icon: Sparkles },
  { mode: 'own', href: ROUTES.custom, icon: PenLine },
] as const

type MakeModesProps = { current: (typeof MODES)[number]['mode']; className?: string }

export const MakeModes = async ({ current, className }: MakeModesProps) => {
  const t = await getTranslations('MakeModes')
  return (
    <nav aria-label={t('label')} className={cn('mx-auto w-full max-w-xl', className)}>
      <ul className='grid grid-cols-2 gap-1 rounded-panel border-2 border-ink-900 bg-white p-1 shadow-chunky'>
        {MODES.map(({ mode, href, icon: Icon }) => {
          const active = mode === current
          return (
            <li key={mode} className='flex'>
              <AppLink
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex min-h-12 w-full items-center justify-center gap-1.5 rounded-control px-2 py-2 text-center font-display text-body-sm font-bold transition-colors sm:gap-2 sm:px-3 sm:text-body',
                  active ? 'bg-sun-200 text-ink-900' : 'text-coral-700 hover:bg-cream-200 hover:text-ink-900'
                )}
              >
                <Icon aria-hidden className='size-4 shrink-0 sm:size-5' />
                <span className='min-w-0 wrap-anywhere'>{t(mode)}</span>
              </AppLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
