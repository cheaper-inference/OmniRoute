import assert from "node:assert/strict";
import test from "node:test";

import { runtimeCooldownEvidence } from "../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/runtimeCooldown.ts";

const now = Date.parse("2026-01-15T12:00:00Z");
const connection = { id: "one", provider: "openai", isActive: true };
const cooldown = { id: "one", status: "cooldown", cooldownRemainingMs: 5000, lockouts: [] };
const pausedAt = (ms: number) => ({ isActive: false, confirmedAt: new Date(ms).toISOString() });

test("a pause confirmation must be newer than both explicit active observations", () => {
  for (const [connectionTime, summaryTime] of [
    [now - 2000, now - 1000],
    [now - 1000, now - 2000],
  ]) {
    const observed = { ...connection, runtimeObservedAt: new Date(connectionTime).toISOString() };
    const activeAt = (ms: number) =>
      runtimeCooldownEvidence(
        observed,
        {
          observedAt: summaryTime,
          cooldown: { ...cooldown, isActive: true },
          activeConfirmation: pausedAt(ms),
        },
        now
      ).isActive;
    assert.equal(activeAt(now - 1000), true);
    assert.equal(activeAt(now - 999), false);
  }
});

test("a summary without active state supplies a deadline without undoing a confirmed pause", () => {
  const result = runtimeCooldownEvidence(
    connection,
    {
      observedAt: now - 1000,
      cooldown,
      activeConfirmation: pausedAt(now - 2000),
    },
    now
  );
  assert.equal(result.isActive, false);
  assert.equal(result.derived, true);
  assert.equal(result.until, now + 4000);
});

test("another connection's summary cannot override a pause or supply a deadline", () => {
  const result = runtimeCooldownEvidence(
    connection,
    {
      observedAt: now,
      cooldown: { ...cooldown, id: "other", isActive: true },
      activeConfirmation: pausedAt(now - 1000),
    },
    now
  );
  assert.equal(result.isActive, false);
  assert.equal(result.row, undefined);
  assert.equal(result.until, 0);
});
