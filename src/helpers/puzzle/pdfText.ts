/**
 * Text on the PDF, in any language: the site's languages, and every other the custom maker takes. Rubik
 * and Nunito draw Latin (Vietnamese included, in Nunito) and Cyrillic; every other script has a
 * Noto font of its own (`scripts/pdf-fonts.py`), loaded only when the sheet has text in it. A line
 * is drawn as runs, one font each; a right-to-left line is put in visual order first (`visualRuns`).
 *
 * Functions take a BCP-47 tag (a site locale is one): it picks the Han font and the line
 * breaking. Callers pass a valid tag.
 */
export const PDF_SCRIPTS = [
  'armenian',
  'greek',
  'arabic',
  'hebrew',
  'devanagari',
  'bengali',
  'tamil',
  'thai',
  'sc',
  'jp',
  'kr',
  // Scripts the custom maker needs beyond those (Georgian and Telugu are site languages too).
  'extended',
  'georgian',
  'ethiopic',
  'gujarati',
  'gurmukhi',
  'kannada',
  'malayalam',
  'oriya',
  'telugu',
  'sinhala',
  'myanmar',
  'khmer',
  'lao',
  'tibetan',
  'thaana',
  'olchiki',
  'meetei',
  'cherokee',
  'canadian',
  'tifinagh',
  'tc',
] as const

export type PdfScript = (typeof PDF_SCRIPTS)[number]

type HanScript = 'sc' | 'tc' | 'jp' | 'kr'

const SCRIPT_RANGES: [Exclude<PdfScript, HanScript | 'extended'>, RegExp][] = [
  ['armenian', /[\u0530-\u058F\uFB13-\uFB17]/],
  ['greek', /[\u0370-\u03FF\u1F00-\u1FFF]/],
  ['arabic', /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/],
  ['hebrew', /[\u0590-\u05FF\uFB1D-\uFB4F]/],
  ['devanagari', /[\u0900-\u097F\uA8E0-\uA8FF\u1CD0-\u1CFF]/],
  ['bengali', /[\u0980-\u09FF]/],
  ['tamil', /[\u0B80-\u0BFF]/],
  ['thai', /[\u0E00-\u0E7F]/],
  ['georgian', /\p{Script=Georgian}/u],
  ['ethiopic', /\p{Script=Ethiopic}/u],
  ['gujarati', /\p{Script=Gujarati}/u],
  ['gurmukhi', /\p{Script=Gurmukhi}/u],
  ['kannada', /\p{Script=Kannada}/u],
  ['malayalam', /\p{Script=Malayalam}/u],
  ['oriya', /\p{Script=Oriya}/u],
  ['telugu', /\p{Script=Telugu}/u],
  ['sinhala', /\p{Script=Sinhala}/u],
  ['myanmar', /\p{Script=Myanmar}/u],
  ['khmer', /\p{Script=Khmer}/u],
  ['lao', /\p{Script=Lao}/u],
  ['tibetan', /\p{Script=Tibetan}/u],
  ['thaana', /\p{Script=Thaana}/u],
  ['olchiki', /\p{Script=Ol_Chiki}/u],
  ['meetei', /\p{Script=Meetei_Mayek}/u],
  ['cherokee', /\p{Script=Cherokee}/u],
  ['canadian', /\p{Script=Canadian_Aboriginal}/u],
  ['tifinagh', /\p{Script=Tifinagh}/u],
]

const HANGUL = /[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7A3]/
const KANA = /[\u3040-\u30FF]/
const CJK = /[\u1100-\u11FF\u3000-\u30FF\u3130-\u318F\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7A3\uF900-\uFAFF\uFF00-\uFFEF]/
const BOPOMOFO = /\p{Script=Bopomofo}/u

/**
 * Latin and Cyrillic letters and marks past ASCII that Nunito draws (its character map from U+0080
 * to U+1FFF; `tests/unit/pdf.spec.ts` checks it against the font). Any other letter of those
 * scripts — Azerbaijani ə, Hausa ɓ, Kazakh қ — takes the `extended` cut of Noto Sans.
 */
const NUNITO =
  /[\u00A0-\u0132\u0134-\u017E\u0181\u018A\u018F\u0192\u01A0-\u01A1\u01AF-\u01B0\u01B3-\u01B4\u01C4-\u01CE\u01D4\u01E5-\u01E7\u01E9-\u01EB\u01EF\u01FA-\u021B\u021F\u0226-\u0228\u022A-\u022D\u0230-\u0233\u0237\u0253\u0257\u0259\u0292\u02B9-\u02BC\u02BE-\u02BF\u02C6-\u02CC\u02D8-\u02DD\u0300-\u0304\u0306-\u030C\u030F\u0311-\u0312\u031B\u0323-\u0324\u0326-\u0328\u032E\u0331\u0335\u0337-\u0338\u0394\u03A3\u03A9\u03BC\u03C0\u0400-\u045F\u0462-\u0463\u046A-\u046B\u0472-\u0475\u048A-\u04A5\u04A8-\u04FF\u0510-\u0513\u051A-\u051D\u0524-\u0529\u052E-\u052F\u1E08-\u1E09\u1E0C-\u1E0F\u1E14-\u1E17\u1E1C-\u1E1D\u1E20-\u1E21\u1E24-\u1E25\u1E2A-\u1E2B\u1E2E-\u1E2F\u1E36-\u1E37\u1E3A-\u1E3B\u1E42-\u1E49\u1E4C-\u1E53\u1E5A-\u1E5B\u1E5E-\u1E69\u1E6C-\u1E6F\u1E78-\u1E7B\u1E80-\u1E85\u1E8E-\u1E8F\u1E92-\u1E93\u1E97\u1E9E\u1EA0-\u1EF9]/

const EXTENDED = /[\p{Script=Latin}\p{Script=Cyrillic}\p{M}]/u

/** Han characters are drawn in the language's own CJK font: the same character differs by country. */
const HAN_FONTS: Record<string, HanScript> = { Hans: 'sc', Hant: 'tc', Jpan: 'jp', Kore: 'kr' }

const hanFonts = new Map<string, HanScript | undefined>()

/** The Han font a tag asks for (`zh` → simplified, `zh-TW` and `yue` → traditional), if any. */
const hanFontOf = (tag: string): HanScript | undefined => {
  if (!hanFonts.has(tag)) {
    let script: string | undefined
    try {
      script = new Intl.Locale(tag).maximize().script
    } catch {
      script = undefined
    }
    hanFonts.set(tag, script ? HAN_FONTS[script] : undefined)
  }
  return hanFonts.get(tag)
}

/** The script font a character needs, or `undefined` when Rubik / Nunito draw it. */
export const scriptOf = (char: string, tag: string): PdfScript | undefined => {
  const code = char.codePointAt(0)!
  if (code < 0x80) return undefined
  for (const [script, range] of SCRIPT_RANGES) if (range.test(char)) return script
  if (CJK.test(char) || BOPOMOFO.test(char)) {
    return hanFontOf(tag) ?? (HANGUL.test(char) ? 'kr' : KANA.test(char) ? 'jp' : BOPOMOFO.test(char) ? 'tc' : 'sc')
  }
  if (EXTENDED.test(char) && !NUNITO.test(char)) return 'extended'
  return undefined
}

/** Every script font a set of texts needs. */
export const scriptsIn = (texts: readonly string[], tag: string): PdfScript[] => {
  const scripts = new Set<PdfScript>()
  for (const text of texts) {
    for (const char of text) {
      const script = scriptOf(char, tag)
      if (script) scripts.add(script)
    }
  }
  return PDF_SCRIPTS.filter((script) => scripts.has(script))
}

/** Scripts written with letters no PDF font here draws (Mongolian, Syriac…): such a sheet is not offered. */
const KNOWN = /[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}\p{Script=Common}\p{Script=Inherited}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u

/**
 * The characters of these texts no PDF font draws — letters of a script without a cut here. Empty
 * when the sheet can be printed.
 */
export const unprintable = (texts: readonly string[]): string[] => {
  const missing = new Set<string>()
  for (const text of texts) {
    for (const char of text) {
      if (!/[\p{L}\p{M}\p{N}]/u.test(char) || KNOWN.test(char)) continue
      if (!SCRIPT_RANGES.some(([, range]) => range.test(char))) missing.add(char)
    }
  }
  return [...missing]
}

/** A font as the layout sees it: what it can draw. */
export type RunFont = { chars: ReadonlySet<number> }

/** A face: its own font first, its fallbacks, and a font per script the sheet loaded. */
export type RunFace<F extends RunFont> = { primary: F; fallbacks: readonly F[]; scripts: Partial<Record<PdfScript, F>> }

export type TextRun<F> = { text: string; font: F }

/** Marks and joiners belong to the letter before them: splitting them off would break shaping. */
const JOINS_PREVIOUS = /[\p{M}\u200C\u200D]/u
const LETTER = /\p{L}/u

const fontFor = <F extends RunFont>(char: string, face: RunFace<F>, tag: string, previous?: F): F => {
  const script = scriptOf(char, tag)
  const own = script ? face.scripts[script] : undefined
  if (own) return own
  const code = char.codePointAt(0)!
  if (previous && JOINS_PREVIOUS.test(char)) return previous
  // Spaces, digits and punctuation stay in the run they are in, so an Arabic phrase or a Hindi
  // clue is one run: one shaping context, one direction.
  if (previous && !LETTER.test(char) && previous.chars.has(code)) return previous
  return [face.primary, ...face.fallbacks, ...Object.values(face.scripts)].find((font) => font?.chars.has(code)) ?? face.primary
}

/** Logical text split into runs of one font each. */
export const fontRuns = <F extends RunFont>(text: string, face: RunFace<F>, tag: string): TextRun<F>[] => {
  const runs: TextRun<F>[] = []
  for (const char of text) {
    const last = runs.at(-1)
    const font = fontFor(char, face, tag, last?.font)
    if (last && last.font === font) last.text += char
    else runs.push({ text: char, font })
  }
  return runs
}

const STRONG_RTL = /[֐-ࣿיִ-﷿ﹰ-﻿]/

/** What `visualRuns` needs from a bidi implementation (`bidi-js`). */
export type Bidi = {
  getEmbeddingLevels: (text: string, direction: 'ltr' | 'rtl') => { levels: Uint8Array }
  getReorderedIndices: (text: string, levels: { levels: Uint8Array }) => number[]
  getMirroredCharacter: (char: string) => string | null
}

/**
 * A right-to-left line as runs in drawing order, left to right (Unicode bidi): numbers and Latin
 * words inside it stay left-to-right, brackets mirror. The font shaper (fontkit) reverses a run
 * of Arabic or Hebrew letters itself, so such a run is handed over in logical order — which its
 * joining needs — and only a run without those letters is reversed here.
 */
export const visualRuns = <F extends RunFont>(text: string, face: RunFace<F>, tag: string, bidi: Bidi): TextRun<F>[] => {
  const levels = bidi.getEmbeddingLevels(text, 'rtl')
  const groups: { level: number; indices: number[] }[] = []
  for (const index of bidi.getReorderedIndices(text, levels)) {
    const level = levels.levels[index]!
    const last = groups.at(-1)
    if (last && last.level === level) last.indices.push(index)
    else groups.push({ level, indices: [index] })
  }
  return groups.flatMap(({ level, indices }) => {
    if (level % 2 === 0) return fontRuns(indices.map((index) => text[index]).join(''), face, tag)
    const logical = indices
      .reverse()
      .map((index) => bidi.getMirroredCharacter(text[index]!) ?? text[index])
      .join('')
    return fontRuns(logical, face, tag)
      .reverse()
      .map((run) => (STRONG_RTL.test(run.text) ? run : { ...run, text: [...run.text].reverse().join('') }))
  })
}
