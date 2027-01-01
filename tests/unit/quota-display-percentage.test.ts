import assert from "node:assert/strict";
import test from "node:test";

import { quotaPercentage } from "../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/quotaEligibility.ts";

const quota = { name: "monthly", total: 80, used: 20 };

test("unlimited quota takes precedence over a reported zero and usage counters", () => {
  assert.equal(quotaPercentage({ ...quota, unlimited: true, remainingPercentage: 0 }), 100);
  assert.equal(quotaPercentage({ ...quota, remainingPercentage: 0 }), 0);
  assert.equal(quotaPercentage({ ...quota, remainingPercentage: 105 }), 100);
  assert.equal(quotaPercentage({ ...quota, remainingPercentage: -5 }), 0);
});

test("missing or non-finite percentages fall back to bounded remaining usage", () => {
  assert.equal(quotaPercentage(quota), 75);
  assert.equal(quotaPercentage({ ...quota, remainingPercentage: NaN }), 75);
  assert.equal(quotaPercentage({ ...quota, remainingPercentage: Infinity }), 75);
  assert.equal(quotaPercentage({ ...quota, used: 81 }), 0);
  assert.equal(quotaPercentage({ ...quota, used: -1 }), 100);
});

test("unusable counters leave quota unknown instead of reporting exhaustion", () => {
  for (const total of [undefined, 0, -1, Infinity, NaN]) {
    assert.equal(quotaPercentage({ ...quota, total }), null, `total=${total}`);
  }
  for (const used of [undefined, Infinity, NaN]) {
    assert.equal(quotaPercentage({ ...quota, used }), null, `used=${used}`);
  }
  assert.equal(quotaPercentage({ ...quota, used: 80 }), 0);
});
