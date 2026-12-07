'use client'

import { useMemo, useState } from 'react'
import { useTranslations } from 'next-intl'
import { useCustomEditorStore } from '@store/custom/editor/store'
import { toast } from '@store/toast/store'
import { CUSTOM_MAX_WORDS } from '@constants/puzzle'
import { looksLikeHeader, parsePasted, tableToItems } from '@helpers/custom/importRows'
import { textDirection } from '@helpers/custom/languages'
import { Button } from '@components/ui/Button'
import { Dialog } from '@components/ui/Dialog'
import { Toggle } from '@components/ui/Toggle'
import { FIELD_CLASS } from './WordRows'

/**
 * Many words at once: pasted text (one pair per line) or an uploaded table. A preview lists what
 * was understood and which lines were skipped before anything joins the list. Rows go in as typed;
 * the editor's checks judge them there.
 */
export type ImportSource = { kind: 'paste' } | { kind: 'file'; name: string; rows: string[][] }

type Props = { source: ImportSource | null; lang: string; onClose: () => void }

/** How many parsed rows the preview shows before "and N more". */
const PREVIEW_ROWS = 8

export const ImportDialog = ({ source, lang, onClose }: Props) => {
  const t = useTranslations('Custom.import')
  const importRows = useCustomEditorStore.use.importRows()
  // Fresh for each import: the maker mounts a new dialog (`key`) every time one starts.
  const [text, setText] = useState('')
  const [hasHeader, setHasHeader] = useState(() => (source?.kind === 'file' ? looksLikeHeader(source.rows) : false))
  const dir = textDirection(lang)

  const parsed = useMemo(() => {
    if (!source) return { items: [], rejected: [] }
    return source.kind === 'file' ? tableToItems(source.rows, hasHeader) : parsePasted(text)
  }, [source, text, hasHeader])

  const add = () => {
    const { added, skipped } = importRows(parsed.items)
    toast([t('added', { count: added }), skipped ? t('skipped', { count: skipped, max: CUSTOM_MAX_WORDS }) : ''].filter(Boolean).join(' '), skipped ? 'info' : 'success')
    onClose()
  }

  return (
    <Dialog
      open={source !== null}
      onClose={onClose}
      variant='sheet'
      size='lg'
      title={source?.kind === 'file' ? t('fileTitle', { file: source.name }) : t('pasteTitle')}
      description={source?.kind === 'file' ? undefined : t('pasteHelp')}
      footer={
        <>
          <Button variant='ghost' size='sm' onClick={onClose}>
            {t('cancel')}
          </Button>
          <Button size='sm' onClick={add} disabled={!parsed.items.length}>
            {t('add', { count: parsed.items.length })}
          </Button>
        </>
      }
    >
      {source?.kind === 'paste' && (
        <label className='block'>
          <span className='sr-only'>{t('pasteLabel')}</span>
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={8}
            lang={lang}
            dir={dir}
            spellCheck={false}
            placeholder={t('pastePlaceholder')}
            className={FIELD_CLASS}
            // The dialog opens to paste into.
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus
          />
        </label>
      )}
      {source?.kind === 'file' && <Toggle checked={hasHeader} onChange={setHasHeader} label={t('header')} className='mb-2' />}

      <p className='mt-4 font-semibold text-ink-900' aria-live='polite'>
        {t('found', { count: parsed.items.length })}
      </p>
      {parsed.items.length > 0 && (
        <ul className='mt-2 flex flex-col divide-y divide-line-subtle rounded-control border-2 border-line-subtle bg-white' lang={lang} dir={dir}>
          {parsed.items.slice(0, PREVIEW_ROWS).map((item, index) => (
            <li key={index} className='flex gap-3 px-3 py-1.5 text-body-sm'>
              <span className='shrink-0 font-display font-bold'>{item.answer}</span>
              <span className='min-w-0 truncate text-ink-700'>{item.clue || '—'}</span>
            </li>
          ))}
          {parsed.items.length > PREVIEW_ROWS && (
            <li className='px-3 py-1.5 text-body-sm text-ink-500'>{t('more', { count: parsed.items.length - PREVIEW_ROWS })}</li>
          )}
        </ul>
      )}
      {parsed.rejected.length > 0 && (
        <div className='mt-4'>
          <p className='text-body-sm font-semibold text-coral-700'>{t('rejected', { count: parsed.rejected.length })}</p>
          <ul className='mt-1 flex flex-col gap-0.5 text-body-sm text-ink-700'>
            {parsed.rejected.slice(0, PREVIEW_ROWS).map(({ line, text: rejectedText }) => (
              <li key={line} className='truncate'>
                <span className='font-semibold'>{t('line', { line })}</span> <span lang={lang}>{rejectedText}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Dialog>
  )
}
