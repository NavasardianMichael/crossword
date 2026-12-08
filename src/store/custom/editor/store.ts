import { create } from 'zustand'
import { combine } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { customLayoutAPI } from '@api/custom/main'
import { appendSelectors } from '@store/appendSelectors'
import { useAuthStoreBase } from '@store/auth/store'
import { useCustomSyncStoreBase } from '@store/custom/sync/store'
import { checkCustomItems, clampDraft, CUSTOM_DRAFT_ANSWER_LENGTH, CUSTOM_DRAFT_CLUE_LENGTH, isBlankItem, isCustomListReady } from '@constants/custom'
import { CUSTOM_MAX_WORDS } from '@constants/puzzle'
import { trackEvent } from '@helpers/analytics'
import { blankRow, filledRows, hasContent, isVisibleTo, layoutKey, newProject, randomSeed } from '@helpers/custom/project'
import { loadCustomProject, saveCustomProject } from '@helpers/offline/db'
import type { CustomEditorActions, CustomEditorState } from './types'

const initialState: CustomEditorState = { project: null, status: 'idle', saved: false, preview: null, isPending: false, error: null }

/** Typing autosaves this long after the last change, and at once when the page hides. */
const SAVE_DELAY_MS = 400
let saveTimer: ReturnType<typeof setTimeout> | null = null

/** Only the latest layout request may write; an older answer arriving late is dropped. */
let latestBuild = 0

const signedInUser = (): string | null => useAuthStoreBase.getState().user?.id ?? null

/** The project as this device holds it, if whoever is signed in here may see it. */
const loadVisible = async (id: string) => {
  const project = await loadCustomProject(id)
  return project && isVisibleTo(project, signedInUser()) ? project : undefined
}

export const useCustomEditorStoreBase = create<CustomEditorState & CustomEditorActions>()(
  immer(
    combine(initialState, (set, get) => {
      const save = () => {
        saveTimer = null
        const { project } = get()
        if (!project || !hasContent(project)) return
        void saveCustomProject(project).then(() => {
          if (get().project?.id === project.id && !get().saved) {
            set((state) => {
              state.saved = true
            })
          }
          useCustomSyncStoreBase.getState().schedule()
        })
      }

      /** Every edit: stamp it and schedule the autosave. */
      const touched = () => {
        set((state) => {
          if (state.project) state.project.updatedAt = Date.now()
        })
        if (saveTimer) clearTimeout(saveTimer)
        saveTimer = setTimeout(save, SAVE_DELAY_MS)
      }

      const reset = (project: CustomEditorState['project'], status: CustomEditorState['status'], saved: boolean) => {
        if (saveTimer) save()
        latestBuild++
        set((state) => {
          state.project = project
          state.status = status
          state.saved = saved
          state.preview = null
          state.isPending = false
          state.error = null
        })
      }

      const actions: CustomEditorActions = {
        startNew: (lang, start) => {
          reset({ ...newProject(lang, signedInUser()), ...start }, 'ready', false)
          if (start && hasContent(get().project!)) touched()
        },

        open: async (id) => {
          reset(null, 'loading', false)
          let project = await loadVisible(id)
          // Made on another device of the account: it comes with a sync.
          if (!project && signedInUser()) {
            await useCustomSyncStoreBase.getState().sync()
            project = await loadVisible(id)
          }
          // Another project was opened (or started) while this one loaded.
          if (get().status !== 'loading') return
          if (project) reset(project, 'ready', true)
          else reset(null, 'missing', false)
        },

        refresh: async () => {
          const { project, status } = get()
          if (status !== 'ready' || !project) return
          const stored = await loadCustomProject(project.id)
          // A later edit came from another device, and nothing typed here waits to be saved.
          const current = get().project
          if (!stored || !current || current.id !== stored.id || saveTimer) return
          if (stored.updatedAt > current.updatedAt) reset(stored, 'ready', true)
        },

        close: () => reset(null, 'missing', false),

        update: (settings) => {
          set((state) => {
            if (state.project) Object.assign(state.project, settings)
          })
          touched()
        },

        setRow: (id, patch) => {
          set((state) => {
            const row = state.project?.rows.find((each) => each.id === id)
            if (row) Object.assign(row, patch)
          })
          touched()
        },

        addRow: (afterId) => {
          const { project } = get()
          if (!project || project.rows.length >= CUSTOM_MAX_WORDS) return null
          const row = blankRow()
          set((state) => {
            const rows = state.project!.rows
            const at = afterId ? rows.findIndex((each) => each.id === afterId) : -1
            rows.splice(at < 0 ? rows.length : at + 1, 0, row)
          })
          touched()
          return row.id
        },

        removeRow: (id) => {
          set((state) => {
            if (!state.project) return
            state.project.rows = state.project.rows.filter((row) => row.id !== id)
            if (!state.project.rows.length) state.project.rows.push(blankRow())
          })
          touched()
        },

        importRows: (items) => {
          const { project } = get()
          if (!project) return { added: 0, skipped: items.length }
          const room = CUSTOM_MAX_WORDS - project.rows.filter((row) => !isBlankItem(row)).length
          // Cut to the editor's own bounds, as if typed: a spreadsheet cell can hold a page.
          const taken = items.slice(0, Math.max(0, room)).map(({ answer, clue }) => ({
            answer: clampDraft(answer, CUSTOM_DRAFT_ANSWER_LENGTH),
            clue: clampDraft(clue, CUSTOM_DRAFT_CLUE_LENGTH),
          }))
          set((state) => {
            const rows = state.project!.rows
            let next = 0
            for (const row of rows) {
              if (next >= taken.length) break
              if (isBlankItem(row)) Object.assign(row, taken[next++])
            }
            for (; next < taken.length; next++) rows.push({ ...blankRow(), ...taken[next]! })
          })
          touched()
          return { added: taken.length, skipped: items.length - taken.length }
        },

        build: async (shuffle = false) => {
          const { project } = get()
          if (!project) return
          const rows = filledRows(project)
          if (!isCustomListReady(checkCustomItems(rows, project.lang, project.format))) return
          const seed = shuffle || project.seed === null ? randomSeed() : project.seed
          const request = ++latestBuild
          set((state) => {
            state.isPending = true
            state.error = null
          })
          try {
            const result = await customLayoutAPI({ lang: project.lang, format: project.format, seed, items: rows })
            if (request !== latestBuild) return
            set((state) => {
              state.preview = { key: layoutKey(project), rowIds: rows.map((row) => row.id), result }
              if (result.ok && state.project) state.project.seed = result.seed
            })
            if (result.ok) touched()
            trackEvent('custom_layout', { format: project.format, words: rows.length, result: result.ok ? 'ok' : result.reason })
          } catch (error) {
            if (request !== latestBuild) return
            set((state) => {
              state.error = error
            })
          } finally {
            if (request === latestBuild) {
              set((state) => {
                state.isPending = false
              })
            }
          }
        },

        flush: () => {
          if (!saveTimer) return
          clearTimeout(saveTimer)
          save()
        },

        dismissError: () => {
          set((state) => {
            state.error = null
          })
        },
      }
      return actions
    })
  )
)

export const useCustomEditorStore = appendSelectors(useCustomEditorStoreBase)
