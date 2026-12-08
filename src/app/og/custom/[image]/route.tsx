import { LOCALES } from '@i18n/config'
import { isLocale } from '@constants/puzzle'
import { renderMakerCard } from '@helpers/socialCard'

/** `/og/custom/en.png`: the custom maker's link preview (its landing, use-case and gallery pages), built once per locale. */
export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ image: `${locale}.png` }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ image: string }> }) {
  const locale = (await params).image.replace(/\.png$/, '')
  if (!isLocale(locale)) return new Response(null, { status: 404 })
  return renderMakerCard(locale)
}
