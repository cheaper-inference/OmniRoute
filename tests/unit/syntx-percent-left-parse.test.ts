import test from "node:test";
import assert from "node:assert/strict";

import {
  buildSyntxUsageResult,
  parseSyntxPercentLeft,
  syntxWindowResetAt,
} from "../../open-sse/services/usage/syntx.ts";

test("parseSyntxPercentLeft strips every percent sign, not only the first", () => {
  assert.equal(parseSyntxPercentLeft("%%50"), 50);
  assert.equal(parseSyntxPercentLeft("% 42,5 %"), 42.5);
});

test("parseSyntxPercentLeft keeps the plain formats working", () => {
  assert.equal(parseSyntxPercentLeft("75%"), 75);
  assert.equal(parseSyntxPercentLeft("12,5%"), 12.5);
  assert.equal(parseSyntxPercentLeft(33), 33);
  assert.equal(parseSyntxPercentLeft("n/a"), 0);
  assert.equal(parseSyntxPercentLeft(null), 0);
});

test("SYNTX clamps each window independently and derives a reset after an invalid expiry", () => {
  const { plan, quotas } = buildSyntxUsageResult(
    { type: " pro ", tokens: "12,5" },
    {
      plan: "  ",
      window_6h: { percent_left: "-3%", expires_at: "invalid", started_at: "2026-12-31T21:00:00Z" },
      window_7d: { percent_left: "105%", expires_at: "2027-01-05T05:00:00Z" },
    }
  );
  assert.equal(plan, "SYNTX Pro");
  assert.equal(quotas.credits.remaining, 12.5);
  assert.equal(quotas.hours.remainingPercentage, 0);
  assert.equal(quotas.hours.used, 100);
  assert.equal(quotas.hours.resetAt, "2027-01-01T03:00:00.000Z");
  assert.equal(quotas.weekly.remainingPercentage, 100);
  assert.equal(quotas.weekly.used, 0);
  assert.equal(quotas.weekly.resetAt, "2027-01-05T05:00:00.000Z");
});

test("SYNTX keeps missing windows undated and rounds used percentages only", () => {
  const { plan, quotas } = buildSyntxUsageResult(
    { tokens: "unknown" },
    { window_7d: { percent_left: "42,56%" } }
  );
  assert.equal(plan, "SYNTX Free");
  assert.equal(quotas.credits.remainingPercentage, 0);
  assert.equal(quotas.hours.resetAt, null);
  assert.equal(quotas.weekly.remaining, 42.56);
  assert.equal(quotas.weekly.used, 57.4);
});

test("SYNTX accepts camel case window timestamps and prefers an explicit expiry", () => {
  const startedAt = "2026-01-01T00:00:00Z";
  const expiresAt = "2026-01-01T02:00:00Z";
  assert.equal(syntxWindowResetAt({ startedAt, expiresAt }, 3600000), "2026-01-01T02:00:00.000Z");
  assert.equal(syntxWindowResetAt({ startedAt }, 3600000), "2026-01-01T01:00:00.000Z");
});

test("SYNTX prioritizes the limits plan and distinguishes numeric credit from a missing wallet", () => {
  const { plan, quotas } = buildSyntxUsageResult({ type: "free", tokens: 2.5 }, { plan: " team " });
  assert.equal(plan, "SYNTX Team");
  assert.equal(quotas.credits.total, 2.5);
  assert.equal(quotas.credits.remainingPercentage, 100);
  const missing = buildSyntxUsageResult({}, {});
  assert.equal(missing.quotas.credits.remaining, 0);
  assert.equal(missing.quotas.credits.remainingPercentage, 0);
});
