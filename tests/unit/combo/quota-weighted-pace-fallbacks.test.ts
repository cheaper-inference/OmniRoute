import assert from "node:assert/strict";
import test from "node:test";

import { scoreQuotaPace } from "../../../open-sse/services/combo/quotaPaceScoring";
import { resolveResetAwareConfig } from "../../../open-sse/services/combo/quotaScoring";

const now = Date.UTC(2026, 0, 1);
const config = resolveResetAwareConfig(null);

function pace(resetAt: number) {
  return scoreQuotaPace({ window5h: { percentUsed: 0.25, resetAt } }, config, now).score;
}

test("numeric quota resets in epoch seconds and milliseconds use the same four-hour horizon", () => {
  const reset = now + 4 * 3_600_000;
  assert.equal(pace(reset / 1000), 0.75 / 4);
  assert.equal(pace(reset), 0.75 / 4);
});

test("non-finite reset times retain the remaining quota over the fallback week", () => {
  for (const reset of [NaN, Infinity, -Infinity]) {
    assert.equal(pace(reset), 0.75 / (7 * 24));
  }
});
