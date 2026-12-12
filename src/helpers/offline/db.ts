import { type DBSchema, type IDBPDatabase, openDB } from 'idb'
import { IDB_NAME, IDB_VERSION, SAVED_PUZZLES_LIMIT } from '@constants/app'
import type { Direction, PuzzleFormat, PuzzleView } from '@constants/puzzle'
import { type CustomProject, isVisibleTo, normalizeProject } from '@helpers/custom/project'
import { reportError } from '@helpers/reportError'

/**
 * The device's own storage, so a started puzzle survives reloads and plays offline:
 * - `puzzles` — every puzzle the device received, keyed by id;
 * - `progress` — the player's letters, marks, cursor and clock per puzzle;
 * - `queue` — no longer read or written: it held prefetched puzzles, and every puzzle is now paid
 *   for when built, so none is built before it is asked for. Kept in the schema of existing databases;
 * - `customProjects` — the custom maker's projects (`docs/CUSTOM_PLAN.md`), keyed by id.
 *
 * Every accessor fails soft: IndexedDB can be missing (old browsers, some private modes) and
 * the game must still run online without it.
 */
export type PuzzleStatus = 'playing' | 'solved'

/** What "My puzzles" shows of a published custom puzzle being solved: its page is not kept on the device. */
export type CustomGameSummary = { title: string; lang: string; format: PuzzleFormat; letters: number }

export type Progress = {
  puzzleId: string
  entries: string[]
  marks: number[]
  cursor: { cell: number; dir: Direction }
  elapsedMs: number
  status: PuzzleStatus
  checks: number
  reveals: number
  revealedWordIds: number[]
  /** A custom puzzle's version: progress on an older one starts over. */
  version?: number
  /** A custom puzzle's (`puzzleId` `c:<id>`): enough to list it under "My puzzles". */
  custom?: CustomGameSummary
  updatedAt: number
}

export type QueuedPuzzle = { key: string; puzzle: PuzzleView; queuedAt: number }

interface CrosswordDB extends DBSchema {
  puzzles: { key: string; value: PuzzleView & { savedAt: number } }
  progress: { key: string; value: Progress; indexes: { updatedAt: number } }
  queue: { key: string; value: QueuedPuzzle }
  customProjects: { key: string; value: CustomProject; indexes: { updatedAt: number } }
}

let dbPromise: Promise<IDBPDatabase<CrosswordDB>> | null = null

/**
 * One connection, opened again whenever it is lost: Safari can close it under the page
 * (`terminated`), and a failed open must not leave every later save failing too.
 */
const getDb = (): Promise<IDBPDatabase<CrosswordDB>> | null => {
  if (typeof indexedDB === 'undefined') return null
  dbPromise ??= openDB<CrosswordDB>(IDB_NAME, IDB_VERSION, {
    // Per version, so a database from an older version gains only what it lacks.
    upgrade(db, oldVersion) {
      if (oldVersion < 1) {
        db.createObjectStore('puzzles', { keyPath: 'id' })
        db.createObjectStore('progress', { keyPath: 'puzzleId' }).createIndex('updatedAt', 'updatedAt')
        db.createObjectStore('queue', { keyPath: 'key' })
      }
      if (oldVersion < 2) {
        db.createObjectStore('customProjects', { keyPath: 'id' }).createIndex('updatedAt', 'updatedAt')
      }
    },
    // Another tab opens a newer version: step aside, or its upgrade waits for this tab to close.
    blocking() {
      const closing = dbPromise
      dbPromise = null
      void closing?.then((db) => db.close())
    },
    terminated() {
      dbPromise = null
    },
  }).catch((error: unknown) => {
    dbPromise = null
    throw error
  })
  return dbPromise
}

const soft = async <T>(context: string, run: (db: IDBPDatabase<CrosswordDB>) => Promise<T>, fallback: T): Promise<T> => {
  try {
    const db = await getDb()
    return db ? await run(db) : fallback
  } catch (error) {
    reportError(error, `idb:${context}`, { silent: true })
    return fallback
  }
}

export const savePuzzle = (puzzle: PuzzleView) =>
  soft('savePuzzle', (db) => db.put('puzzles', { ...puzzle, savedAt: Date.now() }).then(() => undefined), undefined)

export const loadPuzzle = (id: string) => soft('loadPuzzle', (db) => db.get('puzzles', id), undefined)

export const saveProgress = (progress: Progress) =>
  soft('saveProgress', (db) => db.put('progress', progress).then(() => undefined), undefined)

export const loadProgress = (id: string) => soft('loadProgress', (db) => db.get('progress', id), undefined)

export type SavedGame = { puzzle: PuzzleView; progress: Progress | undefined }

/** Games received or played after `since` (epoch ms), oldest first; prunes nothing. */
export const listGamesSince = (since: number) =>
  soft(
    'listSince',
    async (db) => {
      const puzzles = await db.getAll('puzzles')
      const progress = new Map((await db.getAll('progress')).map((each) => [each.puzzleId, each]))
      return puzzles
        .map((puzzle) => ({ puzzle, progress: progress.get(puzzle.id), at: progress.get(puzzle.id)?.updatedAt ?? puzzle.savedAt }))
        .filter(({ at }) => at > since)
        .sort((a, b) => a.at - b.at)
        .map(({ puzzle, progress: saved }): SavedGame => ({ puzzle, progress: saved }))
    },
    [] as SavedGame[]
  )

/** Published custom puzzles started on this device and not solved, most recently played first. */
export const listCustomGames = () =>
  soft(
    'listCustom',
    async (db) =>
      (await db.getAll('progress'))
        .filter((progress) => progress.puzzleId.startsWith('c:') && progress.custom && progress.status === 'playing')
        .sort((a, b) => b.updatedAt - a.updatedAt),
    [] as Progress[]
  )

/** Most recently played first, and prunes the rest beyond `SAVED_PUZZLES_LIMIT`. */
export const listSavedGames = () =>
  soft(
    'listSaved',
    async (db) => {
      const puzzles = await db.getAll('puzzles')
      const progress = new Map((await db.getAll('progress')).map((each) => [each.puzzleId, each]))
      const games = puzzles
        .map((puzzle) => ({ puzzle, progress: progress.get(puzzle.id), at: progress.get(puzzle.id)?.updatedAt ?? puzzle.savedAt }))
        .sort((a, b) => b.at - a.at)
      for (const { puzzle } of games.slice(SAVED_PUZZLES_LIMIT)) {
        await db.delete('puzzles', puzzle.id)
        await db.delete('progress', puzzle.id)
      }
      return games.slice(0, SAVED_PUZZLES_LIMIT).map(({ puzzle, progress: saved }): SavedGame => ({ puzzle, progress: saved }))
    },
    [] as SavedGame[]
  )

/**
 * The editor's autosave. What the sync owns (`account`, `syncedAt`) is kept from the stored copy, so
 * an editor holding an older copy never undoes it; a deletion waiting to go up is undone (the
 * project is open, so it is wanted).
 */
export const saveCustomProject = (project: CustomProject) =>
  soft(
    'saveCustomProject',
    async (db) => {
      const tx = db.transaction('customProjects', 'readwrite')
      const stored = await tx.store.get(project.id)
      await tx.store.put({
        ...project,
        account: stored?.account ?? project.account ?? null,
        syncedAt: stored?.syncedAt ?? project.syncedAt ?? null,
        deletedAt: null,
      })
      await tx.done
    },
    undefined
  )

export const loadCustomProject = (id: string) =>
  soft('loadCustomProject', async (db) => {
    const project = await db.get('customProjects', id)
    return project && normalizeProject(project)
  }, undefined)

/** Deletes a project here; one the account holds is kept hidden until the deletion reaches it. */
export const removeCustomProject = (id: string) =>
  soft(
    'removeCustomProject',
    async (db) => {
      const tx = db.transaction('customProjects', 'readwrite')
      const stored = await tx.store.get(id)
      if (stored?.syncedAt !== null && stored?.syncedAt !== undefined) await tx.store.put({ ...stored, deletedAt: Date.now() })
      else if (stored) await tx.store.delete(id)
      await tx.done
    },
    undefined
  )

/** The projects `userId` (null: signed out) sees here, most recently edited first. Never pruned: they are the creator's own work. */
export const listCustomProjects = (userId: string | null) =>
  soft(
    'listCustomProjects',
    async (db) =>
      (await db.getAllFromIndex('customProjects', 'updatedAt'))
        .reverse()
        .filter((project) => isVisibleTo(project, userId))
        .map(normalizeProject),
    [] as CustomProject[]
  )

/** Every project on the device, hidden ones and deletions included: what the sync compares. */
export const listEveryCustomProject = () =>
  soft('listEveryCustomProject', async (db) => (await db.getAll('customProjects')).map(normalizeProject), [] as CustomProject[])

/**
 * Writes `project` only if the stored copy is still the one the caller read (`expected`: its
 * `updatedAt`, or null for none): an edit saved meanwhile is never overwritten. Whether it wrote.
 */
export const replaceCustomProject = (project: CustomProject, expected: number | null) =>
  soft(
    'replaceCustomProject',
    async (db) => {
      const tx = db.transaction('customProjects', 'readwrite')
      const stored = await tx.store.get(project.id)
      const written = (stored?.updatedAt ?? null) === expected
      if (written) await tx.store.put(project)
      await tx.done
      return written
    },
    false
  )

/** The account holds the edit of `updatedAt`: recorded on the stored copy, whatever was edited since. */
export const markCustomProjectSynced = (id: string, account: string, updatedAt: number) =>
  soft(
    'markCustomProjectSynced',
    async (db) => {
      const tx = db.transaction('customProjects', 'readwrite')
      const stored = await tx.store.get(id)
      if (stored) await tx.store.put({ ...stored, account, syncedAt: updatedAt })
      await tx.done
    },
    undefined
  )

/** Drops the stored copy if it is still the one the caller read (`updatedAt`) or a deletion. */
export const dropCustomProject = (id: string, updatedAt: number) =>
  soft(
    'dropCustomProject',
    async (db) => {
      const tx = db.transaction('customProjects', 'readwrite')
      const stored = await tx.store.get(id)
      if (stored && (stored.deletedAt || stored.updatedAt === updatedAt)) await tx.store.delete(id)
      await tx.done
    },
    undefined
  )
