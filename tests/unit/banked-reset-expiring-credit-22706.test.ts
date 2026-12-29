import test from "node:test";
import assert from "node:assert/strict";

const { decideBankedReset } = await import("../../src/lib/usage/bankedResetPolicy.ts");
const { readBankedResetWindows } = await import("../../src/lib/usage/bankedResetQuota.ts");

const baseSettings = {
  enabled: true,
  mode: "last-resort" as const,
  providers: ["codex"],
  creditTypes: { full: true },
  accountScope: "all" as const,
  connections: {},
  expiringCreditHours: 24,
  expiringCreditMinUsedPercent: 50,
  sessionResetGuardMinutes: 15,
  weeklyResetGuardHours: 12,
  weeklyFloorPercent: 10,
  poolHeadroomPercent: 20,
  maxPerDay: 5,
  minSpacingMinutes: 10,
  schedule: { enabled: false, startHour: 0, endHour: 24 },
};

test("walled account with expiring credit bypasses pool-has-headroom in last-resort mode (#22706)", () => {
  const now = Date.UTC(2026, 11, 12, 12, 0, 0);
  const decision = decideBankedReset({
    settings: baseSettings,
    now,
    history: [],
    pool: [{ id: "other", sessionRemainingPercent: 50, weeklyRemainingPercent: 50 }],
    account: {
      id: "acc-1",
      provider: "codex",
      creditType: "full",
      walled: "weekly",
      session: { usedPercentage: 20, resetAt: new Date(now + 4 * 3600_000).toISOString() },
      weekly: { usedPercentage: 100, resetAt: new Date(now + 5 * 86400_000).toISOString() },
      creditExpiresAt: new Date(now + 2 * 3600_000).toISOString(),
    },
  });
  assert.equal(decision.action, "redeem");
  assert.equal(decision.trigger, "expiring-credit");
});

test("unwalled account with expiring credit is skipped when busiest window resets before expiry (#22706)", () => {
  const now = Date.UTC(2026, 11, 12, 2, 36, 42);
  const decision = decideBankedReset({
    settings: { ...baseSettings, mode: "eager" },
    now,
    history: [],
    pool: [],
    account: {
      id: "acc-2",
      provider: "codex",
      creditType: "full",
      walled: null,
      session: { usedPercentage: 10, resetAt: new Date(now + 3 * 3600_000).toISOString() },
      weekly: { usedPercentage: 90, resetAt: new Date(now + 60_000).toISOString() },
      creditExpiresAt: new Date(now + 20 * 3600_000).toISOString(),
    },
  });
  assert.equal(decision.action, "skip");
  assert.equal(decision.reason, "resets-before-expiry");
});

test("unwalled expiring credit still redeems when the weekly window resets after the guard (#22706)", () => {
  const now = Date.UTC(2026, 11, 12, 2, 36, 42);
  const decision = decideBankedReset({
    settings: { ...baseSettings, mode: "eager" },
    now,
    history: [],
    pool: [],
    account: {
      id: "acc-3",
      provider: "codex",
      creditType: "full",
      walled: null,
      session: { usedPercentage: 10, resetAt: new Date(now + 3 * 3600_000).toISOString() },
      weekly: { usedPercentage: 90, resetAt: new Date(now + 13 * 3600_000).toISOString() },
      creditExpiresAt: new Date(now + 20 * 3600_000).toISOString(),
    },
  });
  assert.equal(decision.action, "redeem");
  assert.equal(decision.trigger, "expiring-credit");
});

test("readBankedResetWindows treats windowExpired=true as unknown (null) (#22706)", () => {
  const windows = readBankedResetWindows(
    (_id, w) =>
      w === "weekly"
        ? { usedPercentage: 100, resetAt: null, reachedThreshold: false, windowExpired: true }
        : { usedPercentage: 10, resetAt: null, reachedThreshold: false, windowExpired: false },
    "conn-1"
  );
  assert.equal(windows.weekly, null);
  assert.deepEqual(windows.session, { usedPercentage: 10, resetAt: null });
});
