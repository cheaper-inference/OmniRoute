/**
 * The cooldown drain timer fires 50ms after rateLimitedUntil. An acquire that lands
 * in that gap used to take a free slot on the fast path (ahead of the queue) and, by
 * clearing rateLimitedUntil, made the timer skip its drain. The queued waiters then
 * sat behind idle slots until some later release, or until their queue timeout.
 */
import { afterEach, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  acquire,
  getStats,
  markRateLimited,
  resetAll,
} from "../../open-sse/services/rateLimitSemaphore.ts";

const NOW = Date.parse("2030-01-01T00:00:00Z");
const MODEL = "combo:rr:glm/glm-4.6";

const flush = () => new Promise<void>((resolve) => setImmediate(resolve));

function track(promise: Promise<() => void>) {
  const state: { release: (() => void) | null; error: unknown } = { release: null, error: null };
  promise.then(
    (release) => (state.release = release),
    (error) => (state.error = error)
  );
  return state;
}

afterEach(() => {
  resetAll();
});

describe("rateLimitSemaphore drains its queue when the cooldown has lapsed", () => {
  beforeEach((context) => context.mock.timers.enable({ apis: ["Date", "setTimeout"], now: NOW }));

  it("serves queued waiters before a newcomer that arrives after expiry", async (t) => {
    const a = await acquire(MODEL, { maxConcurrency: 2 });
    const b = await acquire(MODEL, { maxConcurrency: 2 });
    markRateLimited(MODEL, 1000);
    a();
    b();

    const w1 = track(acquire(MODEL, { maxConcurrency: 2 }));
    const w2 = track(acquire(MODEL, { maxConcurrency: 2 }));
    await flush();
    assert.equal(w1.release, null, "still cooling");
    assert.equal(getStats()[MODEL]?.queued, 2);

    // Past the cooldown, before the +50ms drain timer.
    t.mock.timers.tick(1010);
    const late = track(acquire(MODEL, { maxConcurrency: 2 }));
    await flush();

    assert.ok(w1.release, "first waiter gets a slot");
    assert.ok(w2.release, "second waiter gets a slot");
    assert.equal(late.release, null, "the newcomer queues behind them");

    // The drain timer must not leave anyone stranded either.
    t.mock.timers.tick(100);
    await flush();
    assert.equal(getStats()[MODEL]?.running, 2);
    assert.equal(getStats()[MODEL]?.queued, 1);

    w1.release?.();
    await flush();
    assert.ok(late.release, "the newcomer runs once a slot frees");
    w2.release?.();
    late.release?.();
  });

  it("does not leave free slots idle while waiters time out", async (t) => {
    const a = await acquire(MODEL, { maxConcurrency: 2 });
    markRateLimited(MODEL, 1000);
    a();

    const waiter = track(acquire(MODEL, { maxConcurrency: 2, timeoutMs: 30_000 }));
    t.mock.timers.tick(1010);
    // A long-running request takes one slot in the gap and holds it.
    const longRunning = track(acquire(MODEL, { maxConcurrency: 2 }));
    await flush();
    assert.ok(longRunning.release);

    t.mock.timers.tick(30_000);
    await flush();
    assert.equal(waiter.error, null, "the waiter is not timed out while a slot sits free");
    assert.ok(waiter.release, "the waiter got the free slot");
    waiter.release?.();
    longRunning.release?.();
  });
});
