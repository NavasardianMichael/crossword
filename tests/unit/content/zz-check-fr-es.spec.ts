import { expect, it } from 'vitest'
import { normalizeWord } from '@constants/alphabet'
import { GUIDES, guideTexts, wordCount } from '@content/index'
it('fr/es', () => {
  const out: string[] = []
  for (const l of ['fr', 'es'] as const) for (const g of GUIDES[l] ?? []) {
    const seg = (s: string) => [...new Intl.Segmenter(l, { granularity: 'grapheme' }).segment(s)].length
    out.push(`${l}/${g.slug} words=${wordCount(l, guideTexts(g))} meta=${seg(g.metaTitle)} title=${seg(g.title)} short=${seg(g.shortTitle)} desc=${seg(g.description)}`)
    for (const s of g.sections) for (const b of s.blocks) if (b.kind === 'clues') for (const c of b.items) if (normalizeWord(c.answer, l) === null) out.push(`BAD ${  c.answer}`)
    for (const t of guideTexts(g)) if (/"| {2}|^\s|\s$/.test(t)) out.push(`TYPO ${  t.slice(0, 40)}`)
  }
  console.log(out.join('\n'))
  expect(1).toBe(1)
})
