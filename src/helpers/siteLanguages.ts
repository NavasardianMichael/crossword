import { createTranslator } from 'next-intl'
import { type Locale, LOCALE_LABELS, LOCALES } from '@i18n/config'

export type LanguageValues = { languageCount: number; languageList: string }

/**
 * Copy that counts or names the site's languages takes `{languageCount}` and `{languageList}`
 * from here, so adding a language never touches that copy. Names come from the locale's own CLDR
 * data, with the endonym where it has none.
 */
export const languageValues = (locale: Locale): LanguageValues => {
  const names = new Intl.DisplayNames([locale], { type: 'language', fallback: 'none' })
  const list = LOCALES.map((each) => names.of(each) ?? LOCALE_LABELS[each])
  return {
    languageCount: LOCALES.length,
    languageList: new Intl.ListFormat(locale, { type: 'conjunction' }).format(list),
  }
}

/** A message read raw from a catalogue (the FAQ page's `groups`), formatted with `languageValues`. */
export const withLanguageValues = (message: string, locale: Locale): string =>
  message.includes('{language')
    ? createTranslator({ locale, messages: { message } })('message', languageValues(locale))
    : message
