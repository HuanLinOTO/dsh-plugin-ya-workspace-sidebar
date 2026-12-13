import { describe, expect, it, vi } from 'vitest'
import type { SessionId } from '@deepseek-ai/dsh-session/types'
import type { SessionRow } from '../src/client/model.ts'
import { UNGROUPED } from '../src/client/model.ts'
import {
  createTitleBackfill, rowNeedsTitle, TITLE_BACKFILL_CONCURRENCY,
} from '../src/client/title-backfill.ts'

const sid = (value: string) => value as SessionId

function row(id: string, overrides: Partial<SessionRow> = {}): SessionRow {
  return {
    id: sid(id),
    title: '',
    blank: false,
    running: false,
    completed: false,
    updatedAt: 0,
    workspaceKey: UNGROUPED,
    workspaceTitle: 'Ungrouped',
    ...overrides,
  }
}

const flush = () => new Promise<void>(resolve => { setTimeout(resolve, 0) })

describe('rowNeedsTitle', () => {
  it('asks only for rows the Session list could not title', () => {
    expect(rowNeedsTitle(row('cold'))).toBe(true)
    expect(rowNeedsTitle(row('named', { title: 'Named session' }))).toBe(false)
    expect(rowNeedsTitle(row('blank', { blank: true }))).toBe(false)
  })
})

describe('createTitleBackfill', () => {
  it('keeps a fixed number of folds in flight and refills freed slots', async () => {
    const resolvers: Array<() => void> = []
    const request = vi.fn((_id: SessionId) => new Promise<void>((resolve) => { resolvers.push(() => { resolve() }) }))
    const queue = createTitleBackfill({ request })

    queue.observe([row('a'), row('b'), row('c'), row('d')])
    expect(request).toHaveBeenCalledTimes(TITLE_BACKFILL_CONCURRENCY)
    expect(queue.running).toBe(TITLE_BACKFILL_CONCURRENCY)
    expect(queue.queued).toBe(2)

    resolvers.shift()?.()
    await flush()
    expect(request).toHaveBeenCalledTimes(TITLE_BACKFILL_CONCURRENCY + 1)
    expect(queue.running).toBe(TITLE_BACKFILL_CONCURRENCY)
    expect(queue.queued).toBe(1)
  })

  it('asks for one Session at most once per queue', async () => {
    const request = vi.fn(async () => undefined)
    const queue = createTitleBackfill({ request })

    queue.observe([row('a')])
    await flush()
    queue.observe([row('a')])
    await flush()
    expect(request).toHaveBeenCalledTimes(1)
  })

  it('skips titled and blank rows without reading them', async () => {
    const request = vi.fn(async () => undefined)
    const queue = createTitleBackfill({ request })

    queue.observe([row('named', { title: 'Named' }), row('blank', { blank: true })])
    await flush()
    expect(request).not.toHaveBeenCalled()
  })

  it('does not retry a failed fold within the same queue', async () => {
    const request = vi.fn(async () => { throw new Error('offline') })
    const queue = createTitleBackfill({ request })

    queue.observe([row('a')])
    await flush()
    queue.observe([row('a')])
    await flush()
    expect(request).toHaveBeenCalledTimes(1)
    expect(queue.running).toBe(0)
  })

  it('drops queued reads once disposed and lets in-flight folds settle', async () => {
    const request = vi.fn(() => new Promise<void>(() => undefined))
    const queue = createTitleBackfill({ request })

    queue.observe([row('a'), row('b'), row('c')])
    expect(request).toHaveBeenCalledTimes(TITLE_BACKFILL_CONCURRENCY)
    queue.dispose()
    expect(queue.queued).toBe(0)
    await flush()
    expect(request).toHaveBeenCalledTimes(TITLE_BACKFILL_CONCURRENCY)
  })

  it('rejects a concurrency that is not a positive integer', () => {
    expect(() => createTitleBackfill({ request: async () => undefined, concurrency: 0 })).toThrow()
    expect(() => createTitleBackfill({ request: async () => undefined, concurrency: 1.5 })).toThrow()
  })
})
