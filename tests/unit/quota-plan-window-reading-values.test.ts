import assert from "node:assert/strict";
import test from "node:test";

import { claudePlanReading, codexPlanReading } from "@/lib/quota/planWindowReading";

test("an invalid reset date preserves the normalized usage and observation time", () => {
  const resetAt = "invalid-date";
  const expected = { used: 0.375, resetAt: null, fetchedAt: 1234 };
  assert.deepEqual(
    claudePlanReading({ quotas: { "session (5h)": { used: 37.5, resetAt } } }, "5h", 1234),
    expected
  );
  assert.deepEqual(
    codexPlanReading({ windows: { session: { percentUsed: 0.375, resetAt } } }, "5h", 1234),
    expected
  );
});

test("a valid weekly reset cannot turn missing or invalid usage into a reading", () => {
  const resetAt = "2026-12-28T00:00:00Z";
  for (const used of [undefined, null, "0", NaN, Infinity, -Infinity]) {
    const quotas = { "weekly (7d)": { used, resetAt } };
    assert.equal(claudePlanReading({ quotas }, "weekly", 1234), null);
  }
  const quotas = { "weekly (7d)": { used: 0, resetAt } };
  assert.deepEqual(claudePlanReading({ quotas }, "weekly", 1234), {
    used: 0,
    resetAt: Date.parse(resetAt),
    fetchedAt: 1234,
  });
});
