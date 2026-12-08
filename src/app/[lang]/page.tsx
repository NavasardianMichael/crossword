import { PenLine } from 'lucide-react'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { currentLocale, pageMetadata } from '@i18n/metadata'
import { ROUTES } from '@constants/routes'
import { gameSchema, organizationSchema, websiteSchema } from '@linkedDataSchema/index'
import { DailyTeaser } from '@components/daily/DailyTeaser'
import { GeneratorForm } from '@components/generator/GeneratorForm'
import { SavedGames } from '@components/history/SavedGames'
import { FaqSection } from '@components/marketing/FaqSection'
import { FormatCards } from '@components/marketing/FormatCards'
import { Hero } from '@components/marketing/Hero'
import { HowItWorks } from '@components/marketing/HowItWorks'
import { TopicGrid } from '@components/marketing/TopicGrid'
import { JsonLd } from '@components/seo/JsonLd'
import { AppLink } from '@components/ui/bare/AppLink'
import { Section } from '@components/ui/layout/Section'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Seo')
  return pageMetadata({
    path: ROUTES.home,
    title: t('homeTitle'),
    description: t('homeDescription'),
    absoluteTitle: true,
  })
}

export default async function HomePage() {
  const locale = await currentLocale()
  const t = await getTranslations('Home')
  const seo = await getTranslations('Seo')
  const appName = (await getTranslations('Common'))('appName')

  return (
    <>
      <JsonLd data={websiteSchema(locale, appName, seo('homeDescription'), seo('keywords'))} />
      <JsonLd data={organizationSchema(locale, appName)} />
      <JsonLd data={gameSchema(locale, appName, seo('homeDescription'), ROUTES.home)} />
      <Hero namespace='Home.hero' languageTiles>
        <GeneratorForm />
        <p className='mt-5 text-center'>
          <AppLink
            href={ROUTES.custom}
            className='inline-flex items-center gap-2 font-bold text-teal-700 underline-offset-4 hover:text-coral-700 hover:underline'
          >
            <PenLine aria-hidden className='size-4' />
            {t('makerLink')}
          </AppLink>
        </p>
      </Hero>

      <DailyTeaser className='pt-6' />

      <SavedGames limit={3} title={t('continueTitle')} className='container-page pt-10' />

      <Section id='formats' title={t('formatsTitle')} subtitle={t('formatsSubtitle')}>
        <FormatCards />
      </Section>

      <Section id='why' title={t('pointsTitle')}>
        <HowItWorks />
      </Section>

      <Section id='topics' title={t('topicsTitle')} subtitle={t('topicsSubtitle')}>
        <TopicGrid />
      </Section>

      <Section id='faq' title={t('faqTitle')} align='center'>
        <FaqSection namespace='Home' count={7} />
        <p className='mt-6 text-center'>
          <AppLink
            href={ROUTES.faq}
            className='font-bold text-teal-700 underline-offset-4 hover:text-coral-700 hover:underline'
          >
            {t('faqMore')}
          </AppLink>
        </p>
      </Section>
    </>
  )
}
