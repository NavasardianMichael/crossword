import { ArrowRight } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { FORMATS } from '@constants/puzzle'
import { ROUTES } from '@constants/routes'
import { AppLink } from '@components/ui/bare/AppLink'
import { MiniGrid } from './MiniGrid'

/** The two formats and the maker (your own words), each linking to its landing page. */
export const FormatCards = async () => {
  const t = await getTranslations()
  const cards = [
    ...FORMATS.map((format) => ({
      key: format,
      href: format === 'classic' ? ROUTES.crossword : ROUTES.scanword,
      name: t(`Formats.${format}.name`),
      description: t(`Formats.${format}.description`),
      cta: t(`Formats.${format}.cta`),
    })),
    {
      key: 'own' as const,
      href: ROUTES.custom,
      name: t('Home.ownFormat.name'),
      description: t('Home.ownFormat.description'),
      cta: t('Home.ownFormat.cta'),
    },
  ]
  return (
    <ul className='grid gap-5 lg:grid-cols-3'>
      {cards.map(({ key, href, name, description, cta }) => (
        <li key={key}>
          <AppLink
            href={href}
            className='panel group flex h-full flex-col gap-4 p-6 transition-transform hover:-translate-y-1 sm:flex-row sm:items-center lg:flex-col lg:items-start'
          >
            <MiniGrid format={key} className='w-28 shrink-0 rotate-[-3deg] transition-transform group-hover:rotate-0' />
            <span className='flex flex-1 flex-col gap-2'>
              <span className='font-display text-h3 font-extrabold'>{name}</span>
              <span className='text-ink-700'>{description}</span>
              <span className='mt-auto inline-flex items-center gap-1 font-display font-bold text-coral-700'>
                {cta}
                <ArrowRight aria-hidden className='size-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100' />
              </span>
            </span>
          </AppLink>
        </li>
      ))}
    </ul>
  )
}
