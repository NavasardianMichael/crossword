import { create } from 'zustand'
import { combine } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { customProjectRecordsAPI, customProjectStampsAPI, saveCustomProjectsAPI } from '@api/custom/main'
import { appendSelectors } from '@store/appendSelectors'
import { useAuthStoreBase } from '@store/auth/store'
import { CUSTOM_SYNC_BATCH, CUSTOM_SYNC_DELETES, type CustomProjectRecord } from '@constants/custom'
import { type CustomProject, fromRecord, needsSync, toRecord } from '@helpers/custom/project'
import {
  dropCustomProject,
  listEveryCustomProject,
  markCustomProjectSynced,
  replaceCustomProject,
} from '@helpers/offline/db'
import { reportError } from '@helpers/reportError'
import type { CustomSyncActions, CustomSyncState } from './types'

/**
 * A signed-in creator's projects on every device (`docs/CUSTOM_PLAN.md`, phase 5). The device is the
 * source: it compares its projects with the account's list (`GET /custom/projects`), takes what it
 * lacks or holds older, and sends what it changed (`POST /custom/projects`). The latest edit wins, by
 * `updatedAt`. Every write here is conditional on the stored copy (`replaceCustomProject`), so an edit
 * saved meanwhile is never lost; it simply goes up next time. A failed sync moves nothing forward.
 *
 * Projects of another account on this device are never sent, taken over or shown. A guest's projects
 * go to the first account signed in here, as the games played as a guest do (`store/puzzle/plays`).
 */
const PUSH_DELAY_MS = 4_000

let timer: ReturnType<typeof setTimeout> | undefined
let running: Promise<void> | null = null
let queued: 'push' | 'full' | null = null

const chunks = <T>(items: readonly T[], size: number): T[][] =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, index) => items.slice(index * size, (index + 1) * size))

/** The account's copy of a project, taken here unless this device's copy is as new or newer. */
const adopt = async (record: CustomProjectRecord, mine: CustomProject | undefined, userId: string) => {
  // Another account's project with the same id, or one deleted here: never mixed in.
  if ((mine?.account && mine.account !== userId) || mine?.deletedAt) return
  if (mine && mine.updatedAt >= record.updatedAt) {
    if (mine.updatedAt === record.updatedAt) await markCustomProjectSynced(mine.id, userId, record.updatedAt)
    return
  }
  await replaceCustomProject(fromRecord(record, userId), mine?.updatedAt ?? null)
}

const pull = async (userId: string) => {
  const local = new Map((await listEveryCustomProject()).map((project) => [project.id, project]))
  const stamps = await customProjectStampsAPI()
  const held = new Map(stamps.map(({ id, updatedAt }) => [id, updatedAt]))

  // Deleted on another device: synced here, unchanged since, and gone from the account.
  for (const project of local.values()) {
    if (project.account !== userId || project.syncedAt === null || project.syncedAt === undefined || project.deletedAt || held.has(project.id)) continue
    if (project.updatedAt === project.syncedAt) await dropCustomProject(project.id, project.updatedAt)
  }

  const wanted: string[] = []
  for (const { id, updatedAt } of stamps) {
    const mine = local.get(id)
    if (!mine) wanted.push(id)
    else if (mine.updatedAt === updatedAt && mine.syncedAt !== updatedAt && (!mine.account || mine.account === userId))
      await markCustomProjectSynced(id, userId, updatedAt)
    else if (mine.updatedAt < updatedAt) wanted.push(id)
  }
  for (const ids of chunks(wanted, CUSTOM_SYNC_BATCH)) {
    for (const record of await customProjectRecordsAPI({ ids })) await adopt(record, local.get(record.id), userId)
  }
}

const push = async (userId: string) => {
  const projects = await listEveryCustomProject()
  const edited = projects.filter((project) => needsSync(project, userId))
  const deleted = projects.filter((project) => project.deletedAt && project.account === userId)
  const rounds = Math.max(Math.ceil(edited.length / CUSTOM_SYNC_BATCH), Math.ceil(deleted.length / CUSTOM_SYNC_DELETES))

  for (let round = 0; round < rounds; round++) {
    const sent = edited.slice(round * CUSTOM_SYNC_BATCH, (round + 1) * CUSTOM_SYNC_BATCH)
    const gone = deleted.slice(round * CUSTOM_SYNC_DELETES, (round + 1) * CUSTOM_SYNC_DELETES)
    const results = await saveCustomProjectsAPI({ projects: sent.map(toRecord), deleted: gone.map(({ id }) => id) })
    for (const project of gone) await dropCustomProject(project.id, project.updatedAt)
    const byId = new Map(sent.map((project) => [project.id, project]))
    for (const result of results) {
      const project = byId.get(result.id)
      if (!project) continue
      if (result.status === 'kept') await markCustomProjectSynced(project.id, userId, project.updatedAt)
      else if (result.status === 'newer') await adopt(result.project, project, userId)
      // `full`: the account holds as many as it keeps; this one stays on the device.
    }
  }
}

const run = async (full: boolean): Promise<boolean> => {
  const userId = useAuthStoreBase.getState().user?.id
  if (!userId) return false
  try {
    if (full) await pull(userId)
    await push(userId)
    return true
  } catch (error) {
    reportError(error, 'custom:sync', { silent: true })
    return false
  }
}

export const useCustomSyncStoreBase = create<CustomSyncState & CustomSyncActions>()(
  immer(
    combine({ syncedAt: null } as CustomSyncState, (set) => {
      /** One sync at a time; a call during one runs after it (a full one if any call asked for it). */
      const start = (full: boolean): Promise<void> => {
        clearTimeout(timer)
        if (running) {
          queued = full || queued === 'full' ? 'full' : 'push'
          return running
        }
        running = (async () => {
          let next: 'push' | 'full' | null = full ? 'full' : 'push'
          while (next) {
            queued = null
            if (await run(next === 'full')) {
              set((state) => {
                state.syncedAt = Date.now()
              })
            }
            next = queued
          }
        })().finally(() => {
          running = null
        })
        return running
      }

      return {
        sync: () => start(true),
        push: () => start(false),
        schedule: () => {
          clearTimeout(timer)
          timer = setTimeout(() => void start(false), PUSH_DELAY_MS)
        },
      } satisfies CustomSyncActions
    })
  )
)

export const useCustomSyncStore = appendSelectors(useCustomSyncStoreBase)
