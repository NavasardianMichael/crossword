import { prisma } from '../src/lib/prisma.js'
import { isPuzzleId } from '../src/lib/request.js'
import { reviewListing } from '../src/services/customListing.js'

/**
 * The admin's look at a reported custom page (`docs/CUSTOM_PLAN.md`, phase 6): the mail that says a
 * page was unlisted names this script. Prints the page, its words and clues, and every report.
 *
 *   pnpm --filter crossword-server exec tsx prisma/custom-review.ts <id>            # look
 *   pnpm --filter crossword-server exec tsx prisma/custom-review.ts <id> --relist   # reports resolved, back in the gallery if it passes the checks
 *   pnpm --filter crossword-server exec tsx prisma/custom-review.ts <id> --unlist   # reports resolved, kept out for good
 *
 * Either decision resolves the open reports, so they stop counting; new reports count again.
 */
const args = process.argv.slice(2)
const id = args.find((arg) => !arg.startsWith('--'))
const relist = args.includes('--relist')
const unlist = args.includes('--unlist')

if (!isPuzzleId(id) || (relist && unlist)) {
  console.error('Usage: tsx prisma/custom-review.ts <puzzle id> [--relist | --unlist]')
  process.exit(1)
}

const puzzle = await prisma.customPuzzle.findUnique({ where: { id }, include: { reports: { orderBy: { createdAt: 'asc' } } } })
if (!puzzle) {
  console.error(`No custom puzzle ${id}`)
  process.exit(1)
}

type Data = { title: string; instructions: string; completionMessage: string; words: { clue: string; row: number; col: number; dir: string; length: number }[]; solution: string[]; width: number }
const data = puzzle.data as Data
const answerOf = (word: Data['words'][number]) =>
  Array.from({ length: word.length }, (_, at) => data.solution[word.row * data.width + word.col + (word.dir === 'across' ? at : at * data.width)] ?? '').join('')

console.log(`${id} · ${puzzle.lang} · ${puzzle.format} · version ${puzzle.version} · owner ${puzzle.ownerHolder}`)
console.log(`public ${puzzle.isPublic} · listed ${puzzle.indexedAt?.toISOString() ?? 'no'} · unlisted ${puzzle.unlistedAt?.toISOString() ?? 'no'}`)
console.log(`title: ${data.title || '(none)'}`)
if (data.instructions) console.log(`instructions: ${data.instructions}`)
if (data.completionMessage) console.log(`completion message: ${data.completionMessage}`)
for (const word of data.words) console.log(`  ${answerOf(word)} — ${word.clue}`)
console.log(`reports (${puzzle.reports.length}):`)
for (const report of puzzle.reports) {
  console.log(`  ${report.createdAt.toISOString()} ${report.reason}${report.note ? `: ${report.note}` : ''}${report.resolvedAt ? ' (resolved)' : ''}`)
}

if (relist || unlist) {
  await prisma.customReport.updateMany({ where: { puzzleId: id, resolvedAt: null }, data: { resolvedAt: new Date() } })
  await prisma.customPuzzle.update({ where: { id }, data: relist ? { unlistedAt: null } : { unlistedAt: new Date(), indexedAt: null } })
  const checks = await reviewListing(id)
  console.log(relist ? `Relisted: ${checks?.listed ? 'in the gallery' : 'out of it until it passes the checks'}.` : 'Kept unlisted.')
}
await prisma.$disconnect()
