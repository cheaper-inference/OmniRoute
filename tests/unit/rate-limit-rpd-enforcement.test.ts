import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";

import { sanitizeRateLimitOverrides } from "../../src/lib/db/providers/columns.ts";
import { buildRateLimitOverridesFromForm } from "../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/rateLimitOverridesFromForm.ts";
import {
  ConnectionRpdLimiter,
  getDailyUtcWindow,
  getFixedUtcWindow,
} from "../../open-sse/services/rateLimitManager/rpdLimiter.ts";
import {
  getTrustedLocalRateLimitError,
  markLocalRateLimitError,
  markTrustedLocalRateLimitResponse,
  RATE_LIMIT_RPD_EXCEEDED_CODE,
} from "../../open-sse/services/rateLimitManager/errors.ts";
import { isComboRequestScopedFailure } from "../../open-sse/services/combo/comboPredicates.ts";
import {
  __resetRateLimitManagerForTests,
  refreshConnectionRateLimits,
  withRateLimit,
} from "../../open-sse/services/rateLimitManager.ts";
import { shouldTripProviderBreakerForResult } from "../../src/sse/handlers/chatPredicates.ts";

describe("rateLimitOverrides RPD validation & form mapping", () => {
  it("accepts valid rpdResetMode and rpdResetTime in sanitizeRateLimitOverrides", () => {
    const res = sanitizeRateLimitOverrides({
      rpd: 200,
      rpdResetMode: "fixed",
      rpdResetTime: "08:30",
    });
    assert.deepEqual(res.rejected, []);
    assert.deepEqual(res.sanitized, {
      rpd: 200,
      rpdResetMode: "fixed",
      rpdResetTime: "08:30",
    });
  });

  it("rejects invalid rpdResetMode and rpdResetTime values", () => {
    const res = sanitizeRateLimitOverrides({
      rpd: 200,
      rpdResetMode: "weekly",
      rpdResetTime: "25:99",
    });
    assert.deepEqual(res.rejected.sort(), ["rpdResetMode", "rpdResetTime"]);
    assert.deepEqual(res.sanitized, { rpd: 200 });
  });

  it("maps rpdResetMode and rpdResetTime from form fields", () => {
    const { overrides } = buildRateLimitOverridesFromForm({
      rpm: "",
      rpd: "200",
      rpdResetMode: "fixed",
      rpdResetTime: "05:15",
      tpm: "",
      tpd: "",
      minTime: "",
      maxWaitMs: "",
      rateLimitMaxConcurrent: "",
      modelConcurrency: "",
    });
    assert.deepEqual(overrides, {
      rpd: 200,
      rpdResetMode: "fixed",
      rpdResetTime: "05:15",
    });
  });

  it("validates and maps configurable rpdWindowHours (1..24)", () => {
    const valid = sanitizeRateLimitOverrides({
      rpd: 100,
      rpdResetMode: "rolling",
      rpdWindowHours: 5,
    });
    assert.deepEqual(valid.rejected, []);
    assert.deepEqual(valid.sanitized, {
      rpd: 100,
      rpdResetMode: "rolling",
      rpdWindowHours: 5,
    });

    const invalid = sanitizeRateLimitOverrides({
      rpd: 100,
      rpdWindowHours: 25,
    });
    assert.deepEqual(invalid.rejected, ["rpdWindowHours"]);

    const { overrides } = buildRateLimitOverridesFromForm({
      rpm: "",
      rpd: "100",
      rpdResetMode: "fixed",
      rpdResetTime: "00:00",
      rpdWindowHours: "12",
      tpm: "",
      tpd: "",
      minTime: "",
      maxWaitMs: "",
      rateLimitMaxConcurrent: "",
      modelConcurrency: "",
    });
    assert.deepEqual(overrides, {
      rpd: 100,
      rpdResetMode: "fixed",
      rpdResetTime: "00:00",
      rpdWindowHours: 12,
    });
  });
});

describe("ConnectionRpdLimiter", () => {
  it("enforces rolling 24h window and recovers after 24h", () => {
    let now = Date.UTC(2026, 11, 5, 10, 0, 0);
    const limiter = new ConnectionRpdLimiter({ now: () => now });
    const overrides = { rpd: 2, rpdResetMode: "rolling" as const };

    const r1 = limiter.tryConsume("conn-1", overrides);
    assert.equal(r1?.allowed, true);

    now += 60_000;
    const r2 = limiter.tryConsume("conn-1", overrides);
    assert.equal(r2?.allowed, true);

    const r3 = limiter.tryConsume("conn-1", overrides);
    assert.equal(r3?.allowed, false);
    assert.equal(r3?.untilMs, Date.UTC(2026, 11, 5, 10, 0, 0) + 24 * 60 * 60 * 1000);

    // Advance past 24h from first request
    now = Date.UTC(2026, 11, 6, 10, 0, 1);
    const r4 = limiter.tryConsume("conn-1", overrides);
    assert.equal(r4?.allowed, true);
  });

  it("enforces fixed daily UTC reset at arbitrary HH:MM hour", () => {
    // 08:29 UTC — before 08:30 reset, so nextResetAt is today 08:30 UTC
    let now = Date.UTC(2026, 11, 5, 8, 29, 0);
    const limiter = new ConnectionRpdLimiter({ now: () => now });
    const overrides = { rpd: 1, rpdResetMode: "fixed" as const, rpdResetTime: "08:30" };

    const expectedReset = Date.UTC(2026, 11, 5, 8, 30, 0);
    assert.deepEqual(getDailyUtcWindow("08:30", now), {
      periodStartAt: Date.UTC(2026, 11, 4, 8, 30, 0),
      nextResetAt: expectedReset,
    });

    const r1 = limiter.tryConsume("conn-fixed", overrides);
    assert.equal(r1?.allowed, true);

    const r2 = limiter.tryConsume("conn-fixed", overrides);
    assert.equal(r2?.allowed, false);
    assert.equal(r2?.untilMs, expectedReset);

    // 1 minute later at 08:30:00 UTC -> new window, counter resets immediately
    now = expectedReset;
    const r3 = limiter.tryConsume("conn-fixed", overrides);
    assert.equal(r3?.allowed, true);
  });

  it("exports and restores active fixed-window snapshots across restarts", () => {
    let now = Date.UTC(2026, 11, 5, 12, 0, 0);
    const limiterA = new ConnectionRpdLimiter({ now: () => now });
    const overrides = { rpd: 2, rpdResetMode: "fixed" as const, rpdResetTime: "00:00" };

    limiterA.tryConsume("conn-persist", overrides);
    const exported = limiterA.exportFixedSnapshots();

    const limiterB = new ConnectionRpdLimiter({ now: () => now });
    limiterB.importFixedSnapshots(exported);

    const r2 = limiterB.tryConsume("conn-persist", overrides);
    assert.equal(r2?.allowed, true);
    assert.equal(r2?.remaining, 0);

    const r3 = limiterB.tryConsume("conn-persist", overrides);
    assert.equal(r3?.allowed, false);

    // Next UTC day: stale snapshot is ignored
    now = Date.UTC(2026, 11, 6, 0, 0, 0);
    const limiterC = new ConnectionRpdLimiter({ now: () => now });
    limiterC.importFixedSnapshots(exported);
    const r4 = limiterC.tryConsume("conn-persist", overrides);
    assert.equal(r4?.allowed, true);
    assert.equal(r4?.remaining, 1);
  });

  it("enforces configurable rolling window hours (e.g. 5h)", () => {
    let now = Date.UTC(2026, 11, 5, 10, 0, 0);
    const limiter = new ConnectionRpdLimiter({ now: () => now });
    const overrides = { rpd: 1, rpdResetMode: "rolling" as const, rpdWindowHours: 5 };

    assert.equal(limiter.tryConsume("conn-5h", overrides)?.allowed, true);
    const blocked = limiter.tryConsume("conn-5h", overrides);
    assert.equal(blocked?.allowed, false);
    assert.equal(blocked?.untilMs, Date.UTC(2026, 11, 5, 15, 0, 0));

    now = Date.UTC(2026, 11, 5, 15, 0, 1);
    assert.equal(limiter.tryConsume("conn-5h", overrides)?.allowed, true);
  });

  it("enforces configurable fixed UTC window hours (e.g. 12h)", () => {
    let now = Date.UTC(2026, 11, 5, 2, 0, 0);
    const limiter = new ConnectionRpdLimiter({ now: () => now });
    const overrides = {
      rpd: 1,
      rpdResetMode: "fixed" as const,
      rpdResetTime: "00:00",
      rpdWindowHours: 12,
    };

    assert.deepEqual(getFixedUtcWindow("00:00", 12, now), {
      periodStartAt: Date.UTC(2026, 11, 5, 0, 0, 0),
      nextResetAt: Date.UTC(2026, 11, 5, 12, 0, 0),
    });

    assert.equal(limiter.tryConsume("conn-12h", overrides)?.allowed, true);
    const blocked = limiter.tryConsume("conn-12h", overrides);
    assert.equal(blocked?.allowed, false);
    assert.equal(blocked?.untilMs, Date.UTC(2026, 11, 5, 12, 0, 0));

    now = Date.UTC(2026, 11, 5, 12, 0, 0);
    assert.equal(limiter.tryConsume("conn-12h", overrides)?.allowed, true);
  });
});

describe("withRateLimit RPD enforcement & combo failover semantics", () => {
  beforeEach(async () => {
    await __resetRateLimitManagerForTests();
  });

  it("enforces RPD on connections even without Bottleneck rateLimitProtection enabled", async () => {
    refreshConnectionRateLimits("conn-y-api", { rpd: 2, rpdResetMode: "rolling" });

    let calls = 0;
    const run = () =>
      withRateLimit("y-api", "conn-y-api", "model-a", async () => {
        calls += 1;
        return "ok";
      });

    assert.equal(await run(), "ok");
    assert.equal(await run(), "ok");
    assert.equal(calls, 2);

    await assert.rejects(run, (err: unknown) => {
      const trusted = getTrustedLocalRateLimitError(err);
      assert.ok(trusted);
      assert.equal(trusted.code, RATE_LIMIT_RPD_EXCEEDED_CODE);
      assert.equal(trusted.status, 429);
      return true;
    });
    assert.equal(calls, 2);
  });

  it("treats RATE_LIMIT_RPD_EXCEEDED as connection-scoped (not request-scoped or breaker-tripping)", () => {
    const err = markLocalRateLimitError(new Error("RPD exceeded"), RATE_LIMIT_RPD_EXCEEDED_CODE);
    const res = markTrustedLocalRateLimitResponse(new Response(null, { status: 429 }), err);

    assert.equal(isComboRequestScopedFailure(res, "RPD exceeded"), false);
    assert.equal(
      shouldTripProviderBreakerForResult(
        { status: 429, response: res, errorCode: RATE_LIMIT_RPD_EXCEEDED_CODE, error: err },
        false,
        false,
        "y-api"
      ),
      false
    );
  });
});
