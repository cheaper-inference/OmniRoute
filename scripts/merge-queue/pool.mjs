// scripts/merge-queue/pool.mjs — run independent reads with a bounded number in flight.
//
// The tick reads every labeled PR (snapshotQueue): one PR's reads do not depend on another's, so
// they may run side by side. The results come back in the order of the input, whatever order the
// reads finish in, so what the tick decides from them is the same as reading them one at a time.
// GitHub's secondary rate limit refuses more than 100 concurrent requests: SNAPSHOT_CONCURRENCY_MAX
// keeps the tick far under it, and each request still backs off on a 403/429 with Retry-After
// (github.mjs isRateLimited / retryDelayMs).

/**
 * PRs read at once by snapshotQueue unless config.snapshotConcurrency says otherwise: 4 until the
 * per-tick request counter (github.apiCalls) has been read on the live queue.
 */
export const SNAPSHOT_CONCURRENCY_DEFAULT = 4;
/** The most PRs config.snapshotConcurrency may read at once. */
export const SNAPSHOT_CONCURRENCY_MAX = 10;

/**
 * fn(item, index) over every item, at most `limit` running at once (1 = one after the other, in
 * order). `limit` may be a function, read each time a worker is about to take the next item: when
 * it drops (the tick after a rate-limited response), the workers above it finish the item they
 * hold and stop. Resolves an array aligned with `items`: {ok: true, value} or {ok: false, error}.
 * Never rejects: one failed item does not stop the others.
 * @template T, R
 * @param {T[]} items
 * @param {number | (() => number)} limit
 * @param {(item: T, index: number) => Promise<R>} fn
 * @returns {Promise<({ok: true, value: R} | {ok: false, error: unknown})[]>}
 */
export async function settleWithLimit(items, limit, fn) {
  const results = new Array(items.length);
  const current = () => Math.max(1, Math.floor(typeof limit === "function" ? limit() : limit) || 1);
  let next = 0;
  const worker = async (slot) => {
    while (next < items.length && slot < current()) {
      const index = next;
      next += 1;
      try {
        results[index] = { ok: true, value: await fn(items[index], index) };
      } catch (error) {
        results[index] = { ok: false, error };
      }
    }
  };
  const width = Math.min(current(), items.length);
  await Promise.all(Array.from({ length: width }, (_, slot) => worker(slot)));
  return results;
}
