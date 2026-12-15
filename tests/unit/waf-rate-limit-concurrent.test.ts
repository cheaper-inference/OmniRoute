import test from "node:test";
import assert from "node:assert/strict";
import {
  configureWafRateLimit,
  gateOutboundRequest,
  resetWafRateLimit,
} from "../../open-sse/services/wafRateLimit.ts";

test.after(() => {
  resetWafRateLimit();
  configureWafRateLimit({ minGapMs: 500 });
});

interface FakeTimer {
  atMs: number;
  fire: () => void;
}

test("concurrent calls leave the gate at least minGapMs apart", async () => {
  resetWafRateLimit();
  configureWafRateLimit({ minGapMs: 50 });

  // Controlled test clock (issue #22812): the previous version sampled
  // Date.now() after each observer's await resumed, so a late first
  // continuation (e.g. resuming 7ms after the gate released) measured a
  // first gap below the real spacing (43ms against a 50ms interval) even
  // though every release happened on time. Drive virtual time explicitly
  // instead and verify exactly one call completes at each 50ms boundary
  // and none completes early. Production request handling is unchanged.
  const realNow = Date.now;
  const realSetTimeout = globalThis.setTimeout;
  let nowMs = 0;
  const timers: FakeTimer[] = [];

  Date.now = (): number => nowMs;
  const fakeSetTimeout = (callback: () => void, delayMs?: number): Promise<void> => {
    let fire: () => void = () => {};
    const handle = new Promise<void>((resolve) => {
      fire = (): void => resolve(callback());
    });
    timers.push({ atMs: nowMs + (delayMs ?? 0), fire });
    return handle;
  };
  globalThis.setTimeout = fakeSetTimeout as unknown as typeof setTimeout;

  // Yield past every pending microtask so gate continuations (chained
  // promise reactions) finish before we sample the virtual clock again.
  const flushMicrotasks = (): Promise<void> =>
    new Promise<void>((resolve) => setImmediate(resolve));

  try {
    const bucketKey = "agentrouter:https://example.com/v1/messages";
    const settledAt: number[] = [];
    [
      gateOutboundRequest(bucketKey),
      gateOutboundRequest(bucketKey),
      gateOutboundRequest(bucketKey),
      gateOutboundRequest(bucketKey),
    ].forEach((gate) => gate.then(() => settledAt.push(Date.now())));

    // First call passes immediately: one completion at t=0 and a single
    // wait timer scheduled for the next boundary.
    await flushMicrotasks();
    assert.deepStrictEqual(settledAt, [0]);
    assert.strictEqual(timers.length, 1, "expected one pending wait timer");
    assert.strictEqual(timers[0].atMs, 50);

    for (const boundary of [50, 100, 150]) {
      // Nothing completes before the boundary.
      assert.strictEqual(
        settledAt.length,
        boundary / 50,
        `no call should complete before t=${boundary}ms`
      );
      assert.strictEqual(timers.length, 1, "expected one pending wait timer");
      assert.strictEqual(
        timers[0].atMs,
        boundary,
        `next release should be scheduled exactly at t=${boundary}ms`
      );

      nowMs = boundary;
      timers.shift()?.fire();
      await flushMicrotasks();

      // Exactly one additional call completes at the boundary.
      assert.strictEqual(settledAt.length, boundary / 50 + 1);
      assert.strictEqual(
        settledAt[settledAt.length - 1],
        boundary,
        `completion at t=${boundary}ms should sample the boundary itself`
      );
    }

    assert.strictEqual(timers.length, 0, "no wait timer should remain");
    assert.deepStrictEqual(settledAt, [0, 50, 100, 150]);
  } finally {
    Date.now = realNow;
    globalThis.setTimeout = realSetTimeout;
    resetWafRateLimit();
  }
});
