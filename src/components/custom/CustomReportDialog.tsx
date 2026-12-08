'use client'

import { useState } from 'react'
import { Radio } from 'antd'
import { useTranslations } from 'next-intl'
import { customReportAPI } from '@api/custom/main'
import { toast } from '@store/toast/store'
import { CUSTOM_REPORT_REASONS, type CustomReportReason } from '@constants/custom'
import { MAX_REPORT_NOTE } from '@constants/puzzle'
import { Button } from '@components/ui/Button'
import { Dialog } from '@components/ui/Dialog'
import { ErrorAlert } from '@components/ui/ErrorAlert'

/**
 * A report of a published custom puzzle, as a whole page (its words are the creator's own, so there is
 * no per-clue report). One per address; two, or one "offensive", take the page out of the gallery and
 * search, and the admin looks at it. The link keeps working. No reason is picked at first, so a quick
 * Send cannot unlist a page with "offensive".
 */
type Props = { open: boolean; onClose: () => void; puzzleId: string }

export const CustomReportDialog = ({ open, onClose, puzzleId }: Props) => {
  const t = useTranslations('Custom.report')
  const shared = useTranslations('Play.report')
  const [reason, setReason] = useState<CustomReportReason | null>(null)
  const [note, setNote] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<unknown>(null)
  const noteText = note.trim()
  const ready = reason !== null && (reason !== 'other' || Boolean(noteText))

  const close = () => {
    setReason(null)
    setNote('')
    setError(null)
    onClose()
  }

  const send = async () => {
    if (!ready || reason === null) return
    setPending(true)
    setError(null)
    try {
      await customReportAPI({ id: puzzleId, reason, note: reason === 'other' ? noteText : undefined })
      toast(t('thanks'), 'success')
      close()
    } catch (caught) {
      setError(caught)
    } finally {
      setPending(false)
    }
  }

  const label = (value: CustomReportReason) => (value === 'offensive' || value === 'other' ? shared(`reasons.${value}`) : t(`reasons.${value}`))

  return (
    <Dialog
      open={open}
      onClose={close}
      title={t('title')}
      pending={pending}
      variant='sheet'
      footer={
        <>
          <Button variant='ghost' size='sm' onClick={close} disabled={pending}>
            {shared('cancel')}
          </Button>
          <Button variant='primary' size='sm' onClick={send} loading={pending} disabled={!ready}>
            {shared('send')}
          </Button>
        </>
      }
    >
      <Radio.Group
        value={reason}
        onChange={(event) => setReason(event.target.value as CustomReportReason)}
        className='flex flex-col gap-3'
        options={CUSTOM_REPORT_REASONS.map((value) => ({ value, label: label(value) }))}
      />
      {reason === 'other' && (
        <label className='mt-4 block'>
          <span className='block font-semibold text-ink-900'>{shared('note')}</span>
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            maxLength={MAX_REPORT_NOTE}
            rows={3}
            required
            placeholder={shared('notePlaceholder')}
            className='mt-2 w-full resize-y rounded-control border-2 border-line-strong bg-cream-50 px-3 py-2 text-body text-ink-900 placeholder:text-ink-500 focus:border-ink-900 focus:outline-none'
          />
        </label>
      )}
      {error ? <ErrorAlert error={error} className='mt-4' /> : null}
    </Dialog>
  )
}
