import assert from "node:assert/strict";
import test from "node:test";

import {
  adaptiveConnectionKey,
  getAdaptiveConnectionStatus,
  recordAdaptiveConnectionResponse,
  resetAdaptiveConnectionLimitsForTest,
  resolveConnectionConcurrencyCap,
} from "../../open-sse/services/adaptiveConnectionConcurrency.ts";

test("adaptive status excludes fixed caps and unsolicited responses", (t) => {
  resetAdaptiveConnectionLimitsForTest();
  t.after(resetAdaptiveConnectionLimitsForTest);
  const fixed = adaptiveConnectionKey("example", "fixed");
  const unknown = adaptiveConnectionKey("example", "unknown");

  assert.equal(resolveConnectionConcurrencyCap(3, 8, fixed), 3);
  recordAdaptiveConnectionResponse(fixed, 429);
  recordAdaptiveConnectionResponse(unknown, 200);
  assert.deepEqual(getAdaptiveConnectionStatus(), {});
});

test("adaptive snapshots isolate connections and preserve the limits at capture time", (t) => {
  resetAdaptiveConnectionLimitsForTest();
  t.after(resetAdaptiveConnectionLimitsForTest);
  const first = adaptiveConnectionKey("example", "first");
  const second = adaptiveConnectionKey("example", "second");
  assert.equal(resolveConnectionConcurrencyCap(-1, undefined, first), 4);
  assert.equal(resolveConnectionConcurrencyCap(-1, 7, second), 7);
  const before = getAdaptiveConnectionStatus();

  recordAdaptiveConnectionResponse(first, 429);
  for (let i = 0; i < 15; i++) recordAdaptiveConnectionResponse(second, 204);
  recordAdaptiveConnectionResponse(second, 300);
  recordAdaptiveConnectionResponse(second, 199);
  assert.deepEqual(getAdaptiveConnectionStatus(), { [first]: 2, [second]: 7 });

  recordAdaptiveConnectionResponse(second, 299);
  assert.deepEqual(getAdaptiveConnectionStatus(), { [first]: 2, [second]: 8 });
  assert.deepEqual(before, { [first]: 4, [second]: 7 });
});
