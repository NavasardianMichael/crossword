import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { pageMetadata } from '@i18n/metadata'
import { customPuzzlePath } from '@constants/routes'
import { canonicalLocaleOf } from '@helpers/custom/published'
import { fetchCustomPuzzle } from '@helpers/serverData'
import { CustomPuzzlePage } from '@components/custom/CustomPuzzlePage'
import { MissingPuzzle } from '@components/puzzle/MissingPuzzle'

/**
 * A published custom puzzle (`docs/CUSTOM_PLAN.md`). Rendered per request: republishing changes it
 * at the same URL. Unlisted (noindex) unless it is in the gallery (`listed`: public, past the checks,
 * not taken out after reports). It exists in one language: every prefix canonicals to its language's (or English) URL, with no hreflang. A link
 * preview shows its title and size, never a clue or an answer.
 */
type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const puzzle = await fetchCustomPuzzle(id)
  const t = await getTranslations()
  if (!puzzle) return pageMetadata({ path: customPuzzlePath(id), title: t('Play.title'), description: t('Seo.puzzleDescription'), noIndex: true })

  return pageMetadata({
    path: customPuzzlePath(id),
    title: puzzle.title || t(`Formats.${puzzle.format}.name`),
    description: t('Seo.customPuzzleDescription', { format: puzzle.format, count: puzzle.words.length }),
    canonicalLocale: canonicalLocaleOf(puzzle.lang),
    noIndex: !puzzle.listed,
  })
}

export default async function CustomPuzzleRoute({ params }: Props) {
  const { id } = await params
  const puzzle = await fetchCustomPuzzle(id)
  return puzzle ? <CustomPuzzlePage puzzle={puzzle} /> : <MissingPuzzle />
}
