import assert from "node:assert/strict";
import { test } from "node:test";

import { clamp01 } from "../../open-sse/utils/number";

test("non-finite scores fall back to zero even for positive infinity", () => {
  for (const score of [Number.NaN, Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY]) {
    assert.equal(clamp01(score), 0, String(score));
  }
});

test("finite scores saturate at the unit interval boundaries without rounding fractions", () => {
  assert.equal(clamp01(-0.25), 0);
  assert.equal(clamp01(0), 0);
  assert.equal(clamp01(0.375), 0.375);
  assert.equal(clamp01(1), 1);
  assert.equal(clamp01(Number.MAX_VALUE), 1);
});
