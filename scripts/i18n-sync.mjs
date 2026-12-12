#!/usr/bin/env node
/**
 * Applies copy written natively per language (by hand, or by Claude — never machine-translated)
 * to every catalogue at once. Nothing here calls a model.
 *
 *   pnpm i18n:sync --from=copy.json        # { "en": { "Play.help.title": "…" }, "ru": { … }, … }
 *   pnpm i18n:sync --remove=Play.oldKey,Home.unused
 *   pnpm i18n:sync --show=Play.help.title [hy ru]
 *
 * `--from` takes dotted or nested keys per locale; `en` goes first, and a new English key lands
 * at the end of its section (edit en.json yourself to place it elsewhere). Every other key must
 * exist in English. `--remove` drops the keys from every catalogue, `--show` prints one key in
 * every language. Each catalogue is exactly `JSON.stringify(…, null, 2)` with its own line
 * endings, so a rewrite changes only the touched lines. Run `pnpm check:messages` afterwards.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIR = path.join(ROOT, 'src/messages')

/** Mirrors `LOCALES` in src/constants/puzzle.ts; `en` is the source. */
const LOCALES = [
  'en', 'ru', 'hy', 'es', 'pt', 'fr', 'de', 'id', 'mr', 'it', 'pl', 'vi', 'uk',
  'ar', 'hi', 'ko', 'bn', 'ja', 'zh', 'fa', 'nl', 'ro', 'el', 'cs', 'sv', 'hu',
  'he', 'fil', 'ms', 'ur', 'th', 'ta', 'sw', 'fi', 'da', 'nb', 'sk', 'bg', 'hr', 'ka', 'te',
]

const isBranch = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value)

/**
 * Dotted leaves. An array (a long-form page's `sections`) is one leaf, written whole: a
 * language may take a different number of paragraphs, so its items do not map key for key.
 */
const flatten = (object, prefix = '') =>
  Object.entries(object).flatMap(([key, value]) =>
    isBranch(value) ? flatten(value, `${prefix}${key}.`) : [[`${prefix}${key}`, value]]
  )

const setPath = (object, dotted, value) => {
  const parts = dotted.split('.')
  let node = object
  for (const part of parts.slice(0, -1)) node = node[part] ??= {}
  node[parts.at(-1)] = value
}

/** Rebuilds `target` in en.json's key order, dropping keys en.json no longer has. */
const reorder = (english, target) => {
  const result = {}
  for (const [key, value] of Object.entries(english)) {
    if (isBranch(value)) result[key] = reorder(value, target?.[key] ?? {})
    else if (target?.[key] !== undefined) result[key] = target[key]
  }
  return result
}

const parseArgs = (argv) => {
  const option = (name) => argv.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3)
  return {
    locales: argv.filter((arg) => !arg.startsWith('--')),
    from: option('from'),
    remove: option('remove')?.split(',').filter(Boolean) ?? [],
    show: option('show'),
  }
}

const getPath = (object, dotted) => dotted.split('.').reduce((node, part) => node?.[part], object)

/** Deletes a leaf, and any section it leaves empty. */
const removePath = (object, dotted) => {
  const [head, ...rest] = dotted.split('.')
  if (!rest.length) return delete object[head]
  if (!isBranch(object[head]) || !removePath(object[head], rest.join('.'))) return false
  if (!Object.keys(object[head]).length) delete object[head]
  return true
}

const readCatalogue = (locale) => {
  const file = path.join(DIR, `${locale}.json`)
  const text = readFileSync(file, 'utf8')
  return { file, text, object: JSON.parse(text) }
}

/** A Windows checkout has CRLF; the rewrite keeps the file's own line endings. */
const writeCatalogue = ({ file, text }, object) => {
  const eol = text.includes('\r\n') ? '\r\n' : '\n'
  writeFileSync(file, `${JSON.stringify(object, null, 2)}\n`.replace(/\n/g, eol))
}

const runLocal = ({ from, remove, show, locales: requested }) => {
  if (show) {
    for (const locale of requested.length ? requested : LOCALES) {
      const value = getPath(readCatalogue(locale).object, show)
      console.log(`${locale.padEnd(4)}${value === undefined ? '(missing)' : typeof value === 'string' ? value : JSON.stringify(value)}`)
    }
    return
  }

  if (remove.length) {
    const englishFlat = new Map(flatten(readCatalogue('en').object))
    const unknown = remove.filter((dotted) => !englishFlat.has(dotted))
    if (unknown.length) throw new Error(`Not a key in en.json: ${unknown.join(', ')}`)
    for (const locale of LOCALES) {
      const catalogue = readCatalogue(locale)
      const removed = remove.filter((dotted) => removePath(catalogue.object, dotted)).length
      if (removed) writeCatalogue(catalogue, catalogue.object)
      console.log(`${locale}: ${removed} key(s) removed`)
    }
    return
  }

  const patch = JSON.parse(readFileSync(path.resolve(from), 'utf8'))
  const unknownLocales = Object.keys(patch).filter((locale) => !LOCALES.includes(locale))
  if (unknownLocales.length) throw new Error(`Unknown locale(s) in ${from}: ${unknownLocales.join(' ')}`)
  const entriesOf = (locale) => {
    const entries = flatten(patch[locale] ?? {})
    const bad = entries.filter(([, value]) => typeof value !== 'string' && !Array.isArray(value))
    if (bad.length) throw new Error(`${locale}: values must be strings or arrays (${bad.map(([key]) => key).join(', ')})`)
    return entries
  }

  const englishCatalogue = readCatalogue('en')
  const english = englishCatalogue.object
  const englishEntries = entriesOf('en')
  for (const [dotted, value] of englishEntries) setPath(english, dotted, value)
  const englishKeys = new Set(flatten(english).map(([dotted]) => dotted))
  const strays = Object.keys(patch).flatMap((locale) =>
    entriesOf(locale)
      .filter(([dotted]) => !englishKeys.has(dotted))
      .map(([dotted]) => `${locale}:${dotted}`)
  )
  if (strays.length) throw new Error(`Keys missing from en.json (add them under "en"): ${strays.join(', ')}`)
  if (englishEntries.length) writeCatalogue(englishCatalogue, english)
  console.log(`en: ${englishEntries.length} key(s) set`)

  for (const locale of LOCALES.filter((each) => each !== 'en' && patch[each])) {
    const catalogue = readCatalogue(locale)
    const entries = entriesOf(locale)
    for (const [dotted, value] of entries) setPath(catalogue.object, dotted, value)
    writeCatalogue(catalogue, reorder(english, catalogue.object))
    console.log(`${locale}: ${entries.length} key(s) set`)
  }
  const missing = LOCALES.filter((locale) => !patch[locale])
  if (missing.length) console.log(`Not in ${from}: ${missing.join(' ')} — pnpm check:messages lists what they lack.`)
}

const USAGE = `Copy is written natively per language (by hand, or by Claude) — never machine-translated here:
  pnpm i18n:sync --from=copy.json
  pnpm i18n:sync --remove=Play.oldKey,Home.unused
  pnpm i18n:sync --show=Play.help.title [hy ru]`

const main = () => {
  const args = parseArgs(process.argv.slice(2))
  if (!args.from && !args.remove.length && !args.show) {
    console.error(USAGE)
    process.exit(1)
  }
  runLocal(args)
}

try {
  main()
} catch (error) {
  console.error(error)
  process.exit(1)
}
