'use client'

import { useMemo, useState } from 'react'
import { Select } from 'antd'
import { useLocale, useTranslations } from 'next-intl'
import { LOCALES } from '@constants/puzzle'
import { canonicalTag, languageAutonym, languageName, LISTED_LANGUAGE_TAGS, MORE_LANGUAGE_TAGS } from '@helpers/custom/languages'

/**
 * The puzzle's language, separate from the interface's: the site's languages first, then other widely
 * written languages, named in the interface language and in their own. Any valid BCP-47 tag typed
 * into the search is offered as well, so no language is out of reach.
 */
type Props = { id: string; value: string; onChange: (tag: string) => void }

type Option = { value: string; label: string; search: string }

export const LanguagePicker = ({ id, value, onChange }: Props) => {
  const t = useTranslations('Custom.editor')
  const uiLocale = useLocale()
  const [search, setSearch] = useState('')

  const optionOf = (tag: string): Option => {
    const name = languageName(tag, uiLocale)
    const autonym = languageAutonym(tag)
    const label = autonym && autonym.toLocaleLowerCase() !== name.toLocaleLowerCase() ? `${name} · ${autonym}` : name
    return { value: tag, label, search: `${label} ${tag}`.toLocaleLowerCase() }
  }

  const groups = useMemo(() => {
    const byName = (a: Option, b: Option) => a.label.localeCompare(b.label, uiLocale)
    return [
      { label: t('siteLanguages'), options: LOCALES.map(optionOf).sort(byName) },
      { label: t('moreLanguages'), options: MORE_LANGUAGE_TAGS.map(optionOf).sort(byName) },
    ]
    // Names depend only on the interface language.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uiLocale, t])

  // A typed code the browser can name ("gsw", "sr-Latn-ME") is offered after the named matches;
  // an unnamed one is more likely the start of a name ("geo…") than a language.
  const typed = canonicalTag(search)
  const typedOption = typed && !LISTED_LANGUAGE_TAGS.includes(typed) && languageName(typed, uiLocale) !== typed ? optionOf(typed) : null
  const extra: Option[] = typedOption ? [{ ...typedOption, label: t('otherTag', { name: typedOption.label }), search: search.toLocaleLowerCase().trim() }] : []
  // A project in a tag the list lacks still shows its language.
  const current: Option[] = !LISTED_LANGUAGE_TAGS.includes(value) && value !== typed ? [optionOf(value)] : []

  return (
    <Select<string>
      id={id}
      showSearch={{
        filterOption: (input, option) => Boolean(option && 'search' in option && String(option.search).includes(input.toLocaleLowerCase().trim())),
        onSearch: setSearch,
      }}
      value={value}
      onChange={(tag) => {
        setSearch('')
        onChange(tag)
      }}
      options={[...current, ...groups, ...extra]}
      size='large'
      className='w-full'
      popupMatchSelectWidth={false}
      listHeight={320}
      aria-label={t('language')}
      notFoundContent={t('noLanguage')}
    />
  )
}
