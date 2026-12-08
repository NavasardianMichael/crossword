import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { currentLocale, pageMetadata } from '@i18n/metadata'
import { ROUTES } from '@constants/routes'
import { fetchCustomGallery } from '@helpers/serverData'
import { CustomGallery } from '@components/custom/CustomGallery'

/** New puzzles join as they pass the checks: re-read every ten minutes. */
export const revalidate = 600

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Seo')
  return pageMetadata({ path: ROUTES.customGallery, title: t('customGalleryTitle'), description: t('customGalleryDescription') })
}

export default async function CustomGalleryPage() {
  const locale = await currentLocale()
  return <CustomGallery locale={locale} gallery={await fetchCustomGallery(locale)} />
}
