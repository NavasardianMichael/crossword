import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { currentLocale, pageMetadata } from '@i18n/metadata'
import { ogMakerImagePath } from '@constants/app'
import { CONTENT_UPDATED_AT } from '@constants/legal'
import { ROUTES } from '@constants/routes'
import { customPuzzleUrl } from '@helpers/custom/published'
import { fetchCustomGallery } from '@helpers/serverData'
import { breadcrumbSchema, customGallerySchema } from '@linkedDataSchema/index'
import { CustomGallery } from '@components/custom/CustomGallery'
import { JsonLd } from '@components/seo/JsonLd'

/** New puzzles join as they pass the checks: re-read every ten minutes. */
export const revalidate = 600

export async function generateMetadata(): Promise<Metadata> {
  const locale = await currentLocale()
  const t = await getTranslations('Seo')
  return pageMetadata({
    path: ROUTES.customGallery,
    title: t('customGalleryTitle'),
    description: t('customGalleryDescription'),
    image: { url: ogMakerImagePath(locale), alt: t('ogMakerAlt') },
  })
}

export default async function CustomGalleryPage() {
  const locale = await currentLocale()
  const t = await getTranslations()
  const gallery = await fetchCustomGallery(locale)
  const items = [...gallery.here, ...gallery.other].map((item) => ({
    name: item.title || t(`Formats.${item.format}.name`),
    url: customPuzzleUrl(item.id, item.lang),
  }))
  const page = {
    locale,
    name: t('Seo.customGalleryTitle'),
    description: t('Seo.customGalleryDescription'),
    path: ROUTES.customGallery,
    dateModified: CONTENT_UPDATED_AT,
  }
  return (
    <>
      <JsonLd data={customGallerySchema(page, items)} />
      <JsonLd
        data={breadcrumbSchema(locale, [
          { name: t('Nav.home'), path: ROUTES.home },
          { name: t('Nav.create'), path: ROUTES.custom },
          { name: t('Nav.gallery'), path: ROUTES.customGallery },
        ])}
      />
      <CustomGallery locale={locale} gallery={gallery} />
    </>
  )
}
