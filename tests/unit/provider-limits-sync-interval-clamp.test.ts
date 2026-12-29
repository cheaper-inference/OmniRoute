import test from "node:test";
import assert from "node:assert/strict";

const providerLimits = await import("../../src/lib/usage/providerLimits.ts");

test.afterEach(() => {
  delete process.env.PROVIDER_LIMITS_SYNC_INTERVAL_MINUTES;
});

test("a PROVIDER_LIMITS_SYNC_INTERVAL_MINUTES past the timer range is clamped, not turned into a 1ms loop", () => {
  // 30 days in minutes: above 2^31-1 ms, which Node arms as a 1ms timer.
  process.env.PROVIDER_LIMITS_SYNC_INTERVAL_MINUTES = "43200";
  assert.equal(providerLimits.getProviderLimitsSyncIntervalMs(), 2_147_483_647);
});

test("an interval inside the timer range is unchanged", () => {
  process.env.PROVIDER_LIMITS_SYNC_INTERVAL_MINUTES = "70";
  assert.equal(providerLimits.getProviderLimitsSyncIntervalMs(), 70 * 60 * 1000);
});
