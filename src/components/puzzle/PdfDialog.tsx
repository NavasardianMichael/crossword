'use client'

import { useState } from 'react'
import { FileDown } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useBillingStore } from '@store/billing/store'
import { usePoolPuzzle } from '@store/puzzle/play/store'
import { type PdfOptions, usePuzzlePdf } from '@hooks/usePuzzlePdf'
import { DAILY_PRINT_CREDITS } from '@constants/puzzle'
import { billingRefusal } from '@helpers/billing'
import { PDF_APPEARANCES, type PdfAppearance } from '@helpers/puzzle/pdf'
import { PaymentRefusalDialog } from '@components/billing/CreditsRefusalDialog'
import { Button } from '@components/ui/Button'
import { Dialog } from '@components/ui/Dialog'
import { ErrorAlert } from '@components/ui/ErrorAlert'
import { SegmentedControl } from '@components/ui/SegmentedControl'
import { Toggle } from '@components/ui/Toggle'

const BLANK: PdfOptions = { letters: false, answers: false, appearance: 'default' }

const LOOK_LABEL: Record<PdfAppearance, 'appearanceDefault' | 'appearanceColorful' | 'appearanceMono'> = {
  default: 'appearanceDefault',
  colorful: 'appearanceColorful',
  mono: 'appearanceMono',
}

/**
 * What goes in the PDF — the light-purple grid, a colourful one, or black and white; the
 * player's letters and an answer key on request — then the file opens in a new tab. A daily
 * crossword's PDF is paid (`DAILY_PRINT_CREDITS`), so its price shows, in the maker's print wording.
 */
export const PdfDialog = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const t = useTranslations('Play.pdf')
  const print = useTranslations('Custom.print')
  const billing = useTranslations('Billing')
  const puzzle = usePoolPuzzle()
  const status = useBillingStore.use.status()
  const [options, setOptions] = useState<PdfOptions>(BLANK)
  const { openPdf, pending, error, dismissError, heldReceipt } = usePuzzlePdf()
  const refused = billingRefusal(error)
  const set = (key: 'letters' | 'answers') => (value: boolean) => setOptions((current) => ({ ...current, [key]: value }))

  const pdf = async () => {
    // Refused for credits: the refusal dialog takes over.
    if ((await openPdf(options)) !== 'failed') onClose()
  }

  const cost = !puzzle?.daily
    ? null
    : heldReceipt() !== undefined
      ? print('retryFree')
      : `${print('cost', { count: DAILY_PRINT_CREDITS })}${
          status ? ` · ${DAILY_PRINT_CREDITS <= status.freeCredits ? billing('freeNow') : billing('youHave', { count: status.credits + status.freeCredits })}` : ''
        }`

  return (
    <>
    <Dialog
      open={open}
      onClose={onClose}
      title={t('title')}
      description={t('description')}
      variant='sheet'
      pending={pending}
      footer={
        <>
          <Button variant='ghost' size='sm' onClick={onClose} disabled={pending}>
            {t('cancel')}
          </Button>
          <Button variant='primary' size='sm' onClick={pdf} loading={pending} icon={<FileDown aria-hidden className='size-4' />}>
            {t('confirm')}
          </Button>
        </>
      }
    >
      <div className='flex flex-col gap-5'>
        <div>
          <p className='mb-3 font-display text-h3 font-bold'>{t('appearance')}</p>
          <SegmentedControl
            label={t('appearance')}
            value={options.appearance}
            onChange={(appearance) => setOptions((current) => ({ ...current, appearance }))}
            options={PDF_APPEARANCES.map((value) => ({ value, label: t(LOOK_LABEL[value]) }))}
            size='sm'
            block
          />
        </div>
        <Toggle label={t('letters')} description={t('lettersHint')} checked={options.letters} onChange={set('letters')} />
        <Toggle label={t('answers')} description={t('answersHint')} checked={options.answers} onChange={set('answers')} />
        {cost ? <p className='rounded-control border-2 border-line-subtle bg-sun-100 p-3 text-center text-body-sm font-bold'>{cost}</p> : null}
      </div>
      {error && !refused ? <ErrorAlert error={error} message={t('failed')} onRetry={pdf} className='mt-4' /> : null}
    </Dialog>
    <PaymentRefusalDialog error={error} onClose={dismissError} price={DAILY_PRINT_CREDITS} subject='print' />
    </>
  )
}
