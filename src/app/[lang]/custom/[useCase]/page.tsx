import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { currentLocale, pageMetadata } from '@i18n/metadata'
import { ogMakerImagePath } from '@constants/app'
import { CONTENT_UPDATED_AT } from '@constants/legal'
import { CUSTOM_USE_CASES, customUseCasePath, isCustomUseCase, ROUTES } from '@constants/routes'
import { customSample } from '@content/customSamples/index'
import { breadcrumbSchema, howToSchema, makerSchema } from '@linkedDataSchema/index'
import { CustomHowSteps, customSteps } from '@components/custom/CustomHowSteps'
import { CustomMaker } from '@components/custom/CustomMaker'
import { CustomSample } from '@components/custom/CustomSample'
import { CustomUseCaseLinks } from '@components/custom/CustomUseCaseLinks'
import { FaqSection } from '@components/marketing/FaqSection'
import { Hero } from '@components/marketing/Hero'
import { JsonLd } from '@components/seo/JsonLd'
import { ButtonLink } from '@components/ui/bare/AppLink'
import { Section } from '@components/ui/layout/Section'

/**
 * A use-case page of the maker (`/[lang]/custom/teachers`, `docs/CUSTOM_PLAN.md`): the maker with
 * its preset (`helpers/custom/presets.ts`), copy of its own, a sample written for this language
 * (`content/customSamples`) and its FAQ. Indexed in every language, like the landing.
 */
type Props = { params: Promise<{ useCase: string }> }

const MAKER_ID = 'maker'
const WHY_COUNT = 3
const FAQ_COUNT = 4

export const dynamicParams = false

export function generateStaticParams() {
  return CUSTOM_USE_CASES.map((useCase) => ({ useCase }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { useCase } = await params
  if (!isCustomUseCase(useCase)) return {}
  const locale = await currentLocale()
  const t = await getTranslations(`CustomUseCases.${useCase}`)
  const seo = await getTranslations('Seo')
  return pageMetadata({
    path: customUseCasePath(useCase),
    title: t('metaTitle'),
    description: t('metaDescription'),
    image: { url: ogMakerImagePath(locale), alt: seo('ogMakerAlt') },
  })
}

export default async function CustomUseCasePage({ params }: Props) {
  const { useCase } = await params
  if (!isCustomUseCase(useCase)) notFound()
  const locale = await currentLocale()
  const t = await getTranslations(`CustomUseCases.${useCase}`)
  const custom = await getTranslations('Custom')
  const nav = await getTranslations('Nav')
  const appName = (await getTranslations('Common'))('appName')
  const sample = await customSample(locale, useCase)
  const steps = await customSteps()
  const page = { locale, name: t('metaTitle'), description: t('metaDescription'), path: customUseCasePath(useCase), dateModified: CONTENT_UPDATED_AT }

  return (
    <>
      <JsonLd data={makerSchema(page, { siteName: appName, features: steps.map(({ title }) => title) })} />
      <JsonLd data={howToSchema(page, steps)} />
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: nav('home'), path: ROUTES.home },
          { name: nav('create'), path: ROUTES.custom },
          { name: t('cardTitle'), path: customUseCasePath(useCase) },
        ])}
      />
      <Hero namespace={`CustomUseCases.${useCase}.hero`} />
      <div id={MAKER_ID} className='container-page scroll-mt-24 pb-6'>
        <CustomMaker mode='new' preset={useCase} />
      </div>

      {sample && (
        <Section id='sample' title={t('sampleTitle')} subtitle={t('sampleText')}>
          <CustomSample useCase={useCase} sample={sample.sample} seed={sample.seed} grid={sample.grid} makerId={MAKER_ID} />
        </Section>
      )}

      <Section id='why' title={t('whyTitle')}>
        <ul className='grid gap-4 md:grid-cols-3'>
          {Array.from({ length: WHY_COUNT }, (_, index) => (
            <li key={index} className='panel flex flex-col gap-2 p-5'>
              <h3 className='font-display text-h3 font-bold text-ink-900'>{t(`why${index + 1}Title`)}</h3>
              <p className='text-ink-700'>{t(`why${index + 1}`)}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id='how' title={custom('how.title')}>
        <CustomHowSteps />
      </Section>

      <Section id='faq' title={custom('faqTitle')} align='center'>
        <FaqSection namespace={`CustomUseCases.${useCase}`} count={FAQ_COUNT} />
      </Section>

      <Section id='more' title={custom('useCases.moreTitle')}>
        <CustomUseCaseLinks except={useCase} />
        <div className='mt-8 flex flex-wrap justify-center gap-3'>
          <ButtonLink href={ROUTES.custom} variant='outline'>
            {custom('useCases.toMaker')}
          </ButtonLink>
          <ButtonLink href={ROUTES.customGallery} variant='outline'>
            {custom('gallery.cta')}
          </ButtonLink>
        </div>
      </Section>
    </>
  )
}
