import test from "node:test";
import assert from "node:assert/strict";

const resolver = await import("../../src/lib/contextWindowResolver.ts");

test("a CONTEXT_WINDOW_RECONCILE_INTERVAL past the timer range is clamped, not turned into a 1ms loop", () => {
  // 30 days in seconds: above 2^31-1 ms, which Node arms as a 1ms timer.
  process.env.CONTEXT_WINDOW_RECONCILE_INTERVAL = "2592000";
  const delays: unknown[] = [];
  const { setInterval: realSetInterval, setTimeout: realSetTimeout } = globalThis;
  const fakeTimer = { unref() {} };
  globalThis.setTimeout = (() => fakeTimer) as unknown as typeof setTimeout;
  globalThis.setInterval = ((_fn: unknown, ms: unknown) => {
    delays.push(ms);
    return fakeTimer;
  }) as unknown as typeof setInterval;
  try {
    resolver.startContextWindowReconcile();
  } finally {
    globalThis.setInterval = realSetInterval;
    globalThis.setTimeout = realSetTimeout;
    delete process.env.CONTEXT_WINDOW_RECONCILE_INTERVAL;
  }
  assert.deepEqual(delays, [2_147_483_647]);
});
