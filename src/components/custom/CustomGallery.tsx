import { Grid3x3, LayoutGrid, PenLine } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import type { CustomGalleryItem, CustomGalleryView } from '@constants/custom'
import type { Locale } from '@constants/puzzle'
import { customPuzzlePath, ROUTES } from '@constants/routes'
import { languageName } from '@helpers/custom/languages'
import { canonicalLocaleOf } from '@helpers/custom/published'
import { AppLink, ButtonLink } from '@components/ui/bare/AppLink'

/**
 * `/[lang]/custom/gallery`: public custom crosswords that passed the checks (`docs/CUSTOM_PLAN.md`,
 * phase 6), newest first — this page's language, then the others. Server-rendered, so crawlers see
 * every card; each links to the puzzle's one canonical URL.
 */
type Props = { locale: Locale; gallery: CustomGalleryView }

const FORMAT_ICONS = { classic: Grid3x3, scanword: LayoutGrid } as const

export const CustomGallery = async ({ locale, gallery }: Props) => {
  const t = await getTranslations('Custom')
  const tAll = await getTranslations()

  const card = (item: CustomGalleryItem) => {
    const Icon = FORMAT_ICONS[item.format]
    return (
      <li key={item.id}>
        <AppLink
          href={customPuzzlePath(item.id)}
          locale={canonicalLocaleOf(item.lang)}
          className='panel flex h-full items-start gap-3 p-4 transition-transform hover:-translate-y-0.5 hover:text-coral-700'
        >
          <Icon aria-hidden className='mt-1 size-8 shrink-0 text-teal-700' />
          <span className='min-w-0'>
            <span lang={item.lang} dir='auto' className='block font-display text-h3 font-bold break-words'>
              {item.title || tAll(`Formats.${item.format}.name`)}
            </span>
            <span className='block text-body-sm text-ink-700'>
              {t('play.kind', { format: item.format, count: item.words })} · {t('play.language', { language: languageName(item.lang, locale) })}
            </span>
            <span className='block text-caption text-ink-500'>{t('gallery.solves', { count: item.solveCount })}</span>
          </span>
        </AppLink>
      </li>
    )
  }

  return (
    <div className='container-page flex flex-col gap-10 pt-10 pb-16 sm:pt-14'>
      <header className='flex flex-col items-center gap-4 text-center'>
        <p className='eyebrow'>{t('gallery.eyebrow')}</p>
        <h1 className='text-h1 font-extrabold text-ink-900'>{t('gallery.title')}</h1>
        <p className='max-w-2xl text-body text-ink-700'>{t('gallery.intro')}</p>
        <ButtonLink href={ROUTES.custom} variant='primary'>
          <PenLine aria-hidden className='size-4' />
          {t('play.makeOwnCta')}
        </ButtonLink>
      </header>

      <section aria-labelledby='gallery-here'>
        <h2 id='gallery-here' className='mb-4 font-display text-h2 font-extrabold text-ink-900'>
          {t('gallery.here')}
        </h2>
        {gallery.here.length ? (
          <ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>{gallery.here.map(card)}</ul>
        ) : (
          <p className='panel p-5 text-ink-700'>{t('gallery.empty')}</p>
        )}
      </section>

      {gallery.other.length ? (
        <section aria-labelledby='gallery-other'>
          <h2 id='gallery-other' className='mb-4 font-display text-h2 font-extrabold text-ink-900'>
            {t('gallery.other')}
          </h2>
          <ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>{gallery.other.map(card)}</ul>
        </section>
      ) : null}
    </div>
  )
}
