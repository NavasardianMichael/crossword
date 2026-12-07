import { describe, expect, it } from 'vitest'
import { clampDraft, CUSTOM_DRAFT_CLUE_LENGTH } from '@constants/custom'
import { type CustomProject, fromRecord, isVisibleTo, needsSync, newProject, normalizeProject, publishKey, toRecord } from '@helpers/custom/project'

/**
 * A project on the device and on the account (`store/custom/sync`): what goes up, what comes back,
 * who sees it here, and the published page's key.
 */
const filled = (overrides: Partial<CustomProject> = {}): CustomProject => ({
  ...newProject('en'),
  title: 'Space',
  rows: [
    { id: 'r1', answer: 'planet', clue: 'Earth is one' },
    { id: 'r2', answer: '', clue: '' },
  ],
  seed: 7,
  updatedAt: 2000,
  ...overrides,
})

describe('a project on the account', () => {
  it('goes up without row ids or device state, and comes back the same', () => {
    const project = filled({ account: 'u1', syncedAt: 1000, published: { id: 'AbCdE12345', version: 2, key: 'abc' } })
    const record = toRecord(project)
    expect(record).not.toHaveProperty('rows')
    expect(record).not.toHaveProperty('account')
    expect(record.items).toEqual([
      { answer: 'planet', clue: 'Earth is one' },
      { answer: '', clue: '' },
    ])

    const back = fromRecord(record, 'u1')
    expect(back.rows.map(({ answer, clue }) => ({ answer, clue }))).toEqual(record.items)
    expect(new Set(back.rows.map(({ id }) => id)).size).toBe(2)
    expect(back).toMatchObject({ account: 'u1', syncedAt: 2000, deletedAt: null, title: 'Space', published: project.published })
    expect(toRecord(back)).toEqual(record)
  })

  it('cuts text an old import let past the editor, never inside a surrogate pair', () => {
    const long = `${'a'.repeat(CUSTOM_DRAFT_CLUE_LENGTH - 1)}😀tail`
    const record = toRecord(filled({ rows: [{ id: 'r1', answer: 'planet', clue: long }] }))
    expect(record.items[0]!.clue).toBe('a'.repeat(CUSTOM_DRAFT_CLUE_LENGTH - 1))
    expect(clampDraft('short', 10)).toBe('short')
  })

  it('shows a guest’s projects and the signed-in account’s, never another account’s or a deletion', () => {
    expect(isVisibleTo(filled(), null)).toBe(true)
    expect(isVisibleTo(filled(), 'u1')).toBe(true)
    expect(isVisibleTo(filled({ account: 'u1' }), 'u1')).toBe(true)
    expect(isVisibleTo(filled({ account: 'u1' }), null)).toBe(false)
    expect(isVisibleTo(filled({ account: 'u1' }), 'u2')).toBe(false)
    expect(isVisibleTo(filled({ account: 'u1', deletedAt: 5 }), 'u1')).toBe(false)
  })

  it('goes up when edited since the account took it, or never taken (a guest’s too)', () => {
    expect(needsSync(filled(), 'u1')).toBe(true)
    expect(needsSync(filled({ account: 'u1', syncedAt: 2000 }), 'u1')).toBe(false)
    expect(needsSync(filled({ account: 'u1', syncedAt: 1000 }), 'u1')).toBe(true)
    expect(needsSync(filled({ account: 'u2', syncedAt: 1000 }), 'u1')).toBe(false)
    expect(needsSync({ ...newProject('en'), account: 'u1' }, 'u1')).toBe(false)
  })
})

describe('the published page’s key', () => {
  it('is short, stable, and changes with what the page shows', () => {
    const project = filled()
    expect(publishKey(project)).toBe(publishKey({ ...project, rows: project.rows.map((row) => ({ ...row, id: 'other' })) }))
    expect(publishKey(project).length).toBeLessThanOrEqual(24)
    expect(publishKey({ ...project, title: 'Planets' })).not.toBe(publishKey(project))
    expect(publishKey({ ...project, rows: [{ id: 'r1', answer: 'planet', clue: 'A world' }] })).not.toBe(publishKey(project))
  })

  it('reads a key saved as the content itself as its digest', () => {
    const project = filled()
    const content = JSON.stringify([
      project.lang,
      project.format,
      project.seed,
      [['planet', 'Earth is one']],
      'Space',
      '',
      project.wordBank,
      project.helpAllowed,
      '',
    ])
    const legacy = { ...project, published: { id: 'AbCdE12345', version: 1, key: content } }
    expect(normalizeProject(legacy).published!.key).toBe(publishKey(project))
    expect(normalizeProject(project)).toBe(project)
  })
})
