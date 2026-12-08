import { DEFAULT_LOCALE } from '@i18n/config'
import { fetchCustomPuzzle } from '@helpers/serverData'
import { renderCustomPuzzleCard, renderSiteCard } from '@helpers/socialCard'

/**
 * `/og/c/<id>-<version>.png`: a published custom puzzle's link preview — its title over the blank
 * grid, never a clue or an answer. The version is in the name (a republish changes the page, not
 * its URL), so one version's card may be kept for good; a version that is no longer live, or an
 * unknown id, gets the live card or the site's, briefly.
 */
const IMAGE = /^([0-9A-Za-z]{10})-(\d{1,6})\.png$/

export async function GET(_request: Request, { params }: { params: Promise<{ image: string }> }) {
  const match = IMAGE.exec((await params).image)
  const puzzle = match ? await fetchCustomPuzzle(match[1]!) : null
  if (!puzzle) return renderSiteCard(DEFAULT_LOCALE, { headers: { 'Cache-Control': 'public, max-age=300' } })
  const live = puzzle.version === Number(match![2])
  return renderCustomPuzzleCard(puzzle, {
    headers: { 'Cache-Control': live ? 'public, max-age=31536000, immutable' : 'public, max-age=300' },
  })
}
