'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { customListingAPI, setCustomPublicAPI } from '@api/custom/main'
import { useAuthStore } from '@store/auth/store'
import { RETURN_TO_QUERY } from '@constants/auth'
import { CUSTOM_LISTING_MIN_SOLVES, CUSTOM_LISTING_MIN_WORDS, type CustomListingView } from '@constants/custom'
import { customEditPath, ROUTES } from '@constants/routes'
import { AppLink } from '@components/ui/bare/AppLink'
import { ErrorAlert } from '@components/ui/ErrorAlert'
import { Toggle } from '@components/ui/Toggle'

/**
 * The creator's gallery switch for a published page (free, any time): public pages join the gallery
 * and search once they pass the checks, and this says which one is still missing. Signed-in creators
 * only (the page then belongs to the account); a guest is asked to sign in.
 */
type Props = { puzzleId: string; projectId: string }

export const GalleryListing = ({ puzzleId, projectId }: Props) => {
  const t = useTranslations('Custom.listing')
  const userId = useAuthStore((state) => state.user?.id ?? null)
  const [view, setView] = useState<CustomListingView | null>(null)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<unknown>(null)

  useEffect(() => {
    if (!userId) return
    let cancelled = false
    customListingAPI({ id: puzzleId }).then(
      (answer) => {
        if (!cancelled) setView(answer)
      },
      (caught: unknown) => {
        if (!cancelled) setError(caught)
      }
    )
    return () => {
      cancelled = true
    }
  }, [userId, puzzleId])

  if (!userId) {
    return (
      <p className='text-body-sm text-ink-700'>
        {t('signIn')}{' '}
        <AppLink
          href={{ pathname: ROUTES.signIn, query: { [RETURN_TO_QUERY]: customEditPath(projectId) } }}
          className='font-bold text-teal-700 underline-offset-4 hover:underline'
        >
          {t('signInCta')}
        </AppLink>
      </p>
    )
  }

  const toggle = async (isPublic: boolean) => {
    setPending(true)
    setError(null)
    try {
      setView(await setCustomPublicAPI({ id: puzzleId, isPublic }))
    } catch (caught) {
      setError(caught)
    } finally {
      setPending(false)
    }
  }

  return (
    <div className='flex flex-col gap-2 border-t-2 border-teal-600/30 pt-3'>
      <Toggle label={t('label')} description={t('hint')} checked={view?.isPublic ?? false} disabled={!view || pending} onChange={(next) => void toggle(next)} />
      {view?.isPublic ? (
        <p role='status' className='text-body-sm font-semibold text-ink-800'>
          {view.unlisted ? (
            t('unlisted')
          ) : view.listed ? (
            <>
              {t('listed')}{' '}
              <AppLink href={ROUTES.customGallery} className='text-teal-700 underline-offset-4 hover:underline'>
                {t('galleryLink')}
              </AppLink>
            </>
          ) : !view.verified ? (
            t('verify')
          ) : view.words < CUSTOM_LISTING_MIN_WORDS ? (
            t('words', { min: CUSTOM_LISTING_MIN_WORDS })
          ) : view.openReports > 0 ? (
            t('reported')
          ) : (
            t('solves', { min: CUSTOM_LISTING_MIN_SOLVES, count: view.solves })
          )}
        </p>
      ) : null}
      {error ? <ErrorAlert error={error} /> : null}
    </div>
  )
}
