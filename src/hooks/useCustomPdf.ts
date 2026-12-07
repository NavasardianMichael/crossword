'use client'

import { useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { customPrintAPI, customPrintDoneAPI } from '@api/custom/main'
import { useBillingStore } from '@store/billing/store'
import { localePath } from '@i18n/pathname'
import { displayWordIn } from '@constants/alphabet'
import type { CustomGrid } from '@constants/custom'
import type { Locale } from '@constants/puzzle'
import { ROUTES } from '@constants/routes'
import { trackEvent } from '@helpers/analytics'
import { billingRefusal } from '@helpers/billing'
import { type CustomProject, filledRows } from '@helpers/custom/project'
import { buildPuzzlePdf, loadPdfFonts, type PdfAppearance, type PdfInput, type PdfLabels, type PdfPuzzle, pdfScripts } from '@helpers/puzzle/pdf'
import { reportError } from '@helpers/reportError'
import { absoluteUrl } from '@helpers/url'
import { pageSizeFor } from './usePuzzlePdf'

/** The server keeps a receipt good this long; the device stops offering a free retry a little sooner. */
const RECEIPT_MS = 9 * 60 * 1000

/** What a receipt paid for, as the server hashes it: language, format, seed, answers and clues. */
const printKey = (project: CustomProject): string =>
  JSON.stringify([project.lang, project.format, project.seed, filledRows(project).map(({ answer, clue }) => [answer.trim(), clue.trim()])])

type HeldReceipt = { id: string; key: string; at: number }

/** The sheet of a custom grid: classic clue lists in number order, scanword clue cells by word id. */
const sheetOf = (grid: CustomGrid, project: CustomProject, clues: string[]): PdfPuzzle => {
  const words = grid.words.map((word) => ({ ...word, clue: clues[word.id] ?? '' }))
  return {
    locale: project.lang,
    format: project.format,
    width: grid.width,
    height: grid.height,
    cells: grid.cells,
    solution: grid.solution,
    words:
      project.format === 'classic'
        ? words.sort((a, b) => (a.number ?? 0) - (b.number ?? 0) || (a.dir === 'across' ? -1 : 1))
        : words.sort((a, b) => a.id - b.id),
  }
}

/**
 * Prints a custom puzzle: pays on the server (which lays the words out again and answers with the
 * grid), builds the PDF on the device and opens it in a new tab — opened inside the click, as for a
 * stored puzzle. A PDF that fails after the charge keeps its receipt, so trying again within a few
 * minutes costs nothing; once the PDF is made the receipt is spent.
 */
export const useCustomPdf = () => {
  const t = useTranslations()
  const locale = useLocale() as Locale
  const apply = useBillingStore.use.apply()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<unknown>(null)
  const [held, setHeld] = useState<HeldReceipt | null>(null)

  /** A receipt from a failed attempt that still pays for this exact project. */
  const heldFor = (project: CustomProject): string | undefined => {
    return held && held.key === printKey(project) && Date.now() - held.at < RECEIPT_MS ? held.id : undefined
  }

  /** `refused`: the credits could not pay (a 402, shown by `PaymentRefusalDialog`); `failed`: anything else, in `error`. */
  const print = async (project: CustomProject, appearance: PdfAppearance): Promise<'done' | 'refused' | 'failed'> => {
    if (project.seed === null) return 'failed'
    const tab = window.open('', '_blank')
    if (tab) {
      tab.opener = null
      tab.document.title = t('Play.pdf.preparing')
      tab.document.body.textContent = t('Play.pdf.preparing')
    }
    setPending(true)
    setError(null)
    try {
      const rows = filledRows(project)
      const key = printKey(project)
      const answer = await customPrintAPI({ lang: project.lang, format: project.format, seed: project.seed, items: rows, receipt: heldFor(project) })
      setHeld({ id: answer.receipt, key, at: held?.id === answer.receipt ? held.at : Date.now() })
      if (answer.billing) apply(answer.billing)

      const labels: PdfLabels = {
        title: project.title.trim() || t(`Formats.${project.format}.name`),
        subtitle: '',
        brand: t('Common.appName'),
        across: t('Play.across'),
        down: t('Play.down'),
        answers: t('Play.pdf.answersTitle'),
        footer: t('Custom.print.footer', { url: absoluteUrl(localePath(locale, ROUTES.custom)) }),
        wordBank: t('Custom.extras.wordBank'),
      }
      const collator = new Intl.Collator(project.lang)
      const input: PdfInput = {
        puzzle: sheetOf(
          answer.grid,
          project,
          rows.map((row) => row.clue.trim())
        ),
        labels,
        instructions: project.instructions.trim() || undefined,
        wordBank: project.wordBank ? rows.map((row) => displayWordIn(row.answer.trim(), project.lang)).sort(collator.compare) : undefined,
        answers: project.answerKey,
        appearance,
        pageSize: pageSizeFor(navigator.language),
      }
      const bytes = await buildPuzzlePdf(input, await loadPdfFonts(pdfScripts(input)))
      const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: 'application/pdf' }))
      if (tab && !tab.closed) tab.location.href = url
      else {
        const link = document.createElement('a')
        link.href = url
        link.download = `${project.title.trim() || project.format}.pdf`
        link.click()
      }

      setHeld(null)
      customPrintDoneAPI(answer.receipt).catch((caught: unknown) => reportError(caught, 'custom:printDone', { silent: true }))
      trackEvent('custom_print', { format: project.format, words: rows.length, appearance, retry: !answer.charged })
      return 'done'
    } catch (caught) {
      tab?.close()
      setError(caught)
      reportError(caught, 'custom:print', { silent: true })
      return billingRefusal(caught) ? 'refused' : 'failed'
    } finally {
      setPending(false)
    }
  }

  return { print, pending, error, dismissError: () => setError(null), heldFor }
}
