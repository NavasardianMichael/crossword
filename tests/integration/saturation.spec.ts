import { afterAll, beforeEach, describe, expect, it } from 'vitest'
import { prisma } from '../../server/src/lib/prisma'
import { isSaturated } from '../../server/src/services/entryPool'

/** When a bucket pauses: its last batches brought next to nothing for the money (`isSaturated`). */
const slice = { locale: 'fi', topic: 'sport', difficulty: 2 } as const

const log = (batches: { verified: number; inserted: number }[]) =>
  prisma.generationLog.createMany({
    data: batches.map((batch) => ({
      ...slice,
      ...batch,
      subtopic: 'x',
      letters: [],
      model: 'test',
      promptVariant: 'test',
      calls: 0,
      returned: 25,
      valid: 25,
      mergedClues: 0,
      ms: 1,
    })),
  })

const saturated = () => isSaturated(slice.locale, slice.topic, slice.difficulty)

beforeEach(() => prisma.generationLog.deleteMany({ where: slice }))
afterAll(async () => {
  await prisma.generationLog.deleteMany({ where: slice })
  await prisma.$disconnect()
})

describe('isSaturated', () => {
  it('keeps going when a strict judge passed few words but they were new', async () => {
    await log([{ verified: 5, inserted: 4 }, { verified: 4, inserted: 3 }, { verified: 6, inserted: 5 }])
    expect(await saturated()).toBe(false)
  })

  it('pauses when the words that passed are mostly in the pool already', async () => {
    await log([{ verified: 22, inserted: 3 }, { verified: 20, inserted: 2 }, { verified: 21, inserted: 4 }])
    expect(await saturated()).toBe(true)
  })

  it('pauses when the batches bring under one new word each, even if nothing passed', async () => {
    await log([{ verified: 0, inserted: 0 }, { verified: 1, inserted: 1 }, { verified: 0, inserted: 0 }])
    expect(await saturated()).toBe(true)
  })

  it('waits for three batches before judging a bucket', async () => {
    await log([{ verified: 0, inserted: 0 }, { verified: 0, inserted: 0 }])
    expect(await saturated()).toBe(false)
  })
})
