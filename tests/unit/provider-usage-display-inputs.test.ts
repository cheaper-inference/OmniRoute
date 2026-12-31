import assert from "node:assert/strict";
import test from "node:test";

import { normalizeBankedResetExpirations } from "../../src/shared/utils/bankedResetExpirations.ts";
import { projectClaudeExtraUsageDisplay } from "../../src/shared/utils/claudeExtraUsageDisplay.ts";

test("missing reset history differs from a list with no usable dates", () => {
  for (const value of [undefined, null, "2028-02-29", { expires: [] }]) {
    assert.equal(normalizeBankedResetExpirations(value), undefined);
  }
  assert.deepEqual(normalizeBankedResetExpirations([null, 0, "2027-02-29", "yesterday"]), []);
});

test("reset credits retain equal expirations and sort by instant across offsets", () => {
  const first = "2028-03-01T01:00:00+02:00";
  const last = "2028-02-29T22:00:00-03:00";
  const input = Object.freeze([last, first, "invalid", "2028-02-29", first]);
  assert.deepEqual(normalizeBankedResetExpirations(input), ["2028-02-29", first, first, last]);
});

test("a missing or nonboolean usage switch cannot enable the display", () => {
  for (const value of [null, {}, { is_enabled: "false" }, { is_enabled: 1 }]) {
    assert.deepEqual(projectClaudeExtraUsageDisplay(value), {});
  }
});

test("disabled usage retains zero, null and valid precision without leaking unrelated fields", () => {
  for (const decimal_places of [0, "6"]) {
    const display = {
      is_enabled: false,
      monthly_limit: null,
      used_credits: 0,
      currency: "EUR",
      decimal_places,
      utilization: 0,
    };
    assert.deepEqual(projectClaudeExtraUsageDisplay({ ...display, internal: "omit" }), {
      extraUsage: display,
    });
  }
});

test("malformed fields do not discard a valid usage measurement", () => {
  for (const decimal_places of [-1, 7, "02", 1.5]) {
    const { extraUsage } = projectClaudeExtraUsageDisplay({
      is_enabled: true,
      monthly_limit: -1,
      used_credits: 12.5,
      currency: "US1",
      decimal_places,
      utilization: Infinity,
    });
    assert.equal(extraUsage?.used_credits, 12.5);
    assert.equal(extraUsage?.monthly_limit, undefined);
    assert.equal(extraUsage?.currency, undefined);
    assert.equal(extraUsage?.decimal_places, undefined);
    assert.equal(extraUsage?.utilization, undefined);
  }
});
