'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { dailyPrintAPI, dailyPrintDoneAPI } from '@api/puzzles/main'
import { useBillingStore } from '@store/billing/store'
import { usePlayStore, usePoolPuzzle } from '@store/puzzle/play/store'
import { localePath } from '@i18n/pathname'
import { puzzlePath } from '@constants/routes'
import { trackEvent } from '@helpers/analytics'
import { billingRefusal } from '@helpers/billing'
import { buildPuzzlePdf, loadPdfFonts, type PdfAppearance, type PdfLabels, pdfScripts } from '@helpers/puzzle/pdf'
import { reportError } from '@helpers/reportError'
import { absoluteUrl } from '@helpers/url'

export type PdfOptions = { letters: boolean; answers: boolean; appearance: PdfAppearance }

/** The server keeps a print receipt good this long; the device stops offering a free retry a little sooner. */
export const RECEIPT_MS = 9 * 60 * 1000

type HeldReceipt = { id: string; puzzleId: string; at: number }

/** US and Canadian printers take Letter; everyone else A4. */
export const pageSizeFor = (language: string) => (/-(US|CA)$/i.test(language) ? 'letter' : 'a4')

/**
 * Builds the current puzzle as a PDF and opens it in a new tab. The tab is opened at once,
 * inside the click — a tab opened after an `await` is a blocked popup — and shows a short
 * "preparing" note until the PDF replaces it. With popups blocked anyway, the file downloads.
 *
 * A daily crossword's PDF is paid first (`DAILY_PRINT_CREDITS`, each time): a PDF that fails after
 * the charge keeps its receipt, so trying again within a few minutes costs nothing.
 */
export const usePuzzlePdf = () => {
  const t = useTranslations()
  const puzzle = usePoolPuzzle()
  const entries = usePlayStore.use.entries()
  const apply = useBillingStore.use.apply()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<unknown>(null)
  const [held, setHeld] = useState<HeldReceipt | null>(null)

  /** A receipt from a failed attempt that still pays for this daily. */
  const heldReceipt = (): string | undefined =>
    puzzle && held?.puzzleId === puzzle.id && Date.now() - held.at < RECEIPT_MS ? held.id : undefined

  /** `refused`: the credits could not pay (a 402, shown by `PaymentRefusalDialog`); `failed`: anything else, in `error`. */
  const openPdf = async (options: PdfOptions): Promise<'done' | 'refused' | 'failed'> => {
    if (!puzzle) return 'failed'
    const tab = window.open('', '_blank')
    if (tab) {
      tab.opener = null
      tab.document.title = t('Play.pdf.preparing')
      tab.document.body.textContent = t('Play.pdf.preparing')
    }
    setPending(true)
    setError(null)
    try {
      let receipt: string | null = null
      if (puzzle.daily) {
        const answer = await dailyPrintAPI({ puzzleId: puzzle.id, receipt: heldReceipt() })
        receipt = answer.receipt
        setHeld({ id: answer.receipt, puzzleId: puzzle.id, at: held?.id === answer.receipt ? held.at : Date.now() })
        if (answer.billing) apply(answer.billing)
      }
      const labels: PdfLabels = {
        title: t(`Formats.${puzzle.format}.name`),
        subtitle: `${t(puzzle.topic === 'any' ? 'Topics.any' : `Topics.${puzzle.topic}.name`)} · ${t(`Difficulty.${puzzle.difficulty}`)}`,
        brand: t('Common.appName'),
        across: t('Play.across'),
        down: t('Play.down'),
        answers: t('Play.pdf.answersTitle'),
        footer: t('Play.pdf.playOnline', { url: absoluteUrl(localePath(puzzle.locale, puzzlePath(puzzle.id))) }),
      }
      const fonts = await loadPdfFonts(pdfScripts({ puzzle, labels }))
      const bytes = await buildPuzzlePdf(
        {
          puzzle,
          labels,
          letters: options.letters ? entries : undefined,
          answers: options.answers,
          appearance: options.appearance,
          pageSize: pageSizeFor(navigator.language),
        },
        fonts
      )
      // Not revoked: the tab may be reloaded, and one PDF's memory is not worth a broken reload.
      const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: 'application/pdf' }))
      if (tab && !tab.closed) tab.location.href = url
      else {
        const link = document.createElement('a')
        link.href = url
        link.download = `${puzzle.format}-${puzzle.id}.pdf`
        link.click()
      }
      if (receipt) {
        setHeld(null)
        dailyPrintDoneAPI({ puzzleId: puzzle.id, receipt }).catch((caught: unknown) => reportError(caught, 'puzzle:pdfDone', { silent: true }))
      }
      trackEvent('puzzle_pdf', { format: puzzle.format, daily: Boolean(puzzle.daily), ...options })
      return 'done'
    } catch (caught) {
      tab?.close()
      setError(caught)
      reportError(caught, 'puzzle:pdf', { silent: true })
      return billingRefusal(caught) ? 'refused' : 'failed'
    } finally {
      setPending(false)
    }
  }

  return { openPdf, pending, error, dismissError: () => setError(null), heldReceipt }
}
