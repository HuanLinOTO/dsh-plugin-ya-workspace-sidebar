import { describe, expect, it } from 'vitest'
import type { SessionSummary } from '@deepseek-ai/dsh-api-session-controller/client'
import type { EnvironmentId, WorkspaceId, WorkspaceView } from '@deepseek-ai/dsh-api-workspace-controller/client'
import type { SessionId } from '@deepseek-ai/dsh-session/types'
import {
  applyPinned, deriveRecent, deriveWorkspaceGroups, deriveWorkspaceSessionGroups, deriveWorkspaceSessions,
  deriveWorkspaces, extractPinnedGroups, localMatches, RECENT_ROW_STRIDE, UNGROUPED, virtualWindow,
  workspaceKeyForSession, type PendingInteractionEntry, type PendingInteractionMap,
  type SessionListView, type SessionRow,
} from '../src/client/model.ts'

const sid = (value: string) => value as SessionId
const wid = (value: string) => value as WorkspaceId
const eid = (value: string) => value as EnvironmentId
const NO_PENDING: PendingInteractionMap = new Map()

function session(id: string, updatedAt: number, overrides: Partial<SessionSummary> = {}): SessionSummary {
  return {
    id: sid(id),
    displayTitle: id,
    running: false,
    retainedBy: {},
    blank: false,
    updatedAt,
    ...overrides,
  }
}

function list(rows: SessionSummary[], current?: SessionId): SessionListView {
  return {
    ids: rows.map(row => row.id),
    byId: Object.fromEntries(rows.map(row => [row.id, row])) as Record<SessionId, SessionSummary>,
    current,
    phase: 'ready',
    projectionsBySession: {},
  }
}

const workspaces: WorkspaceView[] = [
  {
    workspaceId: wid('alpha'),
    defaultEnvironmentId: eid('env-alpha'),
    title: 'Alpha',
    path: 'C:/alpha',
    createdAt: '2026-08-01T00:00:00.000Z',
    updatedAt: '2026-08-01T00:00:00.000Z',
    sessionIds: [sid('a-old'), sid('a-new')],
  },
  {
    workspaceId: wid('beta'),
    defaultEnvironmentId: eid('env-beta'),
    title: 'Beta',
    path: 'C:/beta',
    createdAt: '2026-08-02T00:00:00.000Z',
    updatedAt: '2026-08-02T00:00:00.000Z',
    sessionIds: [sid('b-one')],
  },
]

describe('sidebar projections', () => {
  it('derives five global recent rows and preserves official visibility filters', () => {
    const rows = [
      session('a-old', 1), session('a-new', 9), session('b-one', 8),
      session('stray', 7), session('four', 6), session('five', 5), session('six', 4),
      session('archived', 100), session('child', 101, { origin: 'subagent' }),
      session('blank-hidden', 102, { blank: true }),
      session('blank-current', 103, { blank: true }),
    ]
    const result = deriveRecent(list(rows, sid('blank-current')), workspaces, [sid('archived')], NO_PENDING)
    expect(result.map(row => row.id)).toEqual([
      sid('blank-current'), sid('a-new'), sid('b-one'), sid('stray'), sid('four'),
    ])
    expect(result.find(row => row.id === sid('stray'))?.workspaceKey).toBe(UNGROUPED)
  })

  it('sorts workspaces and Ungrouped by newest visible session activity', () => {
    const rows = [session('a-old', 1), session('a-new', 2), session('b-one', 3), session('stray', 4)]
    const result = deriveWorkspaces(list(rows), workspaces, [sid('a-old')])
    expect(result.map(row => [row.key, row.count, row.real, row.lastUsedAt])).toEqual([
      [UNGROUPED, 1, false, 4],
      [wid('beta'), 1, true, 3],
      [wid('alpha'), 1, true, 2],
    ])
  })

  it('falls empty real workspaces back to createdAt and sinks missing lastUsedAt', () => {
    // `delta` omits `createdAt` through a cast: the wire type now requires it,
    // but the projection still owes the defensive undefined-fallback branch.
    const empty: WorkspaceView[] = [
      { workspaceId: wid('gamma'), defaultEnvironmentId: eid('env-gamma'), title: 'Gamma', path: 'C:/gamma', createdAt: '2026-08-03T00:00:00.000Z', updatedAt: '2026-08-03T00:00:00.000Z', sessionIds: [] },
      { workspaceId: wid('delta'), title: 'Delta', path: 'C:/delta', sessionIds: [] } as unknown as WorkspaceView,
    ]
    const result = deriveWorkspaces(list([]), empty, [])
    expect(result.map(row => row.key)).toEqual([wid('gamma'), UNGROUPED, wid('delta')])
    expect(result[0]?.lastUsedAt).toBe(Date.parse('2026-08-03T00:00:00.000Z'))
    expect(result[1]?.lastUsedAt).toBeUndefined()
    expect(result[2]?.lastUsedAt).toBeUndefined()
  })

  it('groups root workspaces by local calendar date of lastUsedAt', () => {
    const today = new Date()
    today.setHours(12, 0, 0, 0)
    const now = today.getTime()
    const noonOn = (dayOffset: number): number =>
      new Date(today.getFullYear(), today.getMonth(), today.getDate() - dayOffset, 12, 0, 0, 0).getTime()
    const rows = [
      session('a-old', noonOn(2)),
      session('a-new', noonOn(2) + 1000),
      session('b-one', now - 1000),
      session('stray', noonOn(1) + 1000),
    ]
    const groups = deriveWorkspaceGroups(deriveWorkspaces(list(rows), workspaces, []), now)
    expect(groups.map(g => g.dayOffset)).toEqual([0, 1, 2])
    expect(groups[0]?.rows.map(r => r.key)).toEqual([wid('beta')])
    expect(groups[1]?.rows.map(r => r.key)).toEqual([UNGROUPED])
    expect(groups[2]?.rows.map(r => r.key)).toEqual([wid('alpha')])
  })

  it('trails undated workspace rows without a date header', () => {
    // `delta` omits `createdAt` through a cast (see the fallback test above).
    const empty: WorkspaceView[] = [
      { workspaceId: wid('gamma'), defaultEnvironmentId: eid('env-gamma'), title: 'Gamma', path: 'C:/gamma', createdAt: '2026-08-03T00:00:00.000Z', updatedAt: '2026-08-03T00:00:00.000Z', sessionIds: [] },
      { workspaceId: wid('delta'), title: 'Delta', path: 'C:/delta', sessionIds: [] } as unknown as WorkspaceView,
    ]
    const now = Date.parse('2026-08-10T12:00:00.000Z')
    const groups = deriveWorkspaceGroups(deriveWorkspaces(list([]), empty, []), now)
    expect(groups).toHaveLength(2)
    expect(groups[0]?.dateKey).not.toBe('')
    expect(groups[0]?.rows.map(r => r.key)).toEqual([wid('gamma')])
    expect(groups[1]?.dateKey).toBe('')
    expect(groups[1]?.rows.map(r => r.key)).toEqual([UNGROUPED, wid('delta')])
  })

  it('keeps canonical workspace order and uses recency for Ungrouped', () => {
    const rows = [
      session('a-old', 1), session('a-new', 99), session('b-one', 3),
      session('stray-old', 4), session('stray-new', 8),
    ]
    const state = list(rows)
    expect(deriveWorkspaceSessions(wid('alpha'), state, workspaces, [], NO_PENDING).map(row => row.id))
      .toEqual([sid('a-old'), sid('a-new')])
    expect(deriveWorkspaceSessions(UNGROUPED, state, workspaces, [], NO_PENDING).map(row => row.id))
      .toEqual([sid('stray-new'), sid('stray-old')])
  })

  it('resolves navigation and local search context', () => {
    expect(workspaceKeyForSession(sid('a-new'), workspaces)).toBe(wid('alpha'))
    expect(workspaceKeyForSession(sid('stray'), workspaces)).toBe(UNGROUPED)
    expect(workspaceKeyForSession(undefined, workspaces)).toBeNull()
    const rows = deriveRecent(list([session('a-new', 2), session('stray', 1)]), workspaces, [], NO_PENDING, 20)
    expect(localMatches(rows, 'alpha').map(row => row.id)).toEqual([sid('a-new')])
  })

  it('keeps only the durable title so cold rows never masquerade as the workspace folder name', () => {
    // Cold session: no durable title yet → empty title. The renderer shows the
    // localized "Untitled"; displayTitle's cwd-basename fallback would render
    // every cold row as the workspace folder name (the reported bug).
    const cold = session('cold', 1, { displayTitle: 'Alpha' })
    // Warm session: durable title projected by the host.
    const warm = session('warm', 2, { title: 'Fix the parser bug', displayTitle: 'Fix the parser bug' })
    // Whitespace-only durable titles also count as untitled.
    const blankTitle = session('spaces', 4, { title: '   ', displayTitle: 'Alpha' })
    // Blank session: never has a title; the renderer substitutes "New Session".
    // Blank rows are only visible when current, so blank must be the selected session.
    const blank = session('blank', 3, { displayTitle: 'Alpha', blank: true })
    const result = deriveRecent(list([cold, warm, blank, blankTitle], sid('blank')), workspaces, [], NO_PENDING, 20)
    const coldRow = result.find(row => row.id === sid('cold'))
    const warmRow = result.find(row => row.id === sid('warm'))
    const spacesRow = result.find(row => row.id === sid('spaces'))
    const blankRow = result.find(row => row.id === sid('blank'))
    expect(coldRow?.title).toBe('') // no durable title → renderer shows "Untitled"
    expect(warmRow?.title).toBe('Fix the parser bug') // real title when host cache has it
    expect(spacesRow?.title).toBe('') // whitespace title treated as untitled
    expect(blankRow?.title).toBe('') // blank always renders the localized placeholder
  })
})

describe('virtualWindow', () => {
  const stride = RECENT_ROW_STRIDE

  it('returns the head window at the top of the list', () => {
    // 350px viewport = 10 visible rows + 1 rounding + 4 overscan on each edge.
    expect(virtualWindow(0, 350, 200)).toEqual({ start: 0, end: 15 })
  })

  it('slides the window with scroll position and pads both edges with overscan', () => {
    const result = virtualWindow(100 * stride, 350, 400)
    expect(result.start).toBe(96) // first visible 100 - 4 overscan
    expect(result.end).toBe(115) // last visible 110 + 1 + 4 overscan
  })

  it('clamps scrollTop and the window at the list bottom', () => {
    const result = virtualWindow(400 * stride, 350, 400)
    expect(result).toEqual({ start: 386, end: 400 })
  })

  it('renders a short list in full regardless of scroll position', () => {
    expect(virtualWindow(1000, 350, 3)).toEqual({ start: 0, end: 3 })
  })

  it('falls back to a small head window before the viewport is measured', () => {
    expect(virtualWindow(0, 0, 50)).toEqual({ start: 0, end: 5 })
  })

  it('handles empty lists and negative scroll offsets', () => {
    expect(virtualWindow(0, 350, 0)).toEqual({ start: 0, end: 0 })
    expect(virtualWindow(-500, 350, 200)).toEqual({ start: 0, end: 15 })
  })
})

describe('deriveWorkspaceSessionGroups', () => {
  // Anchor "today" at local noon to dodge DST/midnight edge cases.
  const today = new Date()
  today.setHours(12, 0, 0, 0)
  const now = today.getTime()
  const noonOn = (dayOffset: number): number =>
    new Date(today.getFullYear(), today.getMonth(), today.getDate() - dayOffset, 12, 0, 0, 0).getTime()
  const yesterday = noonOn(1)
  const twoDaysAgo = noonOn(2)

  const groupedWorkspaces: WorkspaceView[] = [
    {
      workspaceId: wid('alpha'),
      defaultEnvironmentId: eid('env-alpha'),
      title: 'Alpha',
      path: 'C:/alpha',
      createdAt: '2026-08-01T00:00:00.000Z',
      updatedAt: '2026-08-01T00:00:00.000Z',
      sessionIds: [sid('a-today-early'), sid('a-today-late'), sid('a-yesterday'), sid('a-old')],
    },
    {
      workspaceId: wid('beta'),
      defaultEnvironmentId: eid('env-beta'),
      title: 'Beta',
      path: 'C:/beta',
      createdAt: '2026-08-02T00:00:00.000Z',
      updatedAt: '2026-08-02T00:00:00.000Z',
      sessionIds: [sid('b-one')],
    },
  ]

  it('groups by local calendar date with newest date first', () => {
    const rows = [
      session('a-old', twoDaysAgo + 1000),
      session('a-today-late', now - 1000),
      session('a-yesterday', yesterday + 1000),
      session('a-today-early', now - 10_000),
    ]
    const groups = deriveWorkspaceSessionGroups(wid('alpha'), list(rows), groupedWorkspaces, [], NO_PENDING, now)
    expect(groups.map(g => g.dayOffset)).toEqual([0, 1, 2])
    expect(groups[0]?.rows.map(r => r.id)).toEqual([sid('a-today-late'), sid('a-today-early')])
    expect(groups[1]?.rows.map(r => r.id)).toEqual([sid('a-yesterday')])
    expect(groups[2]?.rows.map(r => r.id)).toEqual([sid('a-old')])
  })

  it('sorts rows within a group by updatedAt descending with id tiebreak', () => {
    // All three land in today's bucket; verify intra-group ordering.
    const rows = [
      session('a-today-early', now - 10_000),
      session('a-today-late', now - 1000),
      session('a-today-mid', now - 5000),
    ]
    const workspacesToday: WorkspaceView[] = [{
      workspaceId: wid('alpha'),
      defaultEnvironmentId: eid('env-alpha'),
      title: 'Alpha',
      path: 'C:/alpha',
      createdAt: '2026-08-01T00:00:00.000Z',
      updatedAt: '2026-08-01T00:00:00.000Z',
      sessionIds: [sid('a-today-early'), sid('a-today-late'), sid('a-today-mid')],
    }]
    const groups = deriveWorkspaceSessionGroups(wid('alpha'), list(rows), workspacesToday, [], NO_PENDING, now)
    expect(groups).toHaveLength(1)
    expect(groups[0]?.rows.map(r => r.id)).toEqual([sid('a-today-late'), sid('a-today-mid'), sid('a-today-early')])
  })

  it('preserves visibility filters (archived / subagent / blank)', () => {
    const rows = [
      session('a-today-late', now - 1000),
      session('a-today-early', now - 10_000, { origin: 'subagent' }),
      session('a-yesterday', yesterday + 1000, { blank: true }),
      session('a-old', twoDaysAgo + 1000),
    ]
    const state = list(rows, sid('a-yesterday'))
    const groups = deriveWorkspaceSessionGroups(wid('alpha'), state, groupedWorkspaces, [sid('a-old')], NO_PENDING, now)
    const ids = groups.flatMap(g => g.rows.map(r => r.id))
    // subagent filtered, archived filtered, blank visible only because it's current.
    // Today's bucket comes before yesterday's bucket.
    expect(ids).toEqual([sid('a-today-late'), sid('a-yesterday')])
  })

  it('computes dayOffset for today / yesterday / earlier buckets', () => {
    const rows = [
      session('a-today-late', now - 1000),
      session('a-yesterday', yesterday + 1000),
      session('a-old', twoDaysAgo + 1000),
    ]
    const groups = deriveWorkspaceSessionGroups(wid('alpha'), list(rows), groupedWorkspaces, [], NO_PENDING, now)
    const byId = Object.fromEntries(groups.map(g => [g.dayOffset, g.dateKey]))
    expect(byId[0]).toBeDefined()
    expect(byId[1]).toBeDefined()
    expect(byId[2]).toBeDefined()
    // dateKey follows YYYY-MM-DD; dayOffset 0 must equal today's local date.
    const todayKey = (() => {
      const d = new Date(now)
      const mm = d.getMonth() < 9 ? `0${d.getMonth() + 1}` : `${d.getMonth() + 1}`
      const dd = d.getDate() < 10 ? `0${d.getDate()}` : `${d.getDate()}`
      return `${d.getFullYear()}-${mm}-${dd}`
    })()
    expect(byId[0]).toBe(todayKey)
  })

  it('clamps future timestamps to today', () => {
    const rows = [
      session('a-future', now + 86_400_000), // 1 day in the future
      session('a-today-late', now - 1000),
    ]
    // Replace a-old in the workspace with a-future so it's actually visible.
    const workspacesWithFuture: WorkspaceView[] = [{
      workspaceId: wid('alpha'),
      defaultEnvironmentId: eid('env-alpha'),
      title: 'Alpha',
      path: 'C:/alpha',
      createdAt: '2026-08-01T00:00:00.000Z',
      updatedAt: '2026-08-01T00:00:00.000Z',
      sessionIds: [sid('a-future'), sid('a-today-late')],
    }]
    const groups = deriveWorkspaceSessionGroups(wid('alpha'), list(rows), workspacesWithFuture, [], NO_PENDING, now)
    expect(groups).toHaveLength(1)
    expect(groups[0]?.dayOffset).toBe(0)
    expect(groups[0]?.rows.map(r => r.id)).toEqual([sid('a-future'), sid('a-today-late')])
  })

  it('returns empty array for Ungrouped key (caller falls back to flat logic)', () => {
    const rows = [session('stray', now - 1000)]
    expect(deriveWorkspaceSessionGroups(UNGROUPED, list(rows), groupedWorkspaces, [], NO_PENDING, now)).toEqual([])
  })

  it('returns empty array for unknown workspace id', () => {
    const rows = [session('a-today-late', now - 1000)]
    expect(deriveWorkspaceSessionGroups(wid('missing'), list(rows), groupedWorkspaces, [], NO_PENDING, now)).toEqual([])
  })

  it('returns empty array when the workspace has no visible sessions', () => {
    const rows = [session('a-today-late', now - 1000)]
    expect(deriveWorkspaceSessionGroups(wid('alpha'), list(rows), groupedWorkspaces, [sid('a-today-late')], NO_PENDING, now)).toEqual([])
  })

  it('Ungrouped still uses deriveWorkspaceSessions for its flat recency list', () => {
    // Sanity check: the parallel code path for Ungrouped is unchanged.
    const rows = [
      session('stray-old', now - 86_400_000),
      session('stray-new', now - 1000),
    ]
    const state = list(rows)
    expect(deriveWorkspaceSessions(UNGROUPED, state, groupedWorkspaces, [], NO_PENDING).map(r => r.id))
      .toEqual([sid('stray-new'), sid('stray-old')])
  })

  it('surfaces pending interactions from the ui-session snapshot as row status', () => {
    const pending: PendingInteractionMap = new Map<SessionId, PendingInteractionEntry>([
      [sid('a-new'), { pendingInteraction: { kind: 'approval' }, completionFailed: false }],
      [sid('stray'), { pendingInteraction: { kind: 'plan-review' }, completionFailed: false }],
      [sid('four'), { pendingInteraction: { kind: 'some-future-kind' }, completionFailed: false }],
    ])
    const rows = [
      session('a-old', 1), session('a-new', 9), session('b-one', 8),
      session('stray', 7), session('four', 6),
    ]
    const result = deriveRecent(list(rows), workspaces, [], pending)
    expect(result.find(row => row.id === sid('a-new'))?.pendingInteraction).toBe('approval')
    expect(result.find(row => row.id === sid('stray'))?.pendingInteraction).toBe('plan-review')
    // Unknown kinds stay invisible until their domain ships a renderer mapping.
    expect(result.find(row => row.id === sid('four'))?.pendingInteraction).toBeUndefined()
    expect(result.find(row => row.id === sid('a-old'))?.pendingInteraction).toBeUndefined()
  })

  it('carries cwd onto derived rows for the path actions', () => {
    const rows = [session('a-new', 9, { cwd: 'D:/proj/a' }), session('stray', 7)]
    const result = deriveRecent(list(rows), workspaces, [], NO_PENDING)
    expect(result.find(row => row.id === sid('a-new'))?.cwd).toBe('D:/proj/a')
    expect(result.find(row => row.id === sid('stray'))?.cwd).toBeUndefined()
  })
})

function rowOf(id: string, updatedAt = 1): SessionRow {
  return {
    id: sid(id),
    title: id,
    blank: false,
    running: false,
    completed: false,
    updatedAt,
    workspaceKey: UNGROUPED,
    workspaceTitle: 'Ungrouped',
  }
}

describe('applyPinned', () => {
  it('lifts pinned rows to the front in pinned order and keeps the rest stable', () => {
    const rows = [rowOf('s1'), rowOf('s2'), rowOf('s3'), rowOf('s4')]
    expect(applyPinned(rows, [sid('s3'), sid('s1')]).map(r => r.id)).toEqual([
      sid('s3'), sid('s1'), sid('s2'), sid('s4'),
    ])
  })

  it('returns the input order when nothing is pinned', () => {
    const rows = [rowOf('s1'), rowOf('s2')]
    expect(applyPinned(rows, []).map(r => r.id)).toEqual([sid('s1'), sid('s2')])
  })

  it('ignores pinned ids absent from rows', () => {
    const rows = [rowOf('s1')]
    expect(applyPinned(rows, [sid('gone'), sid('s1')]).map(r => r.id)).toEqual([sid('s1')])
  })
})

describe('extractPinnedGroups', () => {
  it('pulls pinned rows out of date groups into a leading pinned list and drops emptied groups', () => {
    const groups = [
      { dateKey: '2026-09-14', dayOffset: 0, rows: [rowOf('s1'), rowOf('s2')] },
      { dateKey: '2026-09-13', dayOffset: 1, rows: [rowOf('s3')] },
    ]
    const result = extractPinnedGroups(groups, [sid('s3'), sid('s1')])
    expect(result.pinned.map(r => r.id)).toEqual([sid('s3'), sid('s1')])
    expect(result.groups).toEqual([{ dateKey: '2026-09-14', dayOffset: 0, rows: [rowOf('s2')] }])
  })

  it('returns groups unchanged when no row is pinned', () => {
    const groups = [{ dateKey: '2026-09-14', dayOffset: 0, rows: [rowOf('s1')] }]
    expect(extractPinnedGroups(groups, [])).toEqual({ pinned: [], groups })
  })

  it('drops a group whose every row is pinned', () => {
    const groups = [{ dateKey: '2026-09-13', dayOffset: 1, rows: [rowOf('s3')] }]
    const result = extractPinnedGroups(groups, [sid('s3')])
    expect(result.pinned.map(r => r.id)).toEqual([sid('s3')])
    expect(result.groups).toEqual([])
  })
})
