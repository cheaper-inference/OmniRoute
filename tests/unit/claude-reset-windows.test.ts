import test from "node:test";
import assert from "node:assert/strict";

const claudeExtraUsage = await import("../../src/lib/providers/claudeExtraUsage.ts");

function futureIso(ms = 60_000) {
  return new Date(Date.now() + ms).toISOString();
}

test("Claude reset selection prefers the first valid session alias over an earlier weekly reset", () => {
  const sessionReset = futureIso(300_000);
  assert.equal(
    claudeExtraUsage.resolveClaudeExtraUsageResetAt({
      quotas: {
        weekly: { resetAt: futureIso() },
        "session (5h)": { resetAt: "invalid" },
        session: { resetAt: sessionReset },
        five_hour: { resetAt: futureIso(120_000) },
      },
    }),
    sessionReset
  );
});

test("Claude reset selection falls back to the earliest future quota regardless of order", () => {
  const earliest = futureIso();
  const invalid = {
    session: { resetAt: futureIso(-60_000) },
    five_hour: { resetAt: " " },
    weekly: { resetAt: "not a date" },
    unknown: null,
  };
  assert.equal(claudeExtraUsage.resolveClaudeExtraUsageResetAt({ quotas: invalid }), null);
  assert.equal(
    claudeExtraUsage.resolveClaudeExtraUsageResetAt({
      quotas: {
        ...invalid,
        monthly: { resetAt: futureIso(600_000) },
        daily: { resetAt: earliest },
        other: { resetAt: futureIso(120_000) },
      },
    }),
    earliest
  );
});

test("Claude uses a five minute cooldown when exhausted windows have no usable reset", (t) => {
  const now = Date.UTC(2026, 0, 1);
  t.mock.timers.enable({ apis: ["Date"], now });
  const update = claudeExtraUsage.buildClaudeExtraUsageConnectionUpdate(
    { provider: "claude", backoffLevel: 3 },
    {
      extraUsage: { is_enabled: true },
      quotas: {
        session: { remaining: 0, resetAt: new Date(now).toISOString() },
        weekly: { remainingPercentage: 0, resetAt: "unknown" },
      },
    }
  );
  assert.equal(update?.rateLimitedUntil, "2026-01-01T00:05:00.000Z");
  assert.equal(update?.backoffLevel, 3);
});
