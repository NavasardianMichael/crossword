import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { createApp } from '../../server/src/app'
import type { CustomLayoutView } from '../../server/src/lib/custom'

/**
 * The custom maker's preview (`POST /custom/layout`): stateless and free, the creator's own words
 * in any language. Touches no table.
 */
const app = createApp()
const ORIGIN = 'http://localhost:7007'

const ITEMS = [
  { answer: 'Planet', clue: 'Earth is one' },
  { answer: 'orbit', clue: 'A path around a star' },
  { answer: 'comet', clue: 'An icy visitor with a tail' },
  { answer: 'moon', clue: 'It lights the night' },
  { answer: 'star', clue: 'The Sun is one' },
  { answer: 'meteor', clue: 'A shooting star' },
]

const layout = (body: object) => request(app).post('/custom/layout').set('Origin', ORIGIN).send(body)

describe('POST /custom/layout', () => {
  it('lays out every word, the same way for the same seed', async () => {
    const first = await layout({ lang: 'en', format: 'classic', seed: 7, items: ITEMS })
    expect(first.status).toBe(200)
    const view = first.body.value as CustomLayoutView
    if (!view.ok) throw new Error(`expected a grid, got ${view.reason}`)
    expect(view.grid.words.map(({ id }) => id).sort()).toEqual([0, 1, 2, 3, 4, 5])
    expect(view.grid.solution.filter(Boolean).length).toBeGreaterThan(0)

    const again = await layout({ lang: 'en', format: 'classic', seed: 7, items: ITEMS })
    expect(again.body.value).toEqual(view)
  })

  it('takes any language tag and splits its words into grapheme cells', async () => {
    const georgian = [
      { answer: 'მზე', clue: 'ცაზე ანათებს' },
      { answer: 'მთვარე', clue: 'ღამის შუქი' },
      { answer: 'ვარსკვლავი', clue: 'ციმციმებს' },
      { answer: 'ზღვა', clue: 'დიდი წყალი' },
      { answer: 'მთა', clue: 'მაღალი ადგილი' },
    ]
    const response = await layout({ lang: 'ka', format: 'classic', seed: 1, items: georgian })
    expect(response.status).toBe(200)
    expect(response.body.value.ok).toBe(true)
  })

  it('names the words that share no letter with the rest', async () => {
    const items = [...ITEMS.slice(0, 5), { answer: 'xyz', clue: 'Not a word' }]
    const response = await layout({ lang: 'en', format: 'classic', seed: 1, items })
    expect(response.body.value).toEqual({ ok: false, reason: 'unconnectable', words: [5] })
  })

  it('refuses a list the editor would not send', async () => {
    const tooFew = await layout({ lang: 'en', format: 'classic', seed: 1, items: ITEMS.slice(0, 4) })
    expect(tooFew.status).toBe(400)
    const twoWords = await layout({ lang: 'en', format: 'classic', seed: 1, items: [...ITEMS, { answer: 'ice cream', clue: 'Cold' }] })
    expect(twoWords.status).toBe(400)
    const longClue = await layout({ lang: 'en', format: 'scanword', seed: 1, items: [...ITEMS, { answer: 'sun', clue: 'A very long clue that does not fit a cell' }] })
    expect(longClue.status).toBe(400)
    const blank = await layout({ lang: 'en', format: 'classic', seed: 1, items: [...ITEMS, { answer: '', clue: '' }] })
    expect(blank.status).toBe(400)
  })

  it('refuses a bad language, format or seed', async () => {
    expect((await layout({ lang: 'not a tag', format: 'classic', seed: 1, items: ITEMS })).status).toBe(400)
    expect((await layout({ lang: 'en', format: 'grid', seed: 1, items: ITEMS })).status).toBe(400)
    expect((await layout({ lang: 'en', format: 'classic', seed: -1, items: ITEMS })).status).toBe(400)
  })
})
