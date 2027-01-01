import { after, describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";

import { resetDbInstance } from "../../src/lib/db/core.ts";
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
import {
  isComboRequestScopedFailure,
  isLocalQueueCapacityErrorBody,
  shouldRecordModelLockoutForComboFailure,
} from "../../open-sse/services/combo/comboPredicates.ts";
import { projectPublicErrorIdentifier } from "../../open-sse/utils/publicErrorIdentifiers.ts";
import {
  __resetRateLimitManagerForTests,
  refreshConnectionRateLimits,
  withRateLimit,
} from "../../open-sse/services/rateLimitManager.ts";
import {
  isAccountLocalCapRefusal,
  shouldTripProviderBreakerForResult,
} from "../../src/sse/handlers/chatPredicates.ts";

const HOUR_MS = 60 * 60 * 1000;

const blankForm = {
  rpm: "",
  rpd: "",
  tpm: "",
  tpd: "",
  minTime: "",
  maxWaitMs: "",
  rateLimitMaxConcurrent: "",
  modelConcurrency: "",
};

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

  it("sends an invalid reset time as typed, so the API can refuse it", () => {
    const { overrides } = buildRateLimitOverridesFromForm({
      ...blankForm,
      rpd: "200",
      rpdResetMode: "fixed",
      rpdResetTime: "8:30",
    });
    assert.equal(overrides?.rpdResetTime, "8:30");
    assert.deepEqual(sanitizeRateLimitOverrides(overrides).rejected, ["rpdResetTime"]);
  });

  it("sends an out-of-range window as typed, so the API can refuse it", () => {
    const { overrides } = buildRateLimitOverridesFromForm({
      ...blankForm,
      rpd: "200",
      rpdWindowHours: "25",
    });
    assert.deepEqual(overrides, { rpd: 200, rpdWindowHours: 25 });
    assert.deepEqual(sanitizeRateLimitOverrides(overrides).rejected, ["rpdWindowHours"]);
  });

  it("reads a blank reset time as midnight and drops the reset fields without a cap", () => {
    const fixed = { ...blankForm, rpdResetMode: "fixed" as const, rpdResetTime: "" };
    assert.deepEqual(buildRateLimitOverridesFromForm({ ...fixed, rpd: "5" }).overrides, {
      rpd: 5,
      rpdResetMode: "fixed",
      rpdResetTime: "00:00",
    });
    assert.equal(buildRateLimitOverridesFromForm(fixed).overrides, null);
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

  for (const mode of ["rolling", "fixed"] as const) {
    it(`stores and restores the ${mode} count across restarts`, () => {
      let now = Date.UTC(2026, 11, 5, 12, 0, 0);
      const limiterA = new ConnectionRpdLimiter({ now: () => now });
      const overrides = { rpd: 2, rpdResetMode: mode, rpdResetTime: "00:00" };

      limiterA.tryConsume("conn-persist", overrides);
      const stored = JSON.parse(JSON.stringify(limiterA.snapshot("conn-persist")));

      const limiterB = new ConnectionRpdLimiter({ now: () => now });
      assert.equal(limiterB.restore("conn-persist", stored), true);
      const second = limiterB.tryConsume("conn-persist", overrides);
      assert.ok(second?.allowed === true);
      assert.equal(second.remaining, 0);
      assert.equal(limiterB.tryConsume("conn-persist", overrides)?.allowed, false);

      // A day later the stored count is out of both windows.
      now += 24 * HOUR_MS;
      const limiterC = new ConnectionRpdLimiter({ now: () => now });
      assert.equal(limiterC.restore("conn-persist", stored), false);
      assert.equal(limiterC.snapshot("conn-persist"), null);
    });
  }

  it("ends the last fixed window of the day at the daily reset", () => {
    // Five-hour windows from 00:00 start at 00, 05, 10, 15 and 20 h; the last one has 4 h.
    let now = Date.UTC(2026, 11, 5, 21, 0, 0);
    const midnight = Date.UTC(2026, 11, 6, 0, 0, 0);
    assert.deepEqual(getFixedUtcWindow("00:00", 5, now), {
      periodStartAt: Date.UTC(2026, 11, 5, 20, 0, 0),
      nextResetAt: midnight,
    });

    const limiter = new ConnectionRpdLimiter({ now: () => now });
    const overrides = { rpd: 1, rpdResetMode: "fixed" as const, rpdWindowHours: 5 };
    assert.equal(limiter.tryConsume("conn-last-slot", overrides)?.allowed, true);
    assert.equal(limiter.tryConsume("conn-last-slot", overrides)?.untilMs, midnight);
    now = midnight;
    assert.equal(limiter.tryConsume("conn-last-slot", overrides)?.allowed, true);
  });

  it("keeps the count when the window length changes", () => {
    let now = Date.UTC(2026, 11, 5, 10, 0, 0);
    const limiter = new ConnectionRpdLimiter({ now: () => now });
    assert.equal(limiter.tryConsume("conn-length", { rpd: 1 })?.allowed, true);
    now += 6 * HOUR_MS;
    assert.equal(limiter.tryConsume("conn-length", { rpd: 1 })?.allowed, false);
    assert.equal(limiter.tryConsume("conn-length", { rpd: 1, rpdWindowHours: 5 })?.allowed, true);
  });

  it("ignores a malformed stored count", () => {
    const limiter = new ConnectionRpdLimiter();
    for (const stored of [
      null,
      "x",
      {},
      { minutes: "x" },
      { minutes: [[Date.now(), -1], [1], 7] },
    ]) {
      assert.equal(limiter.restore("conn-bad", stored), false);
    }
  });

  it("keeps the count when the reset mode or the cap changes", () => {
    const now = Date.UTC(2026, 11, 5, 12, 0, 0);
    const limiter = new ConnectionRpdLimiter({ now: () => now });
    assert.equal(limiter.tryConsume("conn-switch", { rpd: 1 })?.allowed, true);
    assert.equal(
      limiter.tryConsume("conn-switch", { rpd: 1, rpdResetMode: "fixed" })?.allowed,
      false
    );
    assert.equal(limiter.tryConsume("conn-switch", { rpd: 2 })?.allowed, true);
  });

  it("reports when a lowered rolling cap really frees a slot", () => {
    const start = Date.UTC(2026, 11, 5, 10, 0, 0);
    let now = start;
    const limiter = new ConnectionRpdLimiter({ now: () => now });
    for (let hour = 0; hour < 4; hour += 1) {
      now = start + hour * HOUR_MS;
      assert.equal(limiter.tryConsume("conn-lower", { rpd: 10 })?.allowed, true);
    }
    // Four requests against a cap of two: three of them have to leave the window first.
    const refused = limiter.tryConsume("conn-lower", { rpd: 2 });
    assert.ok(refused?.allowed === false);
    assert.equal(refused.untilMs, start + 2 * HOUR_MS + 24 * HOUR_MS);
  });

  it("gives a released slot back only once", () => {
    const limiter = new ConnectionRpdLimiter();
    const slot = limiter.tryConsume("conn-release", { rpd: 2 });
    assert.ok(slot?.allowed === true);
    assert.equal(limiter.tryConsume("conn-release", { rpd: 2 })?.allowed, true);
    slot.release();
    slot.release();
    assert.equal(limiter.tryConsume("conn-release", { rpd: 2 })?.allowed, true);
    assert.equal(limiter.tryConsume("conn-release", { rpd: 2 })?.allowed, false);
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

  after(async () => {
    await __resetRateLimitManagerForTests();
    resetDbInstance();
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

  it("treats RATE_LIMIT_RPD_EXCEEDED as this account's own cap, not as a provider failure", () => {
    const err = markLocalRateLimitError(new Error("RPD exceeded"), RATE_LIMIT_RPD_EXCEEDED_CODE);
    const res = markTrustedLocalRateLimitResponse(new Response(null, { status: 429 }), err);

    // A direct request moves on to another account.
    assert.equal(isAccountLocalCapRefusal({ response: res }), true);
    assert.equal(
      isAccountLocalCapRefusal({ response: new Response(null, { status: 429 }) }),
      false
    );

    // A combo moves on to its next target without blaming the model or the provider.
    const scoped = isComboRequestScopedFailure(res, "RPD exceeded");
    assert.equal(scoped, true);
    assert.equal(shouldRecordModelLockoutForComboFailure(scoped), false);
    assert.equal(
      isLocalQueueCapacityErrorBody({ error: { code: RATE_LIMIT_RPD_EXCEEDED_CODE } }),
      false,
      "unlike a full queue, it must not end the combo"
    );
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

  it("tells the client which limit was hit", () => {
    assert.equal(
      projectPublicErrorIdentifier(RATE_LIMIT_RPD_EXCEEDED_CODE, "rate_limited"),
      RATE_LIMIT_RPD_EXCEEDED_CODE
    );
  });
});
