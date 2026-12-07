import { Router } from 'express'
import { isLanguageTag } from '../lib/alphabet.js'
import { fail, ok } from '../lib/api-response.js'
import { CUSTOM_MAX_SEED, type CustomItem } from '../lib/custom.js'
import { payerOf } from '../lib/payer.js'
import { CUSTOM_MAX_WORDS, isFormat } from '../lib/puzzle.js'
import { asInteger } from '../lib/request.js'
import { asyncHandler } from '../middleware/error.js'
import { rateLimit } from '../middleware/rateLimit.js'
import { type CustomLayoutRequest, isPrintReceipt, previewCustomLayout, printCustom, spendPrintReceipt } from '../services/custom.js'

export const customRouter = Router()

/** Generous bounds for raw text: the shared checks give the precise verdict. */
const MAX_TAG_LENGTH = 35
const MAX_RAW_ANSWER = 100
const MAX_RAW_CLUE = 400

const asItems = (value: unknown): CustomItem[] | null => {
  if (!Array.isArray(value) || !value.length || value.length > CUSTOM_MAX_WORDS) return null
  const items: CustomItem[] = []
  for (const item of value as { answer?: unknown; clue?: unknown }[]) {
    const { answer, clue } = item ?? {}
    if (typeof answer !== 'string' || typeof clue !== 'string') return null
    if (answer.length > MAX_RAW_ANSWER || clue.length > MAX_RAW_CLUE) return null
    items.push({ answer, clue })
  }
  return items
}

const asLanguageTag = (value: unknown): string | null => {
  if (typeof value !== 'string' || !value || value.length > MAX_TAG_LENGTH || !isLanguageTag(value)) return null
  return Intl.getCanonicalLocales(value)[0]!
}

/** The body every layout-taking route shares, or the refusal to send. */
const readLayoutRequest = (body: unknown): CustomLayoutRequest | string => {
  const { lang: rawLang, format, seed: rawSeed, items: rawItems } = (body ?? {}) as Record<string, unknown>
  const lang = asLanguageTag(rawLang)
  if (!lang) return 'Unsupported language'
  if (!isFormat(format)) return 'Unsupported format'
  const seed = asInteger(rawSeed, 0, CUSTOM_MAX_SEED)
  if (seed === undefined) return 'Invalid seed'
  const items = asItems(rawItems)
  if (!items) return 'Invalid words'
  return { lang, format, seed, items }
}

/**
 * POST /custom/layout — a preview grid for the creator's own words (`{ lang, format, seed, items }`,
 * blank rows left out). Free and stateless: nothing is stored, nothing is charged. The browser
 * gets the answers back (it sent them); a print or a publish re-runs this on the server.
 */
customRouter.post(
  '/layout',
  // A layout is a button press ("Build grid", "Shuffle"); 30 a minute is a fast hand.
  rateLimit('customLayout', { limit: 30, windowMs: 60_000 }),
  asyncHandler(async (req, res) => {
    const request = readLayoutRequest(req.body)
    if (typeof request === 'string') return fail(res, request, 400)
    return ok(res, previewCustomLayout(request))
  })
)

/**
 * POST /custom/print — `{ lang, format, seed, items, receipt? }`: pays `CUSTOM_ACTION_CREDITS` for a
 * print (free credits first) and answers with the grid the server laid out and a receipt; the
 * device builds the PDF. Sent again with a receipt still good for the same words (10 minutes, until
 * spent), it answers without charging, so a failed PDF is retried for free. Refusals are the 402s
 * and 429 of a new puzzle, and charge nothing.
 */
customRouter.post(
  '/print',
  rateLimit('customPrint', { limit: 30, windowMs: 60 * 60 * 1000 }),
  asyncHandler(async (req, res) => {
    const request = readLayoutRequest(req.body)
    if (typeof request === 'string') return fail(res, request, 400)
    const receipt: unknown = req.body?.receipt
    if (receipt !== undefined && !isPrintReceipt(receipt)) return fail(res, 'Invalid receipt', 400)
    return ok(res, await printCustom(payerOf(req, res), request, receipt))
  })
)

/** POST /custom/print/:receipt/done — the PDF was made: the receipt is spent. */
customRouter.post(
  '/print/:receipt/done',
  rateLimit('customPrintDone', { limit: 60, windowMs: 60 * 60 * 1000 }),
  asyncHandler(async (req, res) => {
    const { receipt } = req.params
    if (!isPrintReceipt(receipt)) return fail(res, 'Invalid receipt', 400)
    await spendPrintReceipt(payerOf(req, res), receipt)
    return ok(res, null)
  })
)
