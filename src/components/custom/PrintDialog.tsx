'use client'

import { useState } from 'react'
import { FileDown } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useBillingStore } from '@store/billing/store'
import { useCustomEditorStore } from '@store/custom/editor/store'
import { useCustomPdf } from '@hooks/useCustomPdf'
import { CUSTOM_ACTION_CREDITS } from '@constants/puzzle'
import { billingRefusal } from '@helpers/billing'
import { type CustomProject, filledRows } from '@helpers/custom/project'
import { PDF_APPEARANCES, type PdfAppearance } from '@helpers/puzzle/pdf'
import { unprintable } from '@helpers/puzzle/pdfText'
import { PaymentRefusalDialog } from '@components/billing/CreditsRefusalDialog'
import { Button } from '@components/ui/Button'
import { Dialog } from '@components/ui/Dialog'
import { ErrorAlert } from '@components/ui/ErrorAlert'
import { SegmentedControl } from '@components/ui/SegmentedControl'
import { Toggle } from '@components/ui/Toggle'

const LOOK_LABEL: Record<PdfAppearance, 'appearanceDefault' | 'appearanceColorful' | 'appearanceMono'> = {
  default: 'appearanceDefault',
  colorful: 'appearanceColorful',
  mono: 'appearanceMono',
}

/**
 * Printing a custom puzzle: the look, the answer key and the word bank (the project's own settings),
 * and what it costs — then the PDF opens in a new tab. A print whose PDF failed is already paid for
 * a few minutes, and says so. Letters of a script no PDF font draws are named, and nothing is charged.
 */
export const PrintDialog = ({ open, onClose, project }: { open: boolean; onClose: () => void; project: CustomProject }) => {
  const t = useTranslations('Custom.print')
  const pdf = useTranslations('Play.pdf')
  const extras = useTranslations('Custom.extras')
  const billing = useTranslations('Billing')
  const update = useCustomEditorStore.use.update()
  const status = useBillingStore.use.status()
  const [appearance, setAppearance] = useState<PdfAppearance>('default')
  const { print, pending, error, dismissError, heldFor } = useCustomPdf()

  const rows = filledRows(project)
  const missing = unprintable([project.title, project.instructions, ...rows.flatMap((row) => [row.answer, row.clue])])
  const paid = heldFor(project) !== undefined
  const refused = billingRefusal(error)

  const confirm = async () => {
    // Refused for credits: the refusal dialog takes over.
    if ((await print(project, appearance)) !== 'failed') onClose()
  }

  const cost = paid
    ? t('retryFree')
    : `${t('cost', { count: CUSTOM_ACTION_CREDITS })}${
        status ? ` · ${CUSTOM_ACTION_CREDITS <= status.freeCredits ? billing('freeNow') : billing('youHave', { count: status.credits + status.freeCredits })}` : ''
      }`

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        title={pdf('title')}
        description={t('description')}
        variant='sheet'
        pending={pending}
        footer={
          <>
            <Button variant='ghost' size='sm' onClick={onClose} disabled={pending}>
              {pdf('cancel')}
            </Button>
            <Button
              variant='primary'
              size='sm'
              onClick={confirm}
              loading={pending}
              disabled={missing.length > 0}
              icon={<FileDown aria-hidden className='size-4' />}
            >
              {pdf('confirm')}
            </Button>
          </>
        }
      >
        <div className='flex flex-col gap-5'>
          <div>
            <p className='mb-3 font-display text-h3 font-bold'>{pdf('appearance')}</p>
            <SegmentedControl
              label={pdf('appearance')}
              value={appearance}
              onChange={setAppearance}
              options={PDF_APPEARANCES.map((value) => ({ value, label: pdf(LOOK_LABEL[value]) }))}
              size='sm'
              block
            />
          </div>
          <Toggle label={extras('answerKey')} description={extras('answerKeyHint')} checked={project.answerKey} onChange={(answerKey) => update({ answerKey })} />
          <Toggle label={extras('wordBank')} description={extras('wordBankHint')} checked={project.wordBank} onChange={(wordBank) => update({ wordBank })} />
          {missing.length > 0 ? (
            <p className='rounded-control border-2 border-coral-500 bg-coral-100/50 p-3 text-body-sm font-semibold text-coral-700'>
              {t('unsupported', { letters: missing.slice(0, 12).join(' ') })}
            </p>
          ) : (
            <p className='rounded-control border-2 border-line-subtle bg-sun-100 p-3 text-center text-body-sm font-bold'>{cost}</p>
          )}
        </div>
        {error && !refused ? <ErrorAlert error={error} message={pdf('failed')} onRetry={confirm} className='mt-4' /> : null}
      </Dialog>
      <PaymentRefusalDialog error={error} onClose={dismissError} price={CUSTOM_ACTION_CREDITS} subject='print' />
    </>
  )
}
