'use client'

import { useState } from 'react'
import { Globe } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useAuthStore } from '@store/auth/store'
import { useBillingStore } from '@store/billing/store'
import { useCustomEditorStore } from '@store/custom/editor/store'
import { useCustomPublish } from '@hooks/useCustomPublish'
import { RETURN_TO_QUERY } from '@constants/auth'
import { CUSTOM_LISTING_MIN_WORDS } from '@constants/custom'
import { CUSTOM_ACTION_CREDITS } from '@constants/puzzle'
import { customEditPath, ROUTES } from '@constants/routes'
import { billingRefusal } from '@helpers/billing'
import type { CustomProject } from '@helpers/custom/project'
import { PaymentRefusalDialog } from '@components/billing/CreditsRefusalDialog'
import { AppLink } from '@components/ui/bare/AppLink'
import { Button } from '@components/ui/Button'
import { Dialog } from '@components/ui/Dialog'
import { ErrorAlert } from '@components/ui/ErrorAlert'
import { Toggle } from '@components/ui/Toggle'

/**
 * Publishing a custom puzzle as a page anyone with the link can solve: help for solvers and the
 * word bank (the project's own settings), the note that answers travel with the page, and the
 * price. Published before, it updates the same link and says that solvers part-way through start
 * over. A guest, or a list too short for the gallery, hears the gallery's rules here, before paying.
 * `onPublished` gets the page's id once it is live.
 */
type Props = { open: boolean; onClose: () => void; project: CustomProject; onPublished: (id: string) => void }

export const PublishDialog = ({ open, onClose, project, onPublished }: Props) => {
  const t = useTranslations('Custom.publish')
  const extras = useTranslations('Custom.extras')
  const billing = useTranslations('Billing')
  const listing = useTranslations('Custom.listing')
  const signedIn = useAuthStore((state) => state.user !== null)
  const update = useCustomEditorStore.use.update()
  const status = useBillingStore.use.status()
  const { publish, pending, error, dismissError } = useCustomPublish()
  const [notYours, setNotYours] = useState(false)
  const republish = Boolean(project.published)
  const refused = billingRefusal(error)
  const short = project.rows.filter((row) => row.answer.trim()).length < CUSTOM_LISTING_MIN_WORDS

  const confirm = async () => {
    const outcome = await publish(project)
    if (outcome === 'notYours') return setNotYours(true)
    if (outcome === 'failed') return
    // Refused for credits: the refusal dialog takes over.
    onClose()
    if (outcome === 'done') onPublished(useCustomEditorStore.getState().project?.published?.id ?? '')
  }

  const close = () => {
    setNotYours(false)
    onClose()
  }

  const cost = `${t('cost', { count: CUSTOM_ACTION_CREDITS })}${
    status ? ` · ${CUSTOM_ACTION_CREDITS <= status.freeCredits ? billing('freeNow') : billing('youHave', { count: status.credits + status.freeCredits })}` : ''
  }`

  return (
    <>
      <Dialog
        open={open}
        onClose={close}
        title={republish ? t('titleAgain') : t('title')}
        description={republish ? t('descriptionAgain') : t('description')}
        variant='sheet'
        pending={pending}
        footer={
          <>
            <Button variant='ghost' size='sm' onClick={close} disabled={pending}>
              {t('cancel')}
            </Button>
            <Button variant='primary' size='sm' onClick={confirm} loading={pending} icon={<Globe aria-hidden className='size-4' />}>
              {republish ? t('confirmAgain') : t('confirm')}
            </Button>
          </>
        }
      >
        <div className='flex flex-col gap-5'>
          {notYours ? (
            <p role='status' className='rounded-control border-2 border-sun-500 bg-sun-100 p-3 text-body-sm font-semibold text-ink-900'>
              {t('notYours')}
            </p>
          ) : null}
          <Toggle label={extras('help')} description={t('helpHint')} checked={project.helpAllowed} onChange={(helpAllowed) => update({ helpAllowed })} />
          <Toggle label={extras('wordBank')} description={extras('wordBankHint')} checked={project.wordBank} onChange={(wordBank) => update({ wordBank })} />
          <p className='text-body-sm text-ink-700'>{t('visible')}</p>
          {!signedIn || short ? (
            <p className='text-body-sm text-ink-700'>
              {signedIn ? null : (
                <>
                  {listing('signIn')}{' '}
                  <AppLink
                    href={{ pathname: ROUTES.signIn, query: { [RETURN_TO_QUERY]: customEditPath(project.id) } }}
                    className='font-bold text-teal-700 underline-offset-4 hover:underline'
                  >
                    {listing('signInCta')}
                  </AppLink>{' '}
                </>
              )}
              {short ? listing('words', { min: CUSTOM_LISTING_MIN_WORDS }) : null}
            </p>
          ) : null}
          <p className='rounded-control border-2 border-line-subtle bg-sun-100 p-3 text-center text-body-sm font-bold'>{cost}</p>
        </div>
        {error && !refused ? <ErrorAlert error={error} onRetry={confirm} className='mt-4' /> : null}
      </Dialog>
      <PaymentRefusalDialog error={error} onClose={dismissError} price={CUSTOM_ACTION_CREDITS} subject='publish' />
    </>
  )
}
