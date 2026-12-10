import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { currentLocale, pageMetadata } from '@i18n/metadata'
import { ogMakerImagePath } from '@constants/app'
import { CONTENT_UPDATED_AT } from '@constants/legal'
import { ROUTES } from '@constants/routes'
import { breadcrumbSchema, howToSchema, makerSchema } from '@linkedDataSchema/index'
import { CustomHowSteps, customSteps } from '@components/custom/CustomHowSteps'
import { CustomMaker } from '@components/custom/CustomMaker'
import { CustomProjects } from '@components/custom/CustomProjects'
import { CustomUseCaseLinks } from '@components/custom/CustomUseCaseLinks'
import { FaqSection } from '@components/marketing/FaqSection'
import { Hero } from '@components/marketing/Hero'
import { MakeModes } from '@components/marketing/MakeModes'
import { JsonLd } from '@components/seo/JsonLd'
import { ButtonLink } from '@components/ui/bare/AppLink'
import { Section } from '@components/ui/layout/Section'

/**
 * The custom crossword maker's landing page (`docs/CUSTOM_PLAN.md`): the editor right under the
 * headline, the creator's projects, the use-case pages, how it works and the FAQ. It owns "crossword
 * maker / make your own crossword" in every language; the header's "Make your own" and the mode switch above the home form lead here.
 */
const FAQ_COUNT = 5

export async function generateMetadata(): Promise<Metadata> {
  const locale = await currentLocale()
  const t = await getTranslations('Seo')
  return pageMetadata({
    path: ROUTES.custom,
    title: t('customTitle'),
    description: t('customDescription'),
    image: { url: ogMakerImagePath(locale), alt: t('ogMakerAlt') },
  })
}

export default async function CustomPage() {
  const locale = await currentLocale()
  const t = await getTranslations('Custom')
  const seo = await getTranslations('Seo')
  const nav = await getTranslations('Nav')
  const appName = (await getTranslations('Common'))('appName')
  const steps = await customSteps()
  const page = { locale, name: seo('customTitle'), description: seo('customDescription'), path: ROUTES.custom, dateModified: CONTENT_UPDATED_AT }

  return (
    <>
      <JsonLd data={makerSchema(page, { siteName: appName, features: steps.map(({ title }) => title) })} />
      <JsonLd data={howToSchema(page, steps)} />
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: nav('home'), path: ROUTES.home },
          { name: nav('create'), path: ROUTES.custom },
        ])}
      />
      <Hero namespace='Custom.hero'>
        <MakeModes current='own' />
      </Hero>
      <div className='container-page pb-6'>
        <CustomMaker mode='new' />
      </div>

      <CustomProjects className='container-page pt-6' />

      <div className='container-page flex justify-center pt-8'>
        <ButtonLink href={ROUTES.customGallery} variant='outline'>
          {t('gallery.cta')}
        </ButtonLink>
      </div>

      <Section id='uses' title={t('useCases.title')} subtitle={t('useCases.subtitle')}>
        <CustomUseCaseLinks />
      </Section>

      <Section id='how' title={t('how.title')}>
        <CustomHowSteps />
      </Section>

      <Section id='faq' title={t('faqTitle')} align='center'>
        <FaqSection namespace='Custom' count={FAQ_COUNT} />
      </Section>
    </>
  )
}
