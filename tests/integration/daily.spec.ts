import { randomUUID } from 'node:crypto'
import request from 'supertest'
import { afterAll, describe, expect, it } from 'vitest'
import { createApp } from '../../server/src/app'
import { prisma } from '../../server/src/lib/prisma'
import { BILLING_CODE, DAILY_PRINT_CREDITS, FREE_MONTHLY_CREDITS, fromTenths, toTenths } from '../../server/src/lib/puzzle'
import { signSession } from '../../server/src/lib/session'
import { monthOf } from '../../server/src/services/billing'
import { buildDaily, type DailyView, getDailyView, utcDay } from '../../server/src/services/daily'
import { buildPuzzle } from '../../server/src/services/puzzleBuilder'

/**
 * The daily crossword (`services/daily.ts`): one per language per UTC day, from the daily
 * reserve. German only, so no other file's pool is touched.
 */
const app = createApp()
const ORIGIN = 'http://localhost:7007'
const LOCALE = 'de'

afterAll(async () => {
  await prisma.$disconnect()
})

describe('the daily crossword', () => {
  it('builds one classic medium puzzle per day, from the reserve, and takes its words out of it', async () => {
    const today = utcDay(0)
    const id = await buildDaily(LOCALE, today)
    expect(await buildDaily(LOCALE, today)).toBe(id)
    expect(await prisma.dailyPuzzle.count({ where: { locale: LOCALE, date: today } })).toBe(1)

    const puzzle = await prisma.puzzle.findUniqueOrThrow({ where: { id } })
    expect(puzzle.format).toBe('classic')
    expect(puzzle.size).toBe('medium')
    const placed = await prisma.entry.findMany({ where: { id: { in: puzzle.entryIds } }, select: { dailyReserve: true } })
    expect(placed.every(({ dailyReserve }) => !dailyReserve)).toBe(true)
    // The reserve was filled from never-served words.
    expect(await prisma.entry.count({ where: { locale: LOCALE, dailyReserve: true } })).toBeGreaterThan(0)
  })

  it('serves today without answers, yesterday with them, and never tomorrow', async () => {
    const yesterdayId = await buildDaily(LOCALE, utcDay(-1))
    const tomorrowId = await buildDaily(LOCALE, utcDay(1))

    const response = await request(app).get(`/daily/${LOCALE}`)
    expect(response.status).toBe(200)
    const view = response.body.value as DailyView
    expect(view.date).toBe(utcDay(0))
    expect(view.today?.date).toBe(utcDay(0))
    expect(view.today?.words.length).toBeGreaterThan(10)
    expect(JSON.stringify(view.today)).not.toContain('solution')
    expect(view.today?.words.every((word) => !('answer' in word))).toBe(true)

    expect(view.yesterday?.id).toBe(yesterdayId)
    for (const word of view.yesterday!.words) expect(word.answer.every(Boolean)).toBe(true)

    expect(JSON.stringify(view)).not.toContain(tomorrowId)
    expect(view.previous.map(({ id }) => id)).toEqual([yesterdayId])
  })

  it('keeps custom puzzles away from the reserve', async () => {
    const reserved = new Set(
      (await prisma.entry.findMany({ where: { locale: LOCALE, dailyReserve: true }, select: { id: true } })).map(({ id }) => id)
    )
    expect(reserved.size).toBeGreaterThan(0)
    for (let round = 0; round < 3; round++) {
      const puzzle = await buildPuzzle({ locale: LOCALE, format: 'scanword', topic: 'any', difficulty: 2, size: 'small', exclude: [] })
      expect(puzzle.words.filter(({ entryId }) => reserved.has(entryId))).toEqual([])
    }
  })

  it('answers an unknown language with 400', async () => {
    expect((await request(app).get('/daily/xx')).status).toBe(400)
  })

  it('is empty, not an error, before the first daily', async () => {
    const view = await getDailyView('sw')
    expect(view).toEqual({ date: utcDay(0), today: null, yesterday: null, previous: [] })
  })
})

const printDaily = (id: string, cookie: string, ip: string, body: object = {}) =>
  request(app).post(`/puzzles/${id}/print`).set('Origin', ORIGIN).set('X-Forwarded-For', ip).set('Cookie', cookie).send(body)

const spendReceipt = (id: string, cookie: string, ip: string, receipt: string) =>
  request(app).post(`/puzzles/${id}/print/${receipt}/done`).set('Origin', ORIGIN).set('X-Forwarded-For', ip).set('Cookie', cookie).send({})

const guestCookieOf = (response: request.Response): string => {
  const cookies = ([] as string[]).concat(response.headers['set-cookie'] ?? [])
  return cookies.find((cookie) => cookie.startsWith('crossword-guest='))!.split(';')[0]!
}

const freeSpentBy = async (holder: string) =>
  fromTenths((await prisma.freeSpend.aggregate({ where: { month: monthOf(), holder }, _sum: { amount: true } }))._sum.amount ?? 0)

const newUser = async (credits = 0) => {
  const user = await prisma.user.create({
    data: { email: `${randomUUID()}@test.local`, fullName: 'Printer', emailVerifiedAt: new Date(), credits: toTenths(credits) },
  })
  return { user, cookie: `crossword-session=${signSession({ userId: user.id, tokenVersion: user.tokenVersion })}` }
}

describe('saving a daily crossword as PDF', () => {
  it('marks a daily as one, and no other puzzle', async () => {
    const id = await buildDaily(LOCALE, utcDay(-3))
    expect((await request(app).get(`/puzzles/${id}`)).body.value.daily).toBe(true)
    const pool = await buildPuzzle({ locale: LOCALE, format: 'classic', topic: 'any', difficulty: 1, size: 'small', exclude: [] })
    expect((await request(app).get(`/puzzles/${pool.id}`)).body.value.daily).toBeUndefined()
  })

  it('charges a guest from the free credits, with a receipt', async () => {
    const id = await buildDaily(LOCALE, utcDay(-3))
    const response = await printDaily(id, '', '10.4.0.1')
    expect(response.status).toBe(200)
    const { receipt, charged, billing } = response.body.value
    expect(receipt).toMatch(/^[A-Za-z0-9_-]{22}$/)
    expect(charged).toBe(true)
    expect(billing).toMatchObject({ signedIn: false, freeCredits: FREE_MONTHLY_CREDITS - DAILY_PRINT_CREDITS })
    const holder = `guest:${guestCookieOf(response).split('=')[1]}`
    expect(await freeSpentBy(holder)).toBe(DAILY_PRINT_CREDITS)
    expect(await prisma.freeSpend.findFirst({ where: { holder } })).toMatchObject({ reason: 'dailyPrint', puzzleId: receipt })
    expect(await prisma.customPrint.findUnique({ where: { id: receipt } })).toMatchObject({ holder, contentKey: `daily:${id}`, lang: LOCALE, usedAt: null })
  })

  it('answers a retry with the receipt for free, until the PDF is reported made, then charges again', async () => {
    const id = await buildDaily(LOCALE, utcDay(-3))
    const first = await printDaily(id, '', '10.4.0.2')
    const guest = guestCookieOf(first)
    const holder = `guest:${guest.split('=')[1]}`
    const { receipt } = first.body.value

    expect((await printDaily(id, guest, '10.4.0.2', { receipt })).body.value).toMatchObject({ receipt, charged: false })
    expect(await freeSpentBy(holder)).toBe(DAILY_PRINT_CREDITS)

    // Another day's daily is another print.
    const other = await buildDaily(LOCALE, utcDay(-4))
    expect((await printDaily(other, guest, '10.4.0.2', { receipt })).body.value.charged).toBe(true)
    expect(await freeSpentBy(holder)).toBe(2 * DAILY_PRINT_CREDITS)

    expect((await spendReceipt(id, guest, '10.4.0.2', receipt)).status).toBe(200)
    expect((await prisma.customPrint.findUniqueOrThrow({ where: { id: receipt } })).usedAt).not.toBeNull()
    // Eleven free credits pay for two PDFs: the third needs an account.
    const third = await printDaily(id, guest, '10.4.0.2', { receipt })
    expect(third.status).toBe(402)
    expect(third.body.error.code).toBe(BILLING_CODE.signInRequired)
  })

  it('takes bought credits once the free ones are spent, with a ledger row', async () => {
    const id = await buildDaily(LOCALE, utcDay(-3))
    const { user, cookie } = await newUser(20)
    await prisma.freeSpend.create({
      data: { month: monthOf(), holder: `user:${user.id}`, ipKey: 'ip:test', puzzleId: 'earlier', amount: toTenths(FREE_MONTHLY_CREDITS) },
    })
    const response = await printDaily(id, cookie, '10.4.0.3')
    expect(response.status).toBe(200)
    expect(response.body.value.billing).toMatchObject({ signedIn: true, credits: 20 - DAILY_PRINT_CREDITS, freeCredits: 0 })
    expect(await prisma.creditEntry.findMany({ where: { userId: user.id } })).toMatchObject([
      { delta: -toTenths(DAILY_PRINT_CREDITS), balanceAfter: toTenths(20 - DAILY_PRINT_CREDITS), reason: 'dailyPrint', puzzleId: response.body.value.receipt },
    ])
  })

  it('refuses what the credits cannot cover, and writes no receipt', async () => {
    const id = await buildDaily(LOCALE, utcDay(-3))
    const { user, cookie } = await newUser(2)
    await prisma.freeSpend.create({
      data: { month: monthOf(), holder: `user:${user.id}`, ipKey: 'ip:test', puzzleId: 'earlier', amount: toTenths(FREE_MONTHLY_CREDITS) },
    })
    const before = await prisma.customPrint.count()
    const response = await printDaily(id, cookie, '10.4.0.4')
    expect(response.status).toBe(402)
    expect(response.body.error.code).toBe(BILLING_CODE.insufficientCredits)
    expect(await prisma.customPrint.count()).toBe(before)
  })

  it('charges nothing for a puzzle that is not a daily, a malformed id or receipt', async () => {
    const pool = await buildPuzzle({ locale: LOCALE, format: 'classic', topic: 'any', difficulty: 1, size: 'small', exclude: [] })
    const response = await printDaily(pool.id, '', '10.4.0.5')
    expect(response.status).toBe(404)
    const id = await buildDaily(LOCALE, utcDay(-3))
    expect((await printDaily(id, '', '10.4.0.5', { receipt: 'short' })).status).toBe(400)
    expect((await printDaily('bad!', '', '10.4.0.5')).status).toBe(400)
    expect((await spendReceipt(id, '', '10.4.0.5', 'short')).status).toBe(400)
  })
})
