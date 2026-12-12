'use client'

import { useEffect, useState } from 'react'
import { FilePenLine, Trash2 } from 'lucide-react'
import { useFormatter, useLocale, useTranslations } from 'next-intl'
import { useAuthStore } from '@store/auth/store'
import { useCustomEditorStore } from '@store/custom/editor/store'
import { useCustomSyncStore } from '@store/custom/sync/store'
import { isBlankItem } from '@constants/custom'
import { customEditPath } from '@constants/routes'
import { languageName } from '@helpers/custom/languages'
import type { CustomProject } from '@helpers/custom/project'
import { listCustomProjects, removeCustomProject } from '@helpers/offline/db'
import { AppLink } from '@components/ui/bare/AppLink'
import { Button } from '@components/ui/Button'
import { Dialog } from '@components/ui/Dialog'
import { IconButton } from '@components/ui/IconButton'

/**
 * The creator's projects, most recently edited first; the one open in the maker above is left out.
 * A guest's live on this device; signed in, the account's come from every device (the maker above
 * syncs, and the list reads the device again after every sync). Read after mount (IndexedDB does not
 * exist on the server), so the server render shows nothing here.
 *
 * `standalone` ("My puzzles"): no maker beside it, so the list starts the account's sync itself and
 * shows every project.
 */
export const CustomProjects = ({ className, standalone }: { className?: string; standalone?: boolean }) => {
  const t = useTranslations('Custom.projects')
  const formats = useTranslations('Formats')
  const format = useFormatter()
  const locale = useLocale()
  const openId = useCustomEditorStore((state) => state.project?.id)
  const saved = useCustomEditorStore.use.saved()
  const userId = useAuthStore((state) => state.user?.id ?? null)
  const resolved = useAuthStore.use.isResolved()
  const syncedAt = useCustomSyncStore.use.syncedAt()
  const schedule = useCustomSyncStore.use.schedule()
  const sync = useCustomSyncStore.use.sync()
  const [projects, setProjects] = useState<CustomProject[] | null>(null)
  const [deleting, setDeleting] = useState<CustomProject | null>(null)

  useEffect(() => {
    if (!resolved) return
    let cancelled = false
    void listCustomProjects(userId).then((list) => {
      if (!cancelled) setProjects(list)
    })
    return () => {
      cancelled = true
    }
  }, [saved, resolved, userId, syncedAt])

  useEffect(() => {
    if (standalone && resolved && userId) void sync()
  }, [standalone, resolved, userId, sync])

  const shown = projects?.filter((project) => standalone || project.id !== openId) ?? []
  if (!shown.length) return null

  const titleOf = (project: CustomProject) => project.title.trim() || t('untitled')

  const remove = async () => {
    if (!deleting) return
    await removeCustomProject(deleting.id)
    schedule()
    setProjects((list) => list?.filter((project) => project.id !== deleting.id) ?? null)
    setDeleting(null)
  }

  return (
    <section aria-labelledby='custom-projects-title' className={className}>
      <h2 id='custom-projects-title' className='text-h3 font-extrabold'>
        {t('title')}
      </h2>
      <p className='mb-4 text-body-sm text-ink-700'>{t(userId ? 'hintAccount' : 'hint')}</p>
      <ul className='grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
        {shown.map((project) => (
          <li key={project.id} className='flex items-center gap-2 rounded-panel border-2 border-line-strong bg-white p-3'>
            <AppLink href={customEditPath(project.id)} className='flex min-w-0 flex-1 items-center gap-3 rounded-control p-1 hover:text-coral-700'>
              <FilePenLine aria-hidden className='size-8 shrink-0 text-teal-700' />
              <span className='min-w-0'>
                <span className='block truncate font-display font-bold' lang={project.lang}>
                  {titleOf(project)}
                </span>
                <span className='block truncate text-body-sm text-ink-700'>
                  {t('meta', {
                    words: project.rows.filter((row) => !isBlankItem(row)).length,
                    format: formats(`${project.format}.name`),
                    language: languageName(project.lang, locale),
                  })}
                </span>
                <span className='block text-caption text-ink-500'>
                  {t('edited', { date: format.dateTime(new Date(project.updatedAt), { dateStyle: 'medium' }) })}
                </span>
              </span>
            </AppLink>
            <IconButton label={t('delete', { title: titleOf(project) })} icon={<Trash2 aria-hidden className='size-5' />} onClick={() => setDeleting(project)} />
          </li>
        ))}
      </ul>

      <Dialog
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        title={t('deleteTitle')}
        description={deleting ? t(userId ? 'deleteTextAccount' : 'deleteText', { title: titleOf(deleting) }) : undefined}
        footer={
          <>
            <Button variant='ghost' size='sm' onClick={() => setDeleting(null)}>
              {t('cancel')}
            </Button>
            <Button variant='danger' size='sm' onClick={() => void remove()}>
              {t('confirmDelete')}
            </Button>
          </>
        }
      />
    </section>
  )
}
