// scripts/merge-queue/pool.mjs — run independent reads with a bounded number in flight.
//
// The tick reads every labeled PR (snapshotQueue): one PR's reads do not depend on another's, so
// they may run side by side. The results come back in the order of the input, whatever order the
// reads finish in, so what the tick decides from them is the same as reading them one at a time.
// GitHub's secondary rate limit refuses more than 100 concurrent requests: SNAPSHOT_CONCURRENCY_MAX
// keeps the tick far under it, and each request still backs off on a 403/429 with Retry-After
// (github.mjs isRateLimited / retryDelayMs).

/** PRs read at once by snapshotQueue unless config.snapshotConcurrency says otherwise. */
export const SNAPSHOT_CONCURRENCY_DEFAULT = 8;
/** The most PRs config.snapshotConcurrency may read at once. */
export const SNAPSHOT_CONCURRENCY_MAX = 10;

/**
 * fn(item, index) over every item, at most `limit` running at once (1 = one after the other, in
 * order). Resolves an array aligned with `items`: {ok: true, value} or {ok: false, error}. Never
 * rejects: one failed item does not stop the others.
 * @template T, R
 * @param {T[]} items
 * @param {number} limit
 * @param {(item: T, index: number) => Promise<R>} fn
 * @returns {Promise<({ok: true, value: R} | {ok: false, error: unknown})[]>}
 */
export async function settleWithLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const index = next;
      next += 1;
      try {
        results[index] = { ok: true, value: await fn(items[index], index) };
      } catch (error) {
        results[index] = { ok: false, error };
      }
    }
  };
  const width = Math.max(1, Math.min(Math.floor(limit) || 1, items.length));
  await Promise.all(Array.from({ length: width }, () => worker()));
  return results;
}
