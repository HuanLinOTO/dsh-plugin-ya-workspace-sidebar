/** Bounded, visibility-driven Session title backfill for the sidebar. */
import type { SessionId } from '@deepseek-ai/dsh-session/types'
import type { SessionRow } from './model.ts'

/**
 * Host folds allowed in flight at once. A cold title costs the Host one full
 * log fold, so the sidebar keeps a small, fixed number of them running and
 * lets the list render with its localized fallback until each one lands.
 */
export const TITLE_BACKFILL_CONCURRENCY = 2

/**
 * Whether one row still needs the Host to fold its log for a title. Blank
 * Sessions have no log worth reading and rows the list already titled need
 * no read at all.
 * @param row - sidebar row to test.
 * @returns true when a Host fold would change what the row shows.
 */
export function rowNeedsTitle(row: SessionRow): boolean {
  return !row.blank && row.title === ''
}

/** Collaborators of {@link createTitleBackfill}. */
export interface TitleBackfillOptions {
  /** Host read that folds one Session's log into its exact title projection. */
  request: (sessionId: SessionId) => Promise<void>
  /** Maximum reads in flight at once. Defaults to {@link TITLE_BACKFILL_CONCURRENCY}. */
  concurrency?: number
}

/** Queue of visible rows whose titles the Session list could not serve. */
export interface TitleBackfill {
  /**
   * Queue the rows the browser can currently see — never the whole list.
   * Rows that already carry a title, blank rows, and Sessions this queue
   * already asked for are skipped.
   * @param rows - rows in the current visible window (plus pre-scroll margin).
   */
  observe(rows: readonly SessionRow[]): void
  /** Drop every queued read; reads already in flight settle on their own. */
  dispose(): void
  /** Reads still waiting for a slot. */
  readonly queued: number
  /** Reads currently in flight. */
  readonly running: number
}

/**
 * Create the bounded title backfill queue.
 *
 * One Session is asked for at most once per queue: a failed fold leaves the
 * row's localized fallback in place instead of retrying on every re-render,
 * and the next mount asks once more. Callers feed it what the browser shows —
 * one Host fold per listed Session is what made the first paint take minutes.
 * @param options - Host read and concurrency bound.
 * @returns the observable queue.
 */
export function createTitleBackfill({
  request,
  concurrency = TITLE_BACKFILL_CONCURRENCY,
}: TitleBackfillOptions): TitleBackfill {
  if (!Number.isSafeInteger(concurrency) || concurrency < 1) {
    throw new Error('title backfill concurrency must be a positive integer')
  }
  const waiting: SessionId[] = []
  const asked = new Set<SessionId>()
  let running = 0
  let disposed = false

  const pump = (): void => {
    while (!disposed && running < concurrency) {
      const next = waiting.shift()
      if (next === undefined) return
      running += 1
      request(next)
        // A failed fold is not this queue's error: the row keeps its
        // localized fallback and the next mount asks again.
        .catch(() => undefined)
        .finally(() => {
          running -= 1
          pump()
        })
    }
  }

  return {
    observe(rows) {
      if (disposed) return
      let queued = false
      for (const row of rows) {
        if (!rowNeedsTitle(row) || asked.has(row.id)) continue
        asked.add(row.id)
        waiting.push(row.id)
        queued = true
      }
      if (queued) pump()
    },
    dispose() {
      disposed = true
      waiting.length = 0
    },
    get queued() { return waiting.length },
    get running() { return running },
  }
}
