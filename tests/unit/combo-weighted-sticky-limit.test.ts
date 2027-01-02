import assert from "node:assert/strict";
import test from "node:test";

import {
  getStickyWeightedExecutionKey,
  recordStickyWeightedSuccess,
  weightedStickyTargets,
} from "../../open-sse/services/combo/rrState.ts";

test("a reduced weighted limit applies to successes on the current target only", (t) => {
  const name = "weighted-limit-change";
  t.after(() => {
    weightedStickyTargets.delete(name);
  });

  recordStickyWeightedSuccess(name, "primary", 4);
  recordStickyWeightedSuccess(name, "fallback", 4);
  assert.equal(getStickyWeightedExecutionKey(name, 2), "fallback");

  recordStickyWeightedSuccess(name, "fallback", 4);
  assert.equal(getStickyWeightedExecutionKey(name, 3), "fallback");
  assert.equal(getStickyWeightedExecutionKey(name, 2), null);
});
