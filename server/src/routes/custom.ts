import { Router } from 'express'
import { isLanguageTag } from '../lib/alphabet.js'
import { fail, ok } from '../lib/api-response.js'
import { CUSTOM_MAX_SEED, type CustomItem } from '../lib/custom.js'
import { CUSTOM_MAX_WORDS, isFormat } from '../lib/puzzle.js'
import { asInteger } from '../lib/request.js'
import { asyncHandler } from '../middleware/error.js'
import { rateLimit } from '../middleware/rateLimit.js'
import { previewCustomLayout } from '../services/custom.js'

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
    const lang = asLanguageTag(req.body?.lang)
    if (!lang) return fail(res, 'Unsupported language', 400)
    const { format } = req.body ?? {}
    if (!isFormat(format)) return fail(res, 'Unsupported format', 400)
    const seed = asInteger(req.body?.seed, 0, CUSTOM_MAX_SEED)
    if (seed === undefined) return fail(res, 'Invalid seed', 400)
    const items = asItems(req.body?.items)
    if (!items) return fail(res, 'Invalid words', 400)
    return ok(res, previewCustomLayout({ lang, format, seed, items }))
  })
)
