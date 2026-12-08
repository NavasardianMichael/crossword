'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { ClipboardPaste, Grid3x3, LayoutGrid, Upload } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useAuthStore } from '@store/auth/store'
import { useCustomEditorStore } from '@store/custom/editor/store'
import { useCustomSyncStore } from '@store/custom/sync/store'
import { toast } from '@store/toast/store'
import { getPathname } from '@i18n/navigation'
import { checkCustomItems, isBlankItem, isCustomListReady, unconnectable } from '@constants/custom'
import { CUSTOM_MAX_WORDS, CUSTOM_MIN_WORDS, FORMATS } from '@constants/puzzle'
import { type CustomUseCase, ROUTES } from '@constants/routes'
import { cn } from '@helpers/cn'
import { CUSTOM_PRESETS, presetFields } from '@helpers/custom/presets'
import { layoutKey } from '@helpers/custom/project'
import { readSpreadsheet, SPREADSHEET_ACCEPT, SpreadsheetError } from '@helpers/custom/spreadsheet'
import { ButtonLink } from '@components/ui/bare/AppLink'
import { Button } from '@components/ui/Button'
import { Spinner } from '@components/ui/Spinner'
import { ExtrasPanel } from './ExtrasPanel'
import { ImportDialog, type ImportSource } from './ImportDialog'
import { LanguagePicker } from './LanguagePicker'
import { PreviewPanel } from './PreviewPanel'
import { WordRows } from './WordRows'

/**
 * The custom crossword maker (`docs/CUSTOM_PLAN.md`): the creator's own words and clues, in any
 * language, laid out as a classic crossword or a scanword. `new` (the landing page) starts a fresh
 * project, kept once something is typed, and moves the address to that project's own page without
 * reloading; `edit` opens the project named by `?id=` (read from `window.location`, so the page
 * stays static). Everything autosaves to this device and, signed in, syncs to the account: a sync
 * runs when the maker opens, a later edit from another device replaces the open project when
 * nothing typed here waits, and signing out closes an account's project. Hidden when printing.
 * On a use-case page, `preset` sets a new project's defaults (`helpers/custom/presets.ts`).
 */
type Props = { mode: 'new' | 'edit'; preset?: CustomUseCase }

const FORMAT_ICONS = { classic: Grid3x3, scanword: LayoutGrid } as const

export const CustomMaker = ({ mode, preset }: Props) => {
  const t = useTranslations('Custom')
  const formats = useTranslations('Formats')
  const locale = useLocale()
  const project = useCustomEditorStore.use.project()
  const status = useCustomEditorStore.use.status()
  const saved = useCustomEditorStore.use.saved()
  const preview = useCustomEditorStore.use.preview()
  const startNew = useCustomEditorStore.use.startNew()
  const open = useCustomEditorStore.use.open()
  const update = useCustomEditorStore.use.update()
  const flush = useCustomEditorStore.use.flush()
  const refresh = useCustomEditorStore.use.refresh()
  const close = useCustomEditorStore.use.close()
  const userId = useAuthStore((state) => state.user?.id ?? null)
  const resolved = useAuthStore.use.isResolved()
  const syncedAt = useCustomSyncStore.use.syncedAt()
  const sync = useCustomSyncStore.use.sync()
  const push = useCustomSyncStore.use.push()
  const [importing, setImporting] = useState<ImportSource | null>(null)
  // A new dialog per import, so it starts from this source's own defaults.
  const [importCount, setImportCount] = useState(0)
  const startImport = (source: ImportSource) => {
    setImportCount((count) => count + 1)
    setImporting(source)
  }
  const fileInput = useRef<HTMLInputElement>(null)
  const languageId = useId()

  // Once per page, when the session is known (whose projects may show here): the language switch
  // keeps the project (and its own language).
  const started = useRef(false)
  useEffect(() => {
    if (!resolved || started.current) return
    started.current = true
    const id = mode === 'edit' ? new URLSearchParams(window.location.search).get('id') : null
    if (id) void open(id)
    else startNew(locale, presetFields(preset))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolved])

  // The first save on the landing page gives the project its own address, so a reload finds it.
  const projectId = project?.id
  useEffect(() => {
    if (mode !== 'new' || !saved || !projectId) return
    window.history.replaceState(window.history.state, '', getPathname({ href: { pathname: ROUTES.customEdit, query: { id: projectId } }, locale }))
  }, [mode, saved, projectId, locale])

  useEffect(() => {
    if (resolved && userId) void sync()
  }, [resolved, userId, sync])

  useEffect(() => {
    if (syncedAt) void refresh()
  }, [syncedAt, refresh])

  // Signed out (or another account signed in): an account's project is no longer shown here.
  const account = project?.account
  useEffect(() => {
    if (!resolved || !account || account === userId) return
    if (mode === 'new') startNew(locale, presetFields(preset))
    else close()
  }, [resolved, account, userId, mode, locale, preset, startNew, close])

  useEffect(() => {
    const save = () => {
      flush()
      void push()
    }
    const onHide = () => {
      if (document.visibilityState === 'hidden') save()
    }
    document.addEventListener('visibilitychange', onHide)
    window.addEventListener('pagehide', save)
    return () => {
      document.removeEventListener('visibilitychange', onHide)
      window.removeEventListener('pagehide', save)
      flush()
    }
  }, [flush, push])

  const check = useMemo(() => (project ? checkCustomItems(project.rows, project.lang, project.format) : null), [project])

  if (status === 'missing') {
    return (
      <div className='panel flex flex-col items-start gap-4 p-6'>
        <p className='text-ink-700'>{t(userId ? 'projects.missingAccount' : 'projects.missing')}</p>
        <ButtonLink href={ROUTES.custom}>{t('projects.startNew')}</ButtonLink>
      </div>
    )
  }
  if (!project || !check) {
    return (
      <div className='flex min-h-60 items-center justify-center'>
        <Spinner />
      </div>
    )
  }

  const ready = isCustomListReady(check)
  const filled = project.rows.flatMap((row, index) => (isBlankItem(row) ? [] : [{ row, index }]))
  // Checked here first: a word that shares no letter with the rest can never be placed.
  const outside = ready ? unconnectable(filled.map(({ index }) => check.rows[index]!.cells)).map((at) => filled[at]!.row.id) : []

  const flagged = new Map<string, 'unconnectable' | 'noFit'>(outside.map((id) => [id, 'unconnectable']))
  const failure = preview && !preview.result.ok && preview.key === layoutKey(project) ? preview.result : null
  const leftOut: string[] = []
  if (failure) {
    for (const word of failure.words) {
      const id = preview!.rowIds[word]
      const row = project.rows.find((each) => each.id === id)
      if (!id || !row) continue
      flagged.set(id, failure.reason)
      leftOut.push(row.answer.trim())
    }
  }

  const onFile = async (file: File | undefined) => {
    if (!file) return
    try {
      startImport({ kind: 'file', name: file.name, rows: await readSpreadsheet(file) })
    } catch (error) {
      toast(t(`import.${error instanceof SpreadsheetError ? error.kind : 'unreadable'}`), 'error')
    } finally {
      if (fileInput.current) fileInput.current.value = ''
    }
  }

  return (
    <div className='flex flex-col gap-6 print:hidden'>
      {mode === 'edit' && (
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <h1 className='text-h2 font-extrabold text-ink-900'>{project.title.trim() || t('projects.untitled')}</h1>
          <ButtonLink href={ROUTES.custom} variant='outline' size='sm'>
            {t('editor.new')}
          </ButtonLink>
        </div>
      )}

      <div className='grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start'>
        <div className='flex flex-col gap-6'>
          <section className='panel grid gap-5 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-1 xl:grid-cols-2'>
            <div>
              <label htmlFor={languageId} className='mb-1.5 block font-semibold text-ink-900'>
                {t('editor.language')}
              </label>
              <LanguagePicker id={languageId} value={project.lang} onChange={(lang) => update({ lang })} />
              <p className='mt-1 text-body-sm text-ink-500'>{t(preset && CUSTOM_PRESETS[preset].learning ? 'editor.languageHintLearning' : 'editor.languageHint')}</p>
            </div>
            <fieldset>
              <legend className='mb-1.5 font-semibold text-ink-900'>{t('editor.format')}</legend>
              <div className='grid grid-cols-2 gap-2'>
                {FORMATS.map((format) => {
                  const Icon = FORMAT_ICONS[format]
                  const selected = project.format === format
                  return (
                    <label
                      key={format}
                      className={cn(
                        'flex min-h-11 cursor-pointer items-center gap-2 rounded-control border-2 px-3 py-2 font-bold transition-all has-focus-visible:ring-4 has-focus-visible:ring-sky-300',
                        selected ? 'border-ink-900 bg-sun-100 shadow-chunky' : 'border-line-strong bg-white hover:border-ink-300'
                      )}
                    >
                      <input type='radio' name='custom-format' value={format} checked={selected} onChange={() => update({ format })} className='sr-only' />
                      <Icon aria-hidden className='size-5 shrink-0' />
                      <span className='min-w-0'>{formats(`${format}.name`)}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
          </section>

          <section aria-labelledby='custom-words-title' className='panel p-3 sm:p-4'>
            <div className='flex flex-wrap items-end justify-between gap-3 px-2 pt-2 pb-3'>
              <div>
                <h2 id='custom-words-title' className='font-display text-h3 font-bold'>
                  {t('editor.wordsTitle')}
                </h2>
                <p className='text-body-sm text-ink-700'>{t('editor.wordsHint', { min: CUSTOM_MIN_WORDS, max: CUSTOM_MAX_WORDS })}</p>
              </div>
              <div className='flex flex-wrap gap-2'>
                <Button variant='outline' size='sm' icon={<ClipboardPaste aria-hidden className='size-4' />} onClick={() => startImport({ kind: 'paste' })}>
                  {t('editor.paste')}
                </Button>
                <Button variant='outline' size='sm' icon={<Upload aria-hidden className='size-4' />} onClick={() => fileInput.current?.click()}>
                  {t('editor.upload')}
                </Button>
                <input
                  ref={fileInput}
                  type='file'
                  accept={SPREADSHEET_ACCEPT}
                  className='sr-only'
                  tabIndex={-1}
                  aria-hidden
                  onChange={(event) => void onFile(event.target.files?.[0])}
                />
              </div>
            </div>
            <WordRows rows={project.rows} check={check} lang={project.lang} format={project.format} flagged={flagged} />
            <p className={cn('px-2 pt-3 text-body-sm', check.countIssue ? 'font-semibold text-coral-700' : 'text-ink-500')} aria-live='polite'>
              {check.countIssue === 'tooFew'
                ? t('issues.tooFew', { count: CUSTOM_MIN_WORDS - check.count })
                : check.countIssue === 'tooMany'
                  ? t('issues.tooMany', { max: CUSTOM_MAX_WORDS, count: check.count - CUSTOM_MAX_WORDS })
                  : t('editor.count', { count: check.count })}
              {saved && <span className='ms-2 font-normal text-ink-500'>· {t('editor.saved')}</span>}
            </p>
          </section>

          <ExtrasPanel key={project.id} project={project} promptMessage={Boolean(preset && CUSTOM_PRESETS[preset].promptMessage)} />
        </div>

        <div className='lg:sticky lg:top-24'>
          <PreviewPanel project={project} ready={ready} unconnectable={outside.length} leftOut={leftOut} />
        </div>
      </div>

      <ImportDialog key={importCount} source={importing} lang={project.lang} onClose={() => setImporting(null)} />
    </div>
  )
}
