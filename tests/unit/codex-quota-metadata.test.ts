import assert from "node:assert/strict";
import test from "node:test";
import { parseCodexUsageResponse } from "../../open-sse/services/codexQuotaParser.ts";
import { buildCodexUsageQuotas } from "../../open-sse/services/codexUsageQuotas.ts";

const rate_limit = { primary_window: { used_percent: 25, limit_window_seconds: 18000 } };

test("both quota views preserve zero credits, paid balance and the blocking window", () => {
  const payload = {
    rate_limit,
    rateLimitResetCredits: { availableCount: 0 },
    credits: { has_credits: true, balance: "4.5" },
    rate_limit_reached_type: null,
    rateLimitReachedType: { type: " weekly " },
  };
  for (const result of [parseCodexUsageResponse(payload), buildCodexUsageQuotas(payload)]) {
    assert.ok(result);
    assert.equal(result.bankedResetCredits, 0);
    assert.equal(result.paidCredits?.balance, 4.5);
    assert.equal(result.rateLimitReachedType, "weekly");
  }
});

test("missing credit fields stay absent and each view retains its reset count parsing", () => {
  const payload = {
    rate_limit,
    rate_limit_reset_credits: { available_count: "2 resets" },
    rate_limit_reached_type: "   ",
  };
  const dispatch = parseCodexUsageResponse(payload);
  const dashboard = buildCodexUsageQuotas(payload);
  assert.ok(dispatch);
  assert.equal(dispatch.bankedResetCredits, 2);
  assert.equal(Object.hasOwn(dashboard, "bankedResetCredits"), false);
  for (const result of [dispatch, dashboard]) {
    assert.equal(Object.hasOwn(result, "paidCredits"), false);
    assert.equal(Object.hasOwn(result, "rateLimitReachedType"), false);
  }
});
