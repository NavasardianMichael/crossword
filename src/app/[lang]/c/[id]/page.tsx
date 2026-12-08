import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { pageMetadata } from '@i18n/metadata'
import { ogCustomPuzzleImagePath } from '@constants/app'
import { customPuzzlePath } from '@constants/routes'
import { canonicalLocaleOf, customPuzzleUrl } from '@helpers/custom/published'
import { fetchCustomPuzzle } from '@helpers/serverData'
import { absoluteUrl } from '@helpers/url'
import { customPuzzleSchema } from '@linkedDataSchema/index'
import { CustomPuzzlePage } from '@components/custom/CustomPuzzlePage'
import { MissingPuzzle } from '@components/puzzle/MissingPuzzle'
import { JsonLd } from '@components/seo/JsonLd'

/**
 * A published custom puzzle (`docs/CUSTOM_PLAN.md`). Rendered per request: republishing changes it
 * at the same URL. Unlisted (noindex) unless it is in the gallery (`listed`: public, past the checks,
 * not taken out after reports); a listed one carries `CreativeWork` JSON-LD. It exists in one
 * language: every prefix canonicals to its language's (or English) URL, with no hreflang. A link
 * preview shows its title and size over the blank grid, never a clue or an answer.
 */
type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const puzzle = await fetchCustomPuzzle(id)
  const t = await getTranslations()
  if (!puzzle) return pageMetadata({ path: customPuzzlePath(id), title: t('Play.title'), description: t('Seo.puzzleDescription'), noIndex: true })

  const title = puzzle.title || t(`Formats.${puzzle.format}.name`)
  return pageMetadata({
    path: customPuzzlePath(id),
    title,
    description: t('Seo.customPuzzleDescription', { format: puzzle.format, count: puzzle.words.length }),
    image: { url: ogCustomPuzzleImagePath(puzzle.id, puzzle.version), alt: `${title} — ${t('Common.appName')}` },
    canonicalLocale: canonicalLocaleOf(puzzle.lang),
    noIndex: !puzzle.listed,
  })
}

export default async function CustomPuzzleRoute({ params }: Props) {
  const { id } = await params
  const puzzle = await fetchCustomPuzzle(id)
  if (!puzzle) return <MissingPuzzle />
  const t = await getTranslations()
  return (
    <>
      {puzzle.listed && (
        <JsonLd
          data={customPuzzleSchema({
            url: customPuzzleUrl(puzzle.id, puzzle.lang),
            name: puzzle.title || t(`Formats.${puzzle.format}.name`),
            description: t('Seo.customPuzzleDescription', { format: puzzle.format, count: puzzle.words.length }),
            lang: puzzle.lang,
            genre: puzzle.format === 'scanword' ? 'Scanword' : 'Crossword',
            image: absoluteUrl(ogCustomPuzzleImagePath(puzzle.id, puzzle.version)),
            published: puzzle.publishedAt,
            updated: puzzle.updatedAt,
            siteName: t('Common.appName'),
            siteLocale: canonicalLocaleOf(puzzle.lang),
          })}
        />
      )}
      <CustomPuzzlePage puzzle={puzzle} />
    </>
  )
}
