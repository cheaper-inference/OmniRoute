/**
 * Account choice by `lastUsedAt`, for the round-robin and least-used strategies (moved out of
 * src/sse/services/auth.ts so the selector stays under its file-size ceiling).
 */

/**
 * The connection `[...list].sort(order)[0]` would return, found in one pass with each
 * `lastUsedAt` parsed once. Oldest-first order: lower backoff, never-used, oldest, then priority
 * among never-used. `newestFirst` is the sticky-window order: most recent first, never-used last.
 * Ties keep the earlier list entry, like the stable sort did.
 */
export function pickByLastUsed<
  T extends { backoffLevel?: number | null; lastUsedAt?: string | null; priority?: number | null },
>(list: T[], newestFirst = false): T {
  const usedMs = (c: T) => (c.lastUsedAt ? new Date(c.lastUsedAt).getTime() : null);
  const before = (a: T, aMs: number | null, b: T, bMs: number | null): boolean => {
    if (!newestFirst && (a.backoffLevel || 0) !== (b.backoffLevel || 0)) {
      return (a.backoffLevel || 0) < (b.backoffLevel || 0);
    }
    if (aMs === null && bMs === null) return (a.priority || 999) < (b.priority || 999);
    if (aMs === null || bMs === null) return (aMs === null) !== newestFirst;
    return newestFirst ? aMs > bMs : aMs < bMs;
  };
  let best = list[0];
  let bestMs = usedMs(best);
  for (let i = 1; i < list.length; i++) {
    const ms = usedMs(list[i]);
    if (before(list[i], ms, best, bestMs)) {
      best = list[i];
      bestMs = ms;
    }
  }
  return best;
}
