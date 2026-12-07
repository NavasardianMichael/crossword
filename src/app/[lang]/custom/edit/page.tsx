import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { pageMetadata } from '@i18n/metadata'
import { ROUTES } from '@constants/routes'
import { CustomMaker } from '@components/custom/CustomMaker'

/** One custom project (`?id=`, read on the device): personal, so never indexed. */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Seo')
  return pageMetadata({ path: ROUTES.customEdit, title: t('customEditTitle'), description: t('customDescription'), noIndex: true })
}

export default function CustomEditPage() {
  return (
    <div className='container-page pt-8 pb-12'>
      <CustomMaker mode='edit' />
    </div>
  )
}
