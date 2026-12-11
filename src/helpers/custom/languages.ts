import { getDirection } from '@i18n/config'
import { isLanguageTag } from '@constants/alphabet'
import { isLocale, LOCALES } from '@constants/puzzle'

/**
 * Languages a custom puzzle may be written in, beyond the site's own (`docs/CUSTOM_PLAN.md`).
 * A language that becomes a site language (`LOCALES`) leaves this list.
 * `Intl` cannot list languages, so this is a hand-kept list of widely written ones; any other
 * valid BCP-47 tag typed into the picker's search is accepted too. Names come from
 * `Intl.DisplayNames`, never from here.
 */
export const MORE_LANGUAGE_TAGS = [
  'tr', 'af', 'sq', 'am', 'ast', 'az', 'eu', 'be', 'bs', 'br', 'bg', 'my', 'ca', 'ceb', 'ckb', 'co', 'hr',
  'dv', 'eo', 'et', 'fo', 'fy', 'gl', 'ka', 'gu', 'ht', 'ha', 'haw', 'hmn', 'is', 'ig', 'ga',
  'jv', 'kn', 'kk', 'km', 'rw', 'ky', 'lo', 'la', 'lv', 'ln', 'lt', 'lb', 'mk', 'mg', 'ml', 'mt', 'mi', 'mn',
  'ne', 'nn', 'oc', 'or', 'om', 'ps', 'pa', 'qu', 'sm', 'sa', 'gd', 'sr-Cyrl', 'sr-Latn', 'st', 'sn',
  'sd', 'si', 'sk', 'sl', 'so', 'su', 'tg', 'tt', 'te', 'bo', 'ti', 'tn', 'tk', 'ug', 'uz', 'cy', 'wo', 'xh',
  'yi', 'yo', 'zu', 'zh-Hant', 'pt-BR', 'es-419', 'fr-CA', 'en-GB', 'ku', 'as', 'ks', 'lg', 'ak', 'ee', 'ff',
  'nso', 'se', 'kw', 'gv', 'sc', 'rm', 'fur', 'sat', 'mni', 'kok', 'mai', 'doi',
] as const

/** The site's languages first, then the others; a tag typed by the creator is offered when it is none of them. */
export const LISTED_LANGUAGE_TAGS: readonly string[] = [...LOCALES, ...MORE_LANGUAGE_TAGS]

/** Scripts written right to left, for a browser without `Intl.Locale#getTextInfo`. */
const RTL_SCRIPTS = new Set(['Arab', 'Hebr', 'Thaa', 'Syrc', 'Nkoo', 'Adlm', 'Samr', 'Mand', 'Rohg', 'Yezi'])

type LocaleWithTextInfo = Intl.Locale & {
  getTextInfo?: () => { direction?: string }
  textInfo?: { direction?: string }
}

/** A puzzle's direction: a site locale's own rule, else `textDirection`. */
export const puzzleDirection = (tag: string): 'ltr' | 'rtl' => (isLocale(tag) ? getDirection(tag) : textDirection(tag))

/** A tag's writing direction: `Intl.Locale#getTextInfo()` where the browser has it, else its likely script. */
export const textDirection = (tag: string): 'ltr' | 'rtl' => {
  if (!isLanguageTag(tag)) return 'ltr'
  const locale = new Intl.Locale(tag) as LocaleWithTextInfo
  const info = locale.getTextInfo?.() ?? locale.textInfo
  if (info?.direction === 'rtl' || info?.direction === 'ltr') return info.direction
  return RTL_SCRIPTS.has(locale.maximize().script ?? '') ? 'rtl' : 'ltr'
}

const displayNames = new Map<string, Intl.DisplayNames | null>()

const namesIn = (locale: string): Intl.DisplayNames | null => {
  if (!displayNames.has(locale)) {
    let names: Intl.DisplayNames | null = null
    try {
      names = new Intl.DisplayNames([locale], { type: 'language', fallback: 'none' })
    } catch {
      names = null
    }
    displayNames.set(locale, names)
  }
  return displayNames.get(locale)!
}

/** A tag's name in `uiLocale` ("German"), or the tag itself where the browser has no name for it. */
export const languageName = (tag: string, uiLocale: string): string => namesIn(uiLocale)?.of(tag) ?? tag

/** A tag's name in its own language ("Deutsch"), or `null` when the browser has none. */
export const languageAutonym = (tag: string): string | null => (isLanguageTag(tag) ? (namesIn(tag)?.of(tag) ?? null) : null)

/**
 * The canonical form of a typed tag (`PT-br` → `pt-BR`), or `null` when it is not one. Its language
 * must be a 2–3 letter code: 5–8 letter ones are well-formed but reserved, so a search for
 * "georg" stays a search for Georgian rather than becoming a tag.
 */
export const canonicalTag = (typed: string): string | null => {
  const tag = typed.trim()
  if (!tag || tag.length > 35 || !isLanguageTag(tag)) return null
  const canonical = Intl.getCanonicalLocales(tag)[0]
  return canonical && /^[a-z]{2,3}$/.test(new Intl.Locale(canonical).language) ? canonical : null
}
