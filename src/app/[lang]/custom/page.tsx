import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { pageMetadata } from '@i18n/metadata'
import { ROUTES } from '@constants/routes'
import { CustomMaker } from '@components/custom/CustomMaker'
import { CustomProjects } from '@components/custom/CustomProjects'
import { FaqSection } from '@components/marketing/FaqSection'
import { Hero } from '@components/marketing/Hero'
import { ButtonLink } from '@components/ui/bare/AppLink'
import { Section } from '@components/ui/layout/Section'

/**
 * The custom crossword maker's landing page: the editor right under the headline, the creator's
 * projects, how it works and the FAQ. Indexed and in the sitemap since creators can print and publish
 * (`docs/CUSTOM_PLAN.md`, phase 4); the navigation link and its full SEO come with phase 7.
 */
const STEP_COUNT = 4

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Seo')
  return pageMetadata({ path: ROUTES.custom, title: t('customTitle'), description: t('customDescription') })
}

export default async function CustomPage() {
  const t = await getTranslations('Custom')
  return (
    <>
      <Hero namespace='Custom.hero' />
      <div className='container-page pb-6'>
        <CustomMaker mode='new' />
      </div>

      <CustomProjects className='container-page pt-6' />

      <div className='container-page flex justify-center pt-8'>
        <ButtonLink href={ROUTES.customGallery} variant='outline'>
          {t('gallery.cta')}
        </ButtonLink>
      </div>

      <Section id='how' title={t('how.title')}>
        <ol className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {Array.from({ length: STEP_COUNT }, (_, index) => (
            <li key={index} className='panel flex flex-col gap-3 p-5'>
              <span className='flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-ink-900 bg-sun-300 font-display font-extrabold'>
                {index + 1}
              </span>
              <h3 className='font-display text-h3 font-bold'>{t(`how.step${index + 1}Title`)}</h3>
              <p className='text-ink-700'>{t(`how.step${index + 1}`)}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id='faq' title={t('faqTitle')} align='center'>
        <FaqSection namespace='Custom' count={5} />
      </Section>
    </>
  )
}
