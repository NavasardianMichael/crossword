import { attempt, deliver } from './adminMail.js'
import { holderOf } from './billing.js'
import { config } from '../config.js'
import { tagLocale } from '../lib/alphabet.js'
import {
  CUSTOM_LISTING_MIN_SOLVES,
  CUSTOM_LISTING_MIN_WORDS,
  CUSTOM_UNLIST_REPORTS,
  type CustomGalleryItem,
  type CustomGalleryView,
  type CustomListingView,
  type CustomPuzzleView,
  type CustomReportReason,
  type CustomSitemapEntry,
} from '../lib/custom.js'
import type { Payer } from '../lib/payer.js'
import { prisma } from '../lib/prisma.js'
import type { Locale } from '../lib/puzzle.js'
import { HttpError } from '../middleware/error.js'

/**
 * The gallery and its moderation (`docs/CUSTOM_PLAN.md`, phase 6). A published page is unlisted
 * (noindex) unless its signed-in creator made it public and it passes the checks: enough words,
 * solves of its live version from different devices, a verified email, no open reports. Then it is
 * `indexedAt`: in the gallery, the sitemap and search engines. Reports take it out: one open report
 * until the admin looks, and two (or one `offensive`) unlist it for good (`unlistedAt`) and mail the
 * admin; the link keeps working either way.
 */

type StoredWords = { words: unknown[]; title: string }

const notFound = () => new HttpError(404, 'Puzzle not found', 404)
const notOwner = () => new HttpError(403, 'Not your puzzle', 403)

const userIdOf = (ownerHolder: string): string | null => (ownerHolder.startsWith('user:') ? ownerHolder.slice('user:'.length) : null)

/** Everything the checks read about one page, or null. */
const checksOf = async (id: string) => {
  const puzzle = await prisma.customPuzzle.findUnique({
    where: { id },
    select: { ownerHolder: true, version: true, data: true, isPublic: true, indexedAt: true, unlistedAt: true },
  })
  if (!puzzle) return null
  const userId = userIdOf(puzzle.ownerHolder)
  const [solves, openReports, owner] = await Promise.all([
    // One row per device per version: the live version's rows are its distinct devices.
    prisma.customSolve.count({ where: { puzzleId: id, version: puzzle.version } }),
    prisma.customReport.count({ where: { puzzleId: id, resolvedAt: null } }),
    userId ? prisma.user.findUnique({ where: { id: userId }, select: { emailVerifiedAt: true } }) : null,
  ])
  const words = (puzzle.data as StoredWords).words.length
  const verified = Boolean(owner?.emailVerifiedAt)
  const passes =
    puzzle.isPublic && !puzzle.unlistedAt && verified && words >= CUSTOM_LISTING_MIN_WORDS && solves >= CUSTOM_LISTING_MIN_SOLVES && openReports === 0
  return { puzzle, words, solves, openReports, verified, passes }
}

/**
 * Lists or unlists a page by the checks, after anything that can change them: a publish, a solve, the
 * creator's toggle, a report, the admin. Returns the checks it read (null: no such page).
 */
export const reviewListing = async (id: string) => {
  const checks = await checksOf(id)
  if (!checks) return null
  const { puzzle, passes } = checks
  if (passes && !puzzle.indexedAt) await prisma.customPuzzle.update({ where: { id }, data: { indexedAt: new Date() } })
  if (!passes && puzzle.indexedAt) await prisma.customPuzzle.update({ where: { id }, data: { indexedAt: null } })
  return { ...checks, listed: passes }
}

/** After a solve: only a public page that is not listed yet can change. */
export const reviewAfterSolve = async (id: string): Promise<void> => {
  const puzzle = await prisma.customPuzzle.findUnique({ where: { id }, select: { isPublic: true, indexedAt: true, unlistedAt: true } })
  if (puzzle?.isPublic && !puzzle.indexedAt && !puzzle.unlistedAt) await reviewListing(id)
}

const toListingView = (checks: NonNullable<Awaited<ReturnType<typeof reviewListing>>>): CustomListingView => ({
  isPublic: checks.puzzle.isPublic,
  listed: checks.listed,
  unlisted: Boolean(checks.puzzle.unlistedAt),
  words: checks.words,
  solves: checks.solves,
  verified: checks.verified,
  openReports: checks.openReports,
})

/** The creator's view of a page's listing. Only the account that owns it may read it. */
export const customListing = async (payer: Payer, id: string): Promise<CustomListingView> => {
  const owner = await prisma.customPuzzle.findUnique({ where: { id }, select: { ownerHolder: true } })
  if (!owner) throw notFound()
  if (owner.ownerHolder !== holderOf(payer) || !('userId' in payer)) throw notOwner()
  return toListingView((await reviewListing(id))!)
}

/** The creator's toggle (free): public or not. Only a signed-in creator's own page. */
export const setCustomPublic = async (payer: Payer, id: string, isPublic: boolean): Promise<CustomListingView> => {
  const { count } = await prisma.customPuzzle.updateMany({ where: { id, ownerHolder: holderOf(payer) }, data: { isPublic } })
  if (!count) {
    if (!(await prisma.customPuzzle.findUnique({ where: { id }, select: { id: true } }))) throw notFound()
    throw notOwner()
  }
  return toListingView((await reviewListing(id))!)
}

// --- Reports ----------------------------------------------------------------------------------

const notifyUnlisted = (id: string, title: string, lang: string, reports: { reason: string; note: string | null }[]) =>
  attempt(`custom unlisted (${id})`, () =>
    deliver({
      subject: `Custom puzzle unlisted after reports: ${title || id}`,
      body: [
        `The published crossword ${id} was taken out of the gallery and search after reports. Its link still works.`,
        `Look at it, then relist or keep it unlisted: pnpm --filter crossword-server exec tsx prisma/custom-review.ts ${id} [--relist]`,
      ].join('\n\n'),
      details: {
        page: `${config.corsOrigin}/${tagLocale(lang) ?? 'en'}/c/${id}`,
        title: title || '(untitled)',
        language: lang,
        ...Object.fromEntries(reports.map((report, index) => [`report ${index + 1}`, report.note ? `${report.reason}: ${report.note}` : report.reason])),
      },
    })
  )

/**
 * A report of a published page, one per address (`reporterKey`); a second from the same address is
 * a no-op. Any open report keeps the page out of the gallery until the admin looks; two, or one
 * `offensive`, unlist it and mail the admin. False when there is no such page.
 */
export const reportCustom = async (id: string, reporterKey: string, reason: CustomReportReason, note: string | null): Promise<boolean> => {
  const puzzle = await prisma.customPuzzle.findUnique({ where: { id }, select: { unlistedAt: true, data: true, lang: true } })
  if (!puzzle) return false
  const created = await prisma.customReport.createMany({ data: [{ puzzleId: id, reporterKey, reason, note }], skipDuplicates: true })
  if (!created.count) return true
  await prisma.customPuzzle.update({ where: { id }, data: { reportCount: { increment: 1 } } })

  const open = await prisma.customReport.findMany({ where: { puzzleId: id, resolvedAt: null }, select: { reason: true, note: true }, orderBy: { createdAt: 'asc' } })
  const unlist = !puzzle.unlistedAt && (reason === 'offensive' || open.length >= CUSTOM_UNLIST_REPORTS)
  if (unlist) {
    // Conditional, so two reports at once unlist (and mail) once.
    const { count } = await prisma.customPuzzle.updateMany({ where: { id, unlistedAt: null }, data: { unlistedAt: new Date(), indexedAt: null } })
    if (count) void notifyUnlisted(id, (puzzle.data as StoredWords).title, puzzle.lang, open)
  } else {
    await reviewListing(id)
  }
  return true
}

// --- The gallery and the sitemap --------------------------------------------------------------

/** Read for one gallery page: enough to fill both sections while the gallery is young. */
const GALLERY_SCAN = 400
const GALLERY_HERE = 60
const GALLERY_OTHER = 24

/** Listed pages, newest first, the page language's first (`locale`: the canonical prefix they live under). */
export const customGallery = async (locale: Locale): Promise<CustomGalleryView> => {
  const rows = await prisma.customPuzzle.findMany({
    where: { indexedAt: { not: null } },
    orderBy: { indexedAt: 'desc' },
    take: GALLERY_SCAN,
    select: { id: true, lang: true, format: true, data: true, solveCount: true, indexedAt: true },
  })
  const items = rows.map(
    (row): CustomGalleryItem => ({
      id: row.id,
      title: (row.data as StoredWords).title,
      lang: row.lang,
      format: row.format,
      words: (row.data as StoredWords).words.length,
      solveCount: row.solveCount,
      listedAt: row.indexedAt!.toISOString(),
    })
  )
  const isHere = (item: CustomGalleryItem) => (tagLocale(item.lang) ?? 'en') === locale
  return { here: items.filter(isHere).slice(0, GALLERY_HERE), other: items.filter((item) => !isHere(item)).slice(0, GALLERY_OTHER) }
}

/** The most puzzles one sitemap lists; the newest when there are more. */
const SITEMAP_LIMIT = 5000

export const customSitemap = async (): Promise<CustomSitemapEntry[]> => {
  const rows = await prisma.customPuzzle.findMany({
    where: { indexedAt: { not: null } },
    orderBy: { indexedAt: 'desc' },
    take: SITEMAP_LIMIT,
    select: { id: true, lang: true, updatedAt: true },
  })
  return rows.map(({ id, lang, updatedAt }) => ({ id, lang, updatedAt: updatedAt.toISOString() }))
}

/** Whether a page's view says it is listed: indexed and not unlisted. */
export const isListed = (puzzle: { indexedAt: Date | null; unlistedAt: Date | null }): CustomPuzzleView['listed'] =>
  Boolean(puzzle.indexedAt && !puzzle.unlistedAt)
