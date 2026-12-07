'use client'

import { type KeyboardEvent, useEffect, useRef } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useCustomEditorStore } from '@store/custom/editor/store'
import {
  CUSTOM_DRAFT_ANSWER_LENGTH,
  CUSTOM_DRAFT_CLUE_LENGTH,
  type CustomIssue,
  type CustomListCheck,
  isCustomError,
  maxClueLength,
} from '@constants/custom'
import { CUSTOM_MAX_WORD_LENGTH, CUSTOM_MAX_WORDS, CUSTOM_MIN_WORD_LENGTH, type PuzzleFormat } from '@constants/puzzle'
import { cn } from '@helpers/cn'
import { textDirection } from '@helpers/custom/languages'
import type { CustomRow } from '@helpers/custom/project'
import { Button } from '@components/ui/Button'
import { IconButton } from '@components/ui/IconButton'

/**
 * The creator's words, one row each: the word, its clue, and what is wrong with it, checked as
 * they type with the same rules the API applies. Enter moves from a word to its clue, and from a
 * clue to the next row (adding one at the end). Typed in the puzzle's language and direction.
 */
export const FIELD_CLASS =
  'w-full min-w-0 rounded-control border-2 border-line-strong bg-cream-50 px-3 py-2 text-body text-ink-900 placeholder:text-ink-500 focus:border-ink-900 focus:outline-none'

/** A missing half of a pair is the next thing to type, not a mistake: shown quietly. */
const QUIET: readonly CustomIssue[] = ['clueMissing', 'answerMissing']

type Props = {
  rows: CustomRow[]
  check: CustomListCheck
  lang: string
  format: PuzzleFormat
  /** Row ids to highlight: words that cannot cross the rest, or that the last layout could not fit. */
  flagged: ReadonlyMap<string, 'unconnectable' | 'noFit'>
}

export const WordRows = ({ rows, check, lang, format, flagged }: Props) => {
  const t = useTranslations('Custom')
  const setRow = useCustomEditorStore.use.setRow()
  const addRow = useCustomEditorStore.use.addRow()
  const removeRow = useCustomEditorStore.use.removeRow()
  const listRef = useRef<HTMLOListElement>(null)
  const focusNext = useRef<string | null>(null)
  const dir = textDirection(lang)

  // A row added from the keyboard gets the focus once it is rendered.
  useEffect(() => {
    if (!focusNext.current) return
    listRef.current?.querySelector<HTMLInputElement>(`[data-word="${focusNext.current}"]`)?.focus()
    focusNext.current = null
  }, [rows.length])

  const focusField = (selector: string) => listRef.current?.querySelector<HTMLInputElement>(selector)?.focus()

  const onWordKey = (event: KeyboardEvent<HTMLInputElement>, row: CustomRow) => {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
    event.preventDefault()
    focusField(`[data-clue="${row.id}"]`)
  }

  const onClueKey = (event: KeyboardEvent<HTMLInputElement>, row: CustomRow, index: number) => {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
    event.preventDefault()
    const next = rows[index + 1]
    if (next) focusField(`[data-word="${next.id}"]`)
    else focusNext.current = addRow(row.id)
  }

  const issueText = (issue: CustomIssue): string => {
    if (issue === 'tooShort') return t('issues.tooShort', { min: CUSTOM_MIN_WORD_LENGTH })
    if (issue === 'tooLong') return t('issues.tooLong', { max: CUSTOM_MAX_WORD_LENGTH })
    if (issue === 'clueTooLong') return t(format === 'scanword' ? 'issues.clueTooLongScanword' : 'issues.clueTooLong', { max: maxClueLength(format) })
    return t(`issues.${issue}`)
  }

  return (
    <div>
      <ol ref={listRef} className='flex flex-col gap-1'>
        {rows.map((row, index) => {
          const result = check.rows[index]
          const flag = flagged.get(row.id)
          const issues = result?.issues ?? []
          const hasError = issues.some((issue) => isCustomError(issue) && !QUIET.includes(issue)) || Boolean(flag)
          const describedBy = issues.length || flag ? `row-${row.id}-issues` : undefined
          return (
            <li
              key={row.id}
              className={cn(
                'grid grid-cols-[2rem_minmax(0,1fr)_auto] items-start gap-x-2 gap-y-1.5 rounded-panel border-2 p-1.5 sm:grid-cols-[2rem_minmax(0,13rem)_minmax(0,1fr)_auto]',
                hasError ? 'border-coral-500 bg-coral-100/50' : 'border-transparent'
              )}
            >
              <span className='flex h-11 items-center justify-center font-display font-bold text-ink-500' aria-hidden>
                {index + 1}
              </span>
              <div className='min-w-0'>
                <input
                  data-word={row.id}
                  value={row.answer}
                  onChange={(event) => setRow(row.id, { answer: event.target.value })}
                  onKeyDown={(event) => onWordKey(event, row)}
                  aria-label={t('editor.wordLabel', { number: index + 1 })}
                  aria-invalid={hasError || undefined}
                  aria-describedby={describedBy}
                  placeholder={t('editor.word')}
                  lang={lang}
                  dir={dir}
                  autoComplete='off'
                  autoCapitalize='off'
                  spellCheck={false}
                  maxLength={CUSTOM_DRAFT_ANSWER_LENGTH}
                  className={cn(FIELD_CLASS, 'font-display font-bold placeholder:font-sans placeholder:font-normal')}
                />
                {result && result.cells.length > 0 && (
                  <span className='mt-1 block text-caption text-ink-500'>{t('editor.cells', { count: result.cells.length })}</span>
                )}
              </div>
              <input
                data-clue={row.id}
                value={row.clue}
                onChange={(event) => setRow(row.id, { clue: event.target.value })}
                onKeyDown={(event) => onClueKey(event, row, index)}
                aria-label={t('editor.clueLabel', { number: index + 1 })}
                aria-describedby={describedBy}
                placeholder={t('editor.clue')}
                lang={lang}
                dir={dir}
                autoComplete='off'
                maxLength={CUSTOM_DRAFT_CLUE_LENGTH}
                className={cn(FIELD_CLASS, 'col-span-2 col-start-2 row-start-2 sm:col-span-1 sm:col-start-3 sm:row-start-1')}
              />
              <IconButton
                label={t('editor.removeRow', { number: index + 1 })}
                icon={<Trash2 aria-hidden className='size-5' />}
                onClick={() => removeRow(row.id)}
                className='col-start-3 row-start-1 sm:col-start-4'
              />
              {describedBy && (
                <ul id={describedBy} className='col-span-2 col-start-2 flex flex-col gap-0.5 text-body-sm sm:col-span-3'>
                  {flag && <li className='font-semibold text-coral-700'>{t(`issues.${flag}`)}</li>}
                  {issues.map((issue) => (
                    <li key={issue} className={cn(QUIET.includes(issue) ? 'text-ink-500' : isCustomError(issue) ? 'font-semibold text-coral-700' : 'text-sun-700')}>
                      {issueText(issue)}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ol>
      <Button
        variant='outline'
        size='sm'
        className='mt-3'
        icon={<Plus aria-hidden className='size-4' />}
        disabled={rows.length >= CUSTOM_MAX_WORDS}
        onClick={() => {
          focusNext.current = addRow()
        }}
      >
        {t('editor.addRow')}
      </Button>
    </div>
  )
}
