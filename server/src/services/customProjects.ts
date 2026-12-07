import { Prisma } from '@prisma/client'
import { CUSTOM_MAX_PROJECTS, type CustomItem, type CustomProjectRecord, type CustomProjectSaveResult, type CustomProjectStamp, type CustomPublishedRef } from '../lib/custom.js'
import { prisma } from '../lib/prisma.js'

/**
 * A signed-in creator's projects (`docs/CUSTOM_PLAN.md`, phase 5): the editor's drafts, kept so every
 * device of the account has them. The device is the source: it sends what changed and asks for what
 * it lacks (`store/custom/sync`); the latest edit wins, by the device's own `updatedAt`. Guests keep
 * theirs in the browser, and send them up the first time that browser is signed in.
 */

type StoredProject = Prisma.CustomProjectGetPayload<object>

const toRecord = (project: StoredProject): CustomProjectRecord => ({
  id: project.id,
  title: project.title,
  instructions: project.instructions,
  lang: project.lang,
  format: project.format,
  items: project.items as CustomItem[],
  wordBank: project.wordBank,
  answerKey: project.answerKey,
  helpAllowed: project.helpAllowed,
  completionMessage: project.completionMessage,
  seed: project.seed,
  published: (project.published as CustomPublishedRef | null) ?? null,
  createdAt: project.createdAt.getTime(),
  updatedAt: project.editedAt.getTime(),
})

/** Every project of the account, by id and last edit: the device compares, then asks for what it lacks. */
export const projectStamps = async (userId: string): Promise<CustomProjectStamp[]> => {
  const rows = await prisma.customProject.findMany({ where: { userId }, select: { id: true, editedAt: true } })
  return rows.map(({ id, editedAt }) => ({ id, updatedAt: editedAt.getTime() }))
}

/** These projects in full (unknown ids are left out). */
export const projectRecords = async (userId: string, ids: readonly string[]): Promise<CustomProjectRecord[]> => {
  const rows = await prisma.customProject.findMany({ where: { userId, id: { in: [...ids] } } })
  return rows.map(toRecord)
}

const columnsOf = (record: CustomProjectRecord) => ({
  title: record.title,
  instructions: record.instructions,
  lang: record.lang,
  format: record.format,
  items: record.items,
  wordBank: record.wordBank,
  answerKey: record.answerKey,
  helpAllowed: record.helpAllowed,
  completionMessage: record.completionMessage,
  seed: record.seed,
  editedAt: new Date(record.updatedAt),
})

const isUniqueViolation = (error: unknown) => (error as { code?: string }).code === 'P2002'

/**
 * One project from a device. It replaces the account's copy unless that copy was edited later
 * (`newer`, sent back so the device takes it); a new one is refused at `CUSTOM_MAX_PROJECTS` (`full`).
 * The replace is one conditional update, so two devices sending at once cannot let the older edit win.
 */
const saveProject = async (userId: string, record: CustomProjectRecord): Promise<CustomProjectSaveResult> => {
  const { id } = record
  const columns = columnsOf(record)
  const published = record.published ?? Prisma.DbNull

  const { count } = await prisma.customProject.updateMany({
    where: { userId, id, editedAt: { lte: columns.editedAt } },
    data: { ...columns, published },
  })
  if (count) return { id, status: 'kept' }

  const held = await prisma.customProject.findUnique({ where: { userId_id: { userId, id } } })
  if (held) return { id, status: 'newer', project: toRecord(held) }

  if ((await prisma.customProject.count({ where: { userId } })) >= CUSTOM_MAX_PROJECTS) return { id, status: 'full' }
  try {
    await prisma.customProject.create({ data: { userId, id, ...columns, published, createdAt: new Date(record.createdAt) } })
    return { id, status: 'kept' }
  } catch (error) {
    // Another request created it meanwhile: compare again.
    if (!isUniqueViolation(error)) throw error
    return saveProject(userId, record)
  }
}

/** Projects edited on a device, and projects deleted there; answers for each project sent. */
export const saveProjects = async (userId: string, records: readonly CustomProjectRecord[], deleted: readonly string[]): Promise<CustomProjectSaveResult[]> => {
  if (deleted.length) await prisma.customProject.deleteMany({ where: { userId, id: { in: [...deleted] } } })
  const results: CustomProjectSaveResult[] = []
  for (const record of records) results.push(await saveProject(userId, record))
  return results
}
