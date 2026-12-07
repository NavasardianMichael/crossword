'use client'

import { useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { useFormatter, useTranslations } from 'next-intl'
import { customResultsAPI } from '@api/custom/main'
import type { CustomResultsView, CustomSolveView } from '@constants/custom'
import { cn } from '@helpers/cn'
import { formatDuration } from '@components/puzzle/Timer'
import { Button } from '@components/ui/Button'
import { Dialog } from '@components/ui/Dialog'
import { ErrorAlert } from '@components/ui/ErrorAlert'
import { Spinner } from '@components/ui/Spinner'

/**
 * The creator's results for a published puzzle: how many started and solved it, then each solve —
 * the name the solver gave (if any), the time, and whether they revealed letters — fastest first.
 * Solves of earlier versions are folded away below.
 */
type Props = { open: boolean; onClose: () => void; puzzleId: string }

export const ResultsDialog = ({ open, onClose, puzzleId }: Props) => {
  const t = useTranslations('Custom.results')
  const [results, setResults] = useState<CustomResultsView | null>(null)
  const [error, setError] = useState<unknown>(null)
  const [loading, setLoading] = useState(false)

  // Bumped by Refresh: the effect fetches again.
  const [request, setRequest] = useState(0)

  useEffect(() => {
    if (!open) return
    let cancelled = false
    customResultsAPI({ id: puzzleId }).then(
      (answer) => {
        if (cancelled) return
        setResults(answer)
        setError(null)
        setLoading(false)
      },
      (caught: unknown) => {
        if (cancelled) return
        setError(caught)
        setLoading(false)
      }
    )
    return () => {
      cancelled = true
    }
  }, [open, puzzleId, request])

  const load = () => {
    setLoading(true)
    setRequest((count) => count + 1)
  }

  const current = results?.solves.filter((solve) => solve.version === results.version) ?? []
  const earlier = results?.solves.filter((solve) => solve.version !== results.version) ?? []

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('title')}
      variant='sheet'
      size='lg'
      footer={
        <Button variant='ghost' size='sm' onClick={load} loading={loading} icon={<RefreshCw aria-hidden className='size-4' />}>
          {t('refresh')}
        </Button>
      }
    >
      {error ? <ErrorAlert error={error} onRetry={load} /> : null}
      {!results && !error ? (
        <div className='flex justify-center py-8'>
          <Spinner label={t('loading')} />
        </div>
      ) : null}
      {results ? (
        <div className='flex flex-col gap-5'>
          <dl className='grid grid-cols-2 gap-3'>
            <div className='rounded-control border-2 border-line-subtle bg-white p-3 text-center'>
              <dt className='text-caption font-bold text-ink-700'>{t('started')}</dt>
              <dd className='font-display text-h2 font-extrabold text-ink-900 tabular'>{results.playCount}</dd>
            </div>
            <div className='rounded-control border-2 border-line-subtle bg-white p-3 text-center'>
              <dt className='text-caption font-bold text-ink-700'>{t('solved')}</dt>
              <dd className='font-display text-h2 font-extrabold text-ink-900 tabular'>{results.solveCount}</dd>
            </div>
          </dl>
          {current.length ? <SolveList solves={current} /> : <p className='text-center text-body-sm text-ink-700'>{t('empty')}</p>}
          {earlier.length ? (
            <details className='rounded-control border-2 border-line-subtle bg-white p-3'>
              <summary className='cursor-pointer font-display font-bold text-teal-700'>{t('earlier', { count: earlier.length })}</summary>
              <SolveList solves={earlier} className='mt-3' />
            </details>
          ) : null}
        </div>
      ) : null}
    </Dialog>
  )
}

const SolveList = ({ solves, className }: { solves: CustomSolveView[]; className?: string }) => {
  const t = useTranslations('Custom.results')
  const format = useFormatter()
  return (
    <table className={cn('w-full text-body-sm', className)}>
      <thead>
        <tr className='text-start text-caption text-ink-700'>
          <th scope='col' className='w-10 pb-2 text-start font-bold'>
            #
          </th>
          <th scope='col' className='pb-2 text-start font-bold'>
            {t('name')}
          </th>
          <th scope='col' className='pb-2 text-end font-bold'>
            {t('time')}
          </th>
        </tr>
      </thead>
      <tbody>
        {solves.map((solve, index) => (
          <tr key={`${solve.at}-${index}`} className='border-t border-line-subtle'>
            <td className='py-2 font-display font-bold text-ink-500 tabular'>{index + 1}</td>
            <td className='py-2'>
              <span className={solve.name ? 'font-semibold text-ink-900' : 'text-ink-500 italic'}>{solve.name ?? t('anonymous')}</span>
              {solve.helped ? <span className='ms-2 text-caption font-bold text-lavender-700'>{t('helped')}</span> : null}
              <span className='block text-caption text-ink-500'>{format.dateTime(new Date(solve.at), { dateStyle: 'medium', timeStyle: 'short' })}</span>
            </td>
            <td className='py-2 text-end font-display font-bold text-ink-900 tabular'>{formatDuration(solve.seconds * 1000)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
