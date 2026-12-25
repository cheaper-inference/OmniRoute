import test from "node:test";
import { setImmediate } from "node:timers/promises";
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

test("concurrent calls leave the gate at least minGapMs apart", async (t) => {
  t.mock.timers.enable({ apis: ["Date", "setTimeout"], now: 1000 });
  resetWafRateLimit();
  const minGapMs = 50;
  const callCount = 4;
  configureWafRateLimit({ minGapMs });
  const completedAt: number[] = [];

  const pending = Promise.all(
    Array.from({ length: callCount }, async () => {
      await gateOutboundRequest("agentrouter:https://example.com/v1/messages");
      completedAt.push(Date.now());
    })
  );

  // Let each promise chain settle before advancing the clock. A busy runner
  // can otherwise delay the first observer and shorten the measured gap.
  await setImmediate();
  assert.equal(completedAt.length, 1);
  for (let released = 1; released < callCount; released++) {
    t.mock.timers.tick(minGapMs - 1);
    await setImmediate();
    assert.equal(completedAt.length, released);
    t.mock.timers.tick(1);
    await setImmediate();
    assert.equal(completedAt.length, released + 1);
  }
  await pending;

  const gaps = completedAt.slice(1).map((time, index) => time - completedAt[index]);
  assert.ok(
    gaps.every((gap) => gap === minGapMs),
    `concurrent calls shared one wait; completion gaps were ${gaps.join(", ")}ms`
  );
});
