import { Nunito, Rubik } from 'next/font/google'
import type { Locale } from '@i18n/config'

/**
 * Rubik for display (headings, grid letters, numbers) — round, friendly and bold; Nunito for
 * body copy — soft and very readable at small sizes. Both cover Latin and Cyrillic, so
 * English and Russian need nothing else.
 *
 * The variables are `--font-heading` / `--font-body`, NOT `--font-sans`: Tailwind defines
 * `--font-sans` itself, and globals.css composes it from these plus `--font-script`.
 */
export const fontHeading = Rubik({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-heading',
  weight: ['500', '600', '700', '800'],
})

export const fontBody = Nunito({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-body',
  adjustFontFallback: true,
})

/**
 * Locales whose script neither face has, loaded per page from Google Fonts — only the active
 * locale's family, so English and Russian visitors never download an Armenian font. (next/font
 * would inline every family's @font-face into the shared CSS.)
 *
 * `--font-script` is appended *after* the Latin faces, so Latin text inside an Armenian page
 * still renders in Rubik/Nunito by per-glyph fallback.
 */
const SCRIPT_FAMILIES: Partial<Record<Locale, string>> = {
  hy: 'Noto Sans Armenian',
  el: 'Noto Sans',
  pl: 'Noto Sans',
  cs: 'Noto Sans',
  sk: 'Noto Sans',
  hr: 'Noto Sans',
  hu: 'Noto Sans',
  ro: 'Noto Sans',
  vi: 'Noto Sans',
  ar: 'Noto Sans Arabic',
  fa: 'Noto Sans Arabic',
  ur: 'Noto Sans Arabic',
  he: 'Noto Sans Hebrew',
  hi: 'Noto Sans Devanagari',
  mr: 'Noto Sans Devanagari',
  bn: 'Noto Sans Bengali',
  ta: 'Noto Sans Tamil',
  te: 'Noto Sans Telugu',
  ka: 'Noto Sans Georgian',
  th: 'Noto Sans Thai',
  ko: 'Noto Sans KR',
  ja: 'Noto Sans JP',
  zh: 'Noto Sans SC',
}

export type ScriptFont = { family: string; href: string }

export const getScriptFont = (locale: Locale): ScriptFont | null => {
  const family = SCRIPT_FAMILIES[locale]
  if (!family) return null
  return {
    family,
    href: `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, '+')}:wght@400;500;600;700;800&display=swap`,
  }
}
