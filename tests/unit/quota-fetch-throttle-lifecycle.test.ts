import assert from "node:assert/strict";
import test from "node:test";

import {
  getQuotaFetchThrottle,
  MinIntervalThrottle,
  resetQuotaFetchThrottle,
  setQuotaFetchThrottleForTests,
  throttleQuotaFetch,
} from "../../open-sse/services/quotaFetchThrottle.ts";

test("the shared quota throttle is reused until reset and rebuilt independently", (t) => {
  t.after(resetQuotaFetchThrottle);
  const original = getQuotaFetchThrottle();
  assert.strictEqual(getQuotaFetchThrottle(), original);

  resetQuotaFetchThrottle();
  const replacement = getQuotaFetchThrottle();
  assert.ok(replacement instanceof MinIntervalThrottle);
  assert.notStrictEqual(replacement, original);
  assert.strictEqual(getQuotaFetchThrottle(), replacement);
});

test("a failed sleep releases the next queued quota fetch without consuming its interval", async (t) => {
  t.after(resetQuotaFetchThrottle);
  const failure = new Error("interrupted sleep");
  const waits: number[] = [];
  let now = 0;
  setQuotaFetchThrottleForTests(
    new MinIntervalThrottle({
      minIntervalMs: 50,
      clock: {
        now: () => now,
        sleep: async (ms) => {
          waits.push(ms);
          if (waits.length === 1) {
            now += 10;
            throw failure;
          }
          now += ms;
        },
      },
    })
  );

  await throttleQuotaFetch();
  const interrupted = throttleQuotaFetch();
  const queued = throttleQuotaFetch();
  await assert.rejects(interrupted, failure);
  await queued;
  assert.deepEqual(waits, [50, 40]);
  assert.equal(now, 50);
});
