import { randomUUID } from 'node:crypto'
import request from 'supertest'
import { afterAll, describe, expect, it } from 'vitest'
import { createApp } from '../../server/src/app'
import { CUSTOM_MAX_PROJECTS, type CustomLayoutView, type CustomProjectRecord } from '../../server/src/lib/custom'
import { hashPassword } from '../../server/src/lib/password'
import { prisma } from '../../server/src/lib/prisma'
import { BILLING_CODE, CUSTOM_ACTION_CREDITS, FREE_MONTHLY_CREDITS, fromTenths, toTenths } from '../../server/src/lib/puzzle'
import { signSession } from '../../server/src/lib/session'
import { monthOf } from '../../server/src/services/billing'
import { PRINT_RECEIPT_MS } from '../../server/src/services/custom'

/**
 * The custom maker: the preview (`POST /custom/layout`), stateless and free, in any language; and
 * the paid print (`POST /custom/print`), whose receipt lets a failed PDF be fetched again for free; and
 * publishing (`POST /custom/publish`): the page, republishing, solves and the creator's results; and
 * the account's projects (`/custom/projects`) and a guest's pages moving to the account on sign-in.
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

afterAll(async () => {
  await prisma.$disconnect()
})

const print = (cookie: string, ip: string, body: object) =>
  request(app).post('/custom/print').set('Origin', ORIGIN).set('X-Forwarded-For', ip).set('Cookie', cookie).send(body)

const spend = (cookie: string, ip: string, receipt: string) =>
  request(app).post(`/custom/print/${receipt}/done`).set('Origin', ORIGIN).set('X-Forwarded-For', ip).set('Cookie', cookie).send({})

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

const PRINT = { lang: 'en', format: 'classic', seed: 7, items: ITEMS }

describe('POST /custom/print', () => {
  it('charges a guest from the free credits and answers with the preview grid and a receipt', async () => {
    const response = await print('', '10.1.0.1', PRINT)
    expect(response.status).toBe(200)
    const { receipt, grid, charged, billing } = response.body.value
    expect(receipt).toMatch(/^[A-Za-z0-9_-]{22}$/)
    expect(charged).toBe(true)
    expect(billing).toMatchObject({ signedIn: false, freeCredits: FREE_MONTHLY_CREDITS - CUSTOM_ACTION_CREDITS })

    const preview = (await layout(PRINT)).body.value as CustomLayoutView
    if (!preview.ok) throw new Error('expected a grid')
    expect(grid).toEqual(preview.grid)

    const guestId = guestCookieOf(response).split('=')[1]
    expect(await freeSpentBy(`guest:${guestId}`)).toBe(CUSTOM_ACTION_CREDITS)
    expect(await prisma.freeSpend.findFirst({ where: { holder: `guest:${guestId}` } })).toMatchObject({ reason: 'customPrint', puzzleId: receipt })
    expect(await prisma.customPrint.findUnique({ where: { id: receipt } })).toMatchObject({ holder: `guest:${guestId}`, lang: 'en', words: ITEMS.length, usedAt: null })
  })

  it('answers a retry with the receipt for free, until the PDF is reported made', async () => {
    const first = await print('', '10.1.0.2', PRINT)
    const guest = guestCookieOf(first)
    const holder = `guest:${guest.split('=')[1]}`
    const { receipt } = first.body.value

    const retry = await print(guest, '10.1.0.2', { ...PRINT, receipt })
    expect(retry.body.value).toMatchObject({ receipt, charged: false })
    expect(await freeSpentBy(holder)).toBe(CUSTOM_ACTION_CREDITS)

    // Other words, or someone else's device, pay again.
    const changed = await print(guest, '10.1.0.2', { ...PRINT, seed: 8, receipt })
    expect(changed.body.value.charged).toBe(true)
    expect(changed.body.value.receipt).not.toBe(receipt)
    expect(await freeSpentBy(holder)).toBe(2 * CUSTOM_ACTION_CREDITS)
    const stranger = await print('', '10.1.0.3', { ...PRINT, receipt })
    expect(stranger.body.value).toMatchObject({ charged: true })

    // Spent: another copy is a new print. A stranger cannot spend it.
    expect((await spend('', '10.1.0.4', receipt)).status).toBe(200)
    expect((await prisma.customPrint.findUniqueOrThrow({ where: { id: receipt } })).usedAt).toBeNull()
    expect((await spend(guest, '10.1.0.2', receipt)).status).toBe(200)
    expect((await prisma.customPrint.findUniqueOrThrow({ where: { id: receipt } })).usedAt).not.toBeNull()
    const after = await print(guest, '10.1.0.2', { ...PRINT, receipt })
    expect(after.status).toBe(402)
    expect(after.body.error.code).toBe(BILLING_CODE.signInRequired)
  })

  it('charges again once the receipt is older than 10 minutes', async () => {
    const { user, cookie } = await newUser(20)
    const first = await print(cookie, '10.1.0.5', PRINT)
    const { receipt } = first.body.value
    await prisma.customPrint.update({ where: { id: receipt }, data: { createdAt: new Date(Date.now() - PRINT_RECEIPT_MS - 1000) } })
    const late = await print(cookie, '10.1.0.5', { ...PRINT, receipt })
    expect(late.body.value.charged).toBe(true)
    expect(await freeSpentBy(`user:${user.id}`)).toBe(2 * CUSTOM_ACTION_CREDITS)
  })

  it('takes bought credits once the free ones are spent, with a ledger row', async () => {
    const { user, cookie } = await newUser(20)
    await prisma.freeSpend.create({
      data: { month: monthOf(), holder: `user:${user.id}`, ipKey: 'ip:test', puzzleId: 'earlier', amount: toTenths(FREE_MONTHLY_CREDITS) },
    })
    const response = await print(cookie, '10.1.0.6', PRINT)
    expect(response.status).toBe(200)
    expect(response.body.value.billing).toMatchObject({ signedIn: true, credits: 20 - CUSTOM_ACTION_CREDITS, freeCredits: 0 })
    expect(await prisma.creditEntry.findMany({ where: { userId: user.id } })).toMatchObject([
      { delta: -toTenths(CUSTOM_ACTION_CREDITS), balanceAfter: toTenths(20 - CUSTOM_ACTION_CREDITS), reason: 'customPrint', puzzleId: response.body.value.receipt },
    ])
  })

  it('refuses what the credits cannot cover, and writes no receipt', async () => {
    const { user, cookie } = await newUser(2)
    await prisma.freeSpend.create({
      data: { month: monthOf(), holder: `user:${user.id}`, ipKey: 'ip:test', puzzleId: 'earlier', amount: toTenths(FREE_MONTHLY_CREDITS - 1) },
    })
    const before = await prisma.customPrint.count()
    const response = await print(cookie, '10.1.0.7', PRINT)
    expect(response.status).toBe(402)
    expect(response.body.error.code).toBe(BILLING_CODE.insufficientCredits)
    expect(await prisma.customPrint.count()).toBe(before)
    expect(await freeSpentBy(`user:${user.id}`)).toBe(FREE_MONTHLY_CREDITS - 1)
  })

  it('refuses words that do not lay out, and a malformed receipt, charging nothing', async () => {
    const unconnectable = await print('', '10.1.0.8', { ...PRINT, items: [...ITEMS.slice(0, 5), { answer: 'xyz', clue: 'Not a word' }] })
    expect(unconnectable.status).toBe(400)
    expect(guestCookieOf(unconnectable)).toBeTruthy()
    expect(await freeSpentBy(`guest:${guestCookieOf(unconnectable).split('=')[1]}`)).toBe(0)
    expect((await print('', '10.1.0.8', { ...PRINT, receipt: 'short' })).status).toBe(400)
    expect((await spend('', '10.1.0.8', 'short')).status).toBe(400)
  })
})

const publish = (cookie: string, ip: string, body: object) =>
  request(app).post('/custom/publish').set('Origin', ORIGIN).set('X-Forwarded-For', ip).set('Cookie', cookie).send(body)

const solve = (cookie: string, ip: string, id: string, body: object) =>
  request(app).post(`/custom/puzzles/${id}/solve`).set('Origin', ORIGIN).set('X-Forwarded-For', ip).set('Cookie', cookie).send(body)

const results = (cookie: string, id: string) => request(app).get(`/custom/puzzles/${id}/results`).set('Cookie', cookie)

const PUBLISH = {
  ...PRINT,
  title: '  Space  words ',
  instructions: 'Fill in\r\nthe grid.',
  wordBank: true,
  helpAllowed: false,
  completionMessage: 'Well done!',
  projectId: 'abcdefABCDEF',
}

describe('POST /custom/publish', () => {
  it('charges, stores the page the server laid out, and serves it', async () => {
    const response = await publish('', '10.2.0.1', PUBLISH)
    expect(response.status).toBe(201)
    const { id, version, billing } = response.body.value
    expect(id).toMatch(/^[0-9A-Za-z]{10}$/)
    expect(version).toBe(1)
    expect(billing).toMatchObject({ freeCredits: FREE_MONTHLY_CREDITS - CUSTOM_ACTION_CREDITS })
    const holder = `guest:${guestCookieOf(response).split('=')[1]}`
    expect(await prisma.freeSpend.findFirst({ where: { holder } })).toMatchObject({ reason: 'customPublish', puzzleId: `${id}:1` })

    const page = await request(app).get(`/custom/puzzles/${id}`)
    expect(page.status).toBe(200)
    const preview = (await layout(PRINT)).body.value as CustomLayoutView
    if (!preview.ok) throw new Error('expected a grid')
    expect(page.body.value).toMatchObject({
      id,
      version: 1,
      lang: 'en',
      format: 'classic',
      title: 'Space words',
      instructions: 'Fill in\nthe grid.',
      wordBank: true,
      helpAllowed: false,
      completionMessage: 'Well done!',
      cells: preview.grid.cells,
      solution: preview.grid.solution,
    })
    const words = page.body.value.words as { id: number; clue: string }[]
    expect(words.map((word) => word.clue)).toEqual(words.map((word) => ITEMS[word.id]!.clue))
    expect(await prisma.customPuzzle.findUnique({ where: { id } })).toMatchObject({ ownerHolder: holder, projectId: 'abcdefABCDEF' })
  })

  it('republishes under the same link for its holder only, version up, charged again', async () => {
    const { user, cookie } = await newUser(20)
    const first = await publish(cookie, '10.2.0.2', PUBLISH)
    const { id } = first.body.value
    const again = await publish(cookie, '10.2.0.2', { ...PUBLISH, puzzleId: id, seed: 9, helpAllowed: true })
    expect(again.status).toBe(200)
    expect(again.body.value).toMatchObject({ id, version: 2 })
    expect(await freeSpentBy(`user:${user.id}`)).toBe(2 * CUSTOM_ACTION_CREDITS)
    expect((await request(app).get(`/custom/puzzles/${id}`)).body.value).toMatchObject({ version: 2, helpAllowed: true })

    const stranger = await publish('', '10.2.0.3', { ...PUBLISH, puzzleId: id })
    expect(stranger.status).toBe(403)
    expect(await freeSpentBy(`guest:${guestCookieOf(stranger).split('=')[1]}`)).toBe(0)
    expect((await publish(cookie, '10.2.0.2', { ...PUBLISH, puzzleId: 'Nonexist00' })).status).toBe(404)
    expect((await prisma.customPuzzle.findUniqueOrThrow({ where: { id } })).version).toBe(2)
  })

  it('refuses what the credits cannot cover, and stores nothing', async () => {
    const { user, cookie } = await newUser(0)
    await prisma.freeSpend.create({
      data: { month: monthOf(), holder: `user:${user.id}`, ipKey: 'ip:test', puzzleId: 'earlier', amount: toTenths(FREE_MONTHLY_CREDITS) },
    })
    const before = await prisma.customPuzzle.count()
    const response = await publish(cookie, '10.2.0.4', PUBLISH)
    expect(response.status).toBe(402)
    expect(response.body.error.code).toBe(BILLING_CODE.insufficientCredits)
    expect(await prisma.customPuzzle.count()).toBe(before)
  })

  it('refuses bad extras and ids', async () => {
    expect((await publish('', '10.2.0.5', { ...PUBLISH, title: 'x'.repeat(81) })).status).toBe(400)
    expect((await publish('', '10.2.0.5', { ...PUBLISH, helpAllowed: 'yes' })).status).toBe(400)
    expect((await publish('', '10.2.0.5', { ...PUBLISH, puzzleId: '../etc' })).status).toBe(400)
    expect((await publish('', '10.2.0.5', { ...PUBLISH, projectId: 'short' })).status).toBe(400)
    expect((await request(app).get('/custom/puzzles/Nonexist00')).status).toBe(404)
  })
})

describe('Custom puzzle solves and results', () => {
  it('keeps one solve per device and version, and shows names, times and counts to the creator only', async () => {
    const { cookie: owner } = await newUser(20)
    const { id } = (await publish(owner, '10.3.0.1', PUBLISH)).body.value
    expect((await request(app).post(`/custom/puzzles/${id}/start`).set('Origin', ORIGIN).send({})).status).toBe(200)

    const first = await solve('', '10.3.0.2', id, { version: 1, seconds: 95, helped: false })
    expect(first.body.value).toEqual({ recorded: true })
    const solver = guestCookieOf(first)
    // The name comes after; the time stays the first one.
    await solve(solver, '10.3.0.2', id, { version: 1, seconds: 400, helped: true, name: ' Ann ' })
    await solve('', '10.3.0.3', id, { version: 1, seconds: 60, helped: true, name: 'Bo' })

    const seen = await results(owner, id)
    expect(seen.status).toBe(200)
    expect(seen.body.value).toMatchObject({
      version: 1,
      playCount: 1,
      solveCount: 2,
      solves: [
        { name: 'Bo', seconds: 60, helped: true, version: 1 },
        { name: 'Ann', seconds: 95, helped: false, version: 1 },
      ],
    })
    expect((await results(solver, id)).status).toBe(403)

    // After a republish, a solve of the old version is not counted.
    await publish(owner, '10.3.0.1', { ...PUBLISH, puzzleId: id })
    expect((await solve(solver, '10.3.0.2', id, { version: 1, seconds: 30, helped: false })).body.value).toEqual({ recorded: false })
    expect((await results(owner, id)).body.value).toMatchObject({ version: 2, solveCount: 2 })
  })

  it('refuses a malformed solve', async () => {
    const { cookie } = await newUser(20)
    const { id } = (await publish(cookie, '10.3.0.4', PUBLISH)).body.value
    expect((await solve('', '10.3.0.5', id, { version: 1, seconds: -1, helped: false })).status).toBe(400)
    expect((await solve('', '10.3.0.5', id, { version: 1, seconds: 10, helped: false, name: 'x'.repeat(41) })).status).toBe(400)
    expect((await solve('', '10.3.0.5', 'Nonexist00', { version: 1, seconds: 10, helped: false })).status).toBe(404)
  })
})

const project = (overrides: Partial<CustomProjectRecord> = {}): CustomProjectRecord => ({
  id: 'Proj00000001',
  title: 'Space',
  instructions: '',
  lang: 'en',
  format: 'classic',
  items: [...ITEMS, { answer: '', clue: '' }],
  wordBank: false,
  answerKey: true,
  helpAllowed: true,
  completionMessage: '',
  seed: 7,
  published: null,
  createdAt: 1_765_000_000_000,
  updatedAt: 1_765_000_100_000,
  ...overrides,
})

const saveProjects = (cookie: string, body: object) =>
  request(app).post('/custom/projects').set('Origin', ORIGIN).set('X-Forwarded-For', '10.4.0.1').set('Cookie', cookie).send(body)
const stamps = (cookie: string) => request(app).get('/custom/projects').set('Cookie', cookie)
const records = (cookie: string, ids: string[]) => request(app).get(`/custom/projects/records?ids=${ids.join(',')}`).set('Cookie', cookie)

describe('/custom/projects', () => {
  it('keeps a project for the account and gives it back, to that account only', async () => {
    const { cookie } = await newUser()
    const sent = project({ published: { id: 'AbCdE12345', version: 2, key: 'k1' } })
    const saved = await saveProjects(cookie, { projects: [sent] })
    expect(saved.status).toBe(200)
    expect(saved.body.value).toEqual([{ id: sent.id, status: 'kept' }])

    expect((await stamps(cookie)).body.value).toEqual([{ id: sent.id, updatedAt: sent.updatedAt }])
    expect((await records(cookie, [sent.id, 'Unknown00000'])).body.value).toEqual([sent])

    const other = await newUser()
    expect((await stamps(other.cookie)).body.value).toEqual([])
    expect((await records(other.cookie, [sent.id])).body.value).toEqual([])
    // The same id in another account is another project.
    expect((await saveProjects(other.cookie, { projects: [project({ title: 'Theirs' })] })).body.value).toEqual([{ id: sent.id, status: 'kept' }])
    expect((await records(cookie, [sent.id])).body.value[0].title).toBe('Space')
  })

  it('lets the latest edit win, and sends the later one back', async () => {
    const { cookie } = await newUser()
    await saveProjects(cookie, { projects: [project()] })
    const later = project({ title: 'Later', updatedAt: 1_765_000_200_000, published: { id: 'AbCdE12345', version: 1, key: 'k' } })
    expect((await saveProjects(cookie, { projects: [later] })).body.value).toEqual([{ id: later.id, status: 'kept' }])

    const older = project({ title: 'Older', updatedAt: 1_765_000_150_000 })
    expect((await saveProjects(cookie, { projects: [older] })).body.value).toEqual([{ id: older.id, status: 'newer', project: later }])
    // An unpublished edit clears the page it pointed to.
    const latest = project({ title: 'Latest', updatedAt: 1_765_000_300_000 })
    await saveProjects(cookie, { projects: [latest] })
    expect((await records(cookie, [latest.id])).body.value).toEqual([latest])
  })

  it('deletes projects deleted on a device', async () => {
    const { cookie } = await newUser()
    const a = project({ id: 'ProjA0000001' })
    const b = project({ id: 'ProjB0000001' })
    await saveProjects(cookie, { projects: [a, b] })
    expect((await saveProjects(cookie, { projects: [], deleted: [a.id] })).status).toBe(200)
    expect((await stamps(cookie)).body.value).toEqual([{ id: b.id, updatedAt: b.updatedAt }])
  })

  it('stops taking new projects at the limit', async () => {
    const { user, cookie } = await newUser()
    const { id: _id, items, published: _published, createdAt, updatedAt, ...columns } = project()
    await prisma.customProject.createMany({
      data: Array.from({ length: CUSTOM_MAX_PROJECTS }, (_, index) => ({
        ...columns,
        id: `Full${String(index).padStart(8, '0')}`,
        userId: user.id,
        items,
        createdAt: new Date(createdAt),
        editedAt: new Date(updatedAt),
      })),
    })
    expect((await saveProjects(cookie, { projects: [project()] })).body.value).toEqual([{ id: 'Proj00000001', status: 'full' }])
    // An edit to one it holds still goes in.
    const edited = project({ id: 'Full00000003', updatedAt: updatedAt + 1 })
    expect((await saveProjects(cookie, { projects: [edited] })).body.value).toEqual([{ id: edited.id, status: 'kept' }])
  })

  it('is for accounts, and refuses what a device would not send', async () => {
    expect((await stamps('')).status).toBe(401)
    expect((await saveProjects('', { projects: [project()] })).status).toBe(401)
    const { cookie } = await newUser()
    const bad = [
      { projects: [project({ id: 'short' })] },
      { projects: [project({ lang: 'not a tag' })] },
      { projects: [project({ items: [{ answer: 'x'.repeat(61), clue: '' }] })] },
      { projects: [project({ title: 'x'.repeat(81) })] },
      { projects: [project({ seed: -1 })] },
      { projects: [project({ published: { id: 'bad', version: 1, key: 'k' } })] },
      { projects: [project({ updatedAt: 0 })] },
      { projects: [project(), project()] },
      { projects: Array.from({ length: 11 }, (_, index) => project({ id: `Many${String(index).padStart(8, '0')}` })) },
      { projects: [], deleted: ['nope'] },
    ]
    for (const body of bad) expect((await saveProjects(cookie, body)).status).toBe(400)
    expect((await records(cookie, ['bad'])).status).toBe(400)
  })
})

describe('signing in after publishing as a guest', () => {
  it('moves the guest device’s pages to the account', async () => {
    const guestPublish = await publish('', '10.5.0.1', PUBLISH)
    const guest = guestCookieOf(guestPublish)
    const { id } = guestPublish.body.value
    const otherGuest = (await publish('', '10.5.0.2', PUBLISH)).body.value.id as string

    const email = `${randomUUID()}@test.local`
    await prisma.user.create({ data: { email, fullName: 'Creator', passwordHash: await hashPassword('a long passphrase 42'), emailVerifiedAt: new Date(), credits: toTenths(20) } })
    const login = await request(app).post('/identity/login').set('Origin', ORIGIN).set('Cookie', guest).send({ email, password: 'a long passphrase 42' })
    expect(login.status).toBe(200)
    const session = ([] as string[]).concat(login.headers['set-cookie'] ?? []).find((cookie) => cookie.startsWith('crossword-session='))!.split(';')[0]!

    expect((await results(session, id)).status).toBe(200)
    expect((await publish(session, '10.5.0.1', { ...PUBLISH, puzzleId: id })).body.value).toMatchObject({ id, version: 2 })
    // The guest cookie no longer holds it; another device's guest page never moved.
    expect((await results(guest, id)).status).toBe(403)
    expect((await results(session, otherGuest)).status).toBe(403)
  })
})

const TEN = [
  ['planet', 'Earth is one'],
  ['orbit', 'A path around a star'],
  ['comet', 'An icy visitor with a tail'],
  ['moon', 'It lights the night'],
  ['star', 'The Sun is one'],
  ['meteor', 'A shooting star'],
  ['nebula', 'A cloud where stars are born'],
  ['rocket', 'It goes to space'],
  ['galaxy', 'The Milky Way is one'],
  ['crater', 'A hole left by an impact'],
].map(([answer, clue]) => ({ answer: answer!, clue: clue! }))

const listing = (cookie: string, id: string) => request(app).get(`/custom/puzzles/${id}/listing`).set('Cookie', cookie)
const setPublic = (cookie: string, id: string, isPublic: boolean) =>
  request(app).post(`/custom/puzzles/${id}/listing`).set('Origin', ORIGIN).set('Cookie', cookie).send({ isPublic })
const report = (ip: string, id: string, body: object) =>
  request(app).post(`/custom/puzzles/${id}/report`).set('Origin', ORIGIN).set('X-Forwarded-For', ip).send(body)
const gallery = (locale: string) => request(app).get(`/custom/gallery?locale=${locale}`)
const page = async (id: string) => (await request(app).get(`/custom/puzzles/${id}`)).body.value

/** A signed-in creator's public page of ten words, solved on `solvers` devices. */
const listedPuzzle = async (ip: string, { solvers = 3, lang = 'en' } = {}) => {
  const { user, cookie } = await newUser(40)
  const published = await publish(cookie, ip, { ...PUBLISH, lang, items: TEN, seed: 3 })
  expect(published.status).toBe(201)
  const { id } = published.body.value as { id: string }
  await setPublic(cookie, id, true)
  for (let device = 0; device < solvers; device++) {
    const solver = await newUser()
    await solve(solver.cookie, ip, id, { version: 1, seconds: 100 + device, helped: false })
  }
  return { user, cookie, id }
}

describe('the gallery', () => {
  it('lists a public page once it passes the checks, and shows it where its language lives', async () => {
    const { cookie, id } = await listedPuzzle('10.6.0.1', { solvers: 2 })
    expect((await listing(cookie, id)).body.value).toMatchObject({ isPublic: true, listed: false, words: 10, solves: 2, verified: true, openReports: 0 })
    expect((await page(id)).listed).toBe(false)

    const third = await newUser()
    await solve(third.cookie, '10.6.0.1', id, { version: 1, seconds: 90, helped: false })
    expect((await listing(cookie, id)).body.value).toMatchObject({ listed: true, solves: 3 })
    expect((await page(id)).listed).toBe(true)

    const en = (await gallery('en')).body.value
    expect(en.here.map(({ id: each }: { id: string }) => each)).toContain(id)
    expect(en.here.find(({ id: each }: { id: string }) => each === id)).toMatchObject({ title: 'Space words', lang: 'en', format: 'classic', words: 10, solveCount: 3 })
    expect((await gallery('ru')).body.value.other.map(({ id: each }: { id: string }) => each)).toContain(id)
    expect((await request(app).get('/custom/sitemap')).body.value.map(({ id: each }: { id: string }) => each)).toContain(id)

    // A republish starts a version with no solves: out until it passes again.
    await publish(cookie, '10.6.0.1', { ...PUBLISH, items: TEN, seed: 3, puzzleId: id })
    expect((await page(id)).listed).toBe(false)
    // Private again: never listed.
    expect((await setPublic(cookie, id, false)).body.value).toMatchObject({ isPublic: false, listed: false })
  })

  it('needs ten words, a verified email and a signed-in owner', async () => {
    const { cookie } = await newUser(40)
    const { id: short } = (await publish(cookie, '10.6.0.2', PUBLISH)).body.value
    await setPublic(cookie, short, true)
    for (let device = 0; device < 3; device++) await solve((await newUser()).cookie, '10.6.0.2', short, { version: 1, seconds: 50, helped: false })
    expect((await listing(cookie, short)).body.value).toMatchObject({ words: 6, solves: 3, listed: false })

    const { user, cookie: unverifiedCookie, id } = await listedPuzzle('10.6.0.3', { solvers: 0 })
    await prisma.user.update({ where: { id: user.id }, data: { emailVerifiedAt: null } })
    for (let device = 0; device < 3; device++) await solve((await newUser()).cookie, '10.6.0.3', id, { version: 1, seconds: 50, helped: false })
    expect((await listing(unverifiedCookie, id)).body.value).toMatchObject({ verified: false, listed: false })

    const guest = await publish('', '10.6.0.4', PUBLISH)
    const guestId = guest.body.value.id as string
    expect((await setPublic(guestCookieOf(guest), guestId, true)).status).toBe(401)
    expect((await setPublic((await newUser()).cookie, short, true)).status).toBe(403)
    expect((await listing((await newUser()).cookie, short)).status).toBe(403)
    expect((await setPublic(cookie, 'Nonexist00', true)).status).toBe(404)
  })
})

describe('reports of a published page', () => {
  it('takes a listed page out at the first report, and unlists it at the second', async () => {
    const { cookie, id } = await listedPuzzle('10.7.0.1')
    expect((await page(id)).listed).toBe(true)

    expect((await report('10.7.1.1', id, { reason: 'spam' })).status).toBe(200)
    expect((await listing(cookie, id)).body.value).toMatchObject({ listed: false, unlisted: false, openReports: 1 })
    // The same address again changes nothing.
    await report('10.7.1.1', id, { reason: 'spam' })
    expect((await listing(cookie, id)).body.value).toMatchObject({ unlisted: false, openReports: 1 })

    await report('10.7.1.2', id, { reason: 'other', note: 'Someone’s phone number' })
    expect((await listing(cookie, id)).body.value).toMatchObject({ listed: false, unlisted: true, openReports: 2 })
    expect((await request(app).get(`/custom/puzzles/${id}`)).status).toBe(200)
    expect((await prisma.customPuzzle.findUnique({ where: { id } }))!.reportCount).toBe(2)
  })

  it('unlists at once for an offensive one, even a page that is not public', async () => {
    const { cookie } = await newUser(20)
    const { id } = (await publish(cookie, '10.7.0.2', PUBLISH)).body.value
    await report('10.7.2.1', id, { reason: 'offensive' })
    expect((await listing(cookie, id)).body.value).toMatchObject({ unlisted: true })
    // Public later: never listed while unlisted.
    expect((await setPublic(cookie, id, true)).body.value).toMatchObject({ isPublic: true, listed: false, unlisted: true })
  })

  it('refuses a bad report', async () => {
    const { cookie } = await newUser(20)
    const { id } = (await publish(cookie, '10.7.0.3', PUBLISH)).body.value
    expect((await report('10.7.3.1', id, { reason: 'typo' })).status).toBe(400)
    expect((await report('10.7.3.1', id, { reason: 'other' })).status).toBe(400)
    expect((await report('10.7.3.1', id, { reason: 'other', note: 'x'.repeat(501) })).status).toBe(400)
    expect((await report('10.7.3.1', 'Nonexist00', { reason: 'spam' })).status).toBe(404)
    expect((await gallery('xx')).status).toBe(400)
  })
})
