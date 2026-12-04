/**
 * Per-connection RPD / TPM / TPD overrides.
 *
 * The connection editor saves these three limits, but before this change only
 * the RPM override reached the limiter: the others were stored and ignored.
 * These tests pin that each one now stops new requests once spent, frees up
 * as its window slides, and is reported as OmniRoute's own 429 (not an
 * upstream failure).
 */
import { describe, it, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";

import {
  checkConnectionBudget,
  clearConnectionBudgetUsage,
  getConnectionBudgetUsage,
  getTrackedConnectionBudgetCount,
  hasConnectionBudgets,
  recordConnectionRequest,
  recordConnectionTokens,
  sweepIdleConnectionBudgets,
} from "../../open-sse/services/rateLimitManager/connectionBudgets.ts";
import { createStreamingErrorResult } from "../../open-sse/handlers/chatCore/streamErrorResult.ts";
import {
  getTrustedLocalRateLimitError,
  RATE_LIMIT_BUDGET_EXHAUSTED_CODE,
} from "../../open-sse/services/rateLimitManager/errors.ts";
import * as rateLimitManager from "../../open-sse/services/rateLimitManager.ts";
import { emitUsageRecorded } from "../../src/lib/usage/usageEvents.ts";

const T0 = Date.UTC(2026, 11, 1, 12, 0, 0);
const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;

describe("connectionBudgets (pure)", () => {
  beforeEach(() => clearConnectionBudgetUsage());
  afterEach(() => clearConnectionBudgetUsage());

  it("treats missing, zero and negative limits as no budget", () => {
    assert.equal(hasConnectionBudgets(null), false);
    assert.equal(hasConnectionBudgets({}), false);
    assert.equal(hasConnectionBudgets({ rpd: 0, tpm: -1 }), false);
    assert.equal(hasConnectionBudgets({ tpd: 10 }), true);
  });

  it("rejects the request after RPD is spent and frees up a day later", () => {
    const limits = { rpd: 3 };
    for (let i = 0; i < 3; i++) {
      assert.equal(checkConnectionBudget("c1", limits, T0 + i * MINUTE), null);
      recordConnectionRequest("c1", T0 + i * MINUTE);
    }

    const err = checkConnectionBudget("c1", limits, T0 + 5 * MINUTE);
    assert.ok(err, "fourth request in the day must be rejected");
    assert.equal(err.code, RATE_LIMIT_BUDGET_EXHAUSTED_CODE);
    assert.equal(err.status, 429);
    assert.equal(err.metric, "rpd");
    assert.equal(err.used, 3);
    assert.equal(err.limit, 3);
    // The first request leaves the 24h window one day (plus its minute bucket) later.
    assert.ok(err.retryAfterMs > 23 * HOUR && err.retryAfterMs <= 24 * HOUR);
    assert.deepEqual(getTrustedLocalRateLimitError(err), {
      code: RATE_LIMIT_BUDGET_EXHAUSTED_CODE,
      status: 429,
      retryAfterMs: err.retryAfterMs,
    });

    assert.equal(checkConnectionBudget("c1", limits, T0 + 24 * HOUR + MINUTE), null);
  });

  it("rejects after TPM is spent and recovers once the minute slides past", () => {
    const limits = { tpm: 1000 };
    recordConnectionTokens("c1", 600, T0);
    assert.equal(checkConnectionBudget("c1", limits, T0 + SECOND), null);
    recordConnectionTokens("c1", 500, T0 + 10 * SECOND);

    const err = checkConnectionBudget("c1", limits, T0 + 20 * SECOND);
    assert.ok(err);
    assert.equal(err.metric, "tpm");
    assert.equal(err.used, 1100);
    // Dropping the 600-token bucket (recorded at T0) brings usage under the limit.
    assert.equal(err.retryAfterMs, 41 * SECOND);

    assert.equal(checkConnectionBudget("c1", limits, T0 + 61 * SECOND), null);
  });

  it("rejects after TPD is spent even when the minute window is clear", () => {
    const limits = { tpm: 1_000_000, tpd: 5000 };
    recordConnectionTokens("c1", 3000, T0);
    recordConnectionTokens("c1", 2500, T0 + 2 * HOUR);

    const err = checkConnectionBudget("c1", limits, T0 + 3 * HOUR);
    assert.ok(err);
    assert.equal(err.metric, "tpd");
    assert.equal(err.used, 5500);
  });

  it("keeps each connection's usage separate", () => {
    recordConnectionTokens("c1", 2000, T0);
    assert.ok(checkConnectionBudget("c1", { tpm: 1000 }, T0));
    assert.equal(checkConnectionBudget("c2", { tpm: 1000 }, T0), null);
  });

  it("keeps the connection id out of the client-facing message", () => {
    recordConnectionRequest("conn-secret-id", T0);
    const err = checkConnectionBudget("conn-secret-id", { rpd: 1 }, T0, "openai/gpt-x");
    assert.ok(err);
    assert.doesNotMatch(err.message, /conn-secret-id/);
    assert.match(err.message, /openai\/gpt-x/);
  });

  it("drops connections whose windows have emptied", () => {
    recordConnectionRequest("idle", T0);
    recordConnectionTokens("busy", 10, T0 + 23 * HOUR);
    assert.equal(getTrackedConnectionBudgetCount(), 2);

    sweepIdleConnectionBudgets(T0 + 24 * HOUR + 2 * MINUTE, true);
    assert.equal(getTrackedConnectionBudgetCount(), 1);
    assert.equal(getConnectionBudgetUsage("busy", T0 + 24 * HOUR + 2 * MINUTE).tokensDay, 10);
  });

  it("ignores empty, negative and non-finite token counts", () => {
    recordConnectionTokens("c1", 0, T0);
    recordConnectionTokens("c1", -5, T0);
    recordConnectionTokens("c1", Number.NaN, T0);
    recordConnectionTokens(null, 100, T0);
    assert.deepEqual(getConnectionBudgetUsage("c1", T0), {
      requestsDay: 0,
      tokensMinute: 0,
      tokensDay: 0,
    });
  });
});

describe("withRateLimit enforces RPD/TPM/TPD overrides", () => {
  beforeEach(async () => {
    await rateLimitManager.__resetRateLimitManagerForTests();
  });
  afterEach(async () => {
    rateLimitManager.refreshConnectionRateLimits("budget-conn", null);
    await rateLimitManager.__resetRateLimitManagerForTests();
  });

  it("rejects once RPD is spent, even with rate-limit protection off", async () => {
    rateLimitManager.refreshConnectionRateLimits("budget-conn", { rpd: 2 });
    let calls = 0;
    const run = () =>
      rateLimitManager.withRateLimit("openai", "budget-conn", "gpt-x", async () => {
        calls++;
        return "ok";
      });

    assert.equal(await run(), "ok");
    assert.equal(await run(), "ok");
    await assert.rejects(run(), (err: Error & { code?: string; status?: number }) => {
      assert.equal(err.code, RATE_LIMIT_BUDGET_EXHAUSTED_CODE);
      assert.equal(err.status, 429);
      assert.match(err.message, /requests per day \(RPD\)/);
      return true;
    });
    assert.equal(calls, 2, "the rejected request must never reach the upstream call");
  });

  it("counts tokens from recorded usage rows and rejects once TPM is spent", async () => {
    rateLimitManager.refreshConnectionRateLimits("budget-conn", { tpm: 1000 });
    const run = () =>
      rateLimitManager.withRateLimit("openai", "budget-conn", "gpt-x", async () => "ok");

    assert.equal(await run(), "ok");
    emitUsageRecorded("openai", "budget-conn", 1200);
    await assert.rejects(run(), (err: Error & { code?: string }) => {
      assert.equal(err.code, RATE_LIMIT_BUDGET_EXHAUSTED_CODE);
      assert.match(err.message, /tokens per minute \(TPM\)/);
      return true;
    });
  });

  it("does not track tokens for a connection without a token override", () => {
    rateLimitManager.refreshConnectionRateLimits("budget-conn", { rpm: 60 });
    emitUsageRecorded("openai", "budget-conn", 5000);
    assert.deepEqual(getConnectionBudgetUsage("budget-conn"), {
      requestsDay: 0,
      tokensMinute: 0,
      tokensDay: 0,
    });
  });

  it("forgets counted usage when the budget overrides are removed", async () => {
    rateLimitManager.refreshConnectionRateLimits("budget-conn", { tpd: 100 });
    emitUsageRecorded("openai", "budget-conn", 500);
    assert.equal(getConnectionBudgetUsage("budget-conn").tokensDay, 500);

    rateLimitManager.refreshConnectionRateLimits("budget-conn", { rpm: 60 });
    assert.equal(getConnectionBudgetUsage("budget-conn").tokensDay, 0);
    assert.equal(
      await rateLimitManager.withRateLimit("openai", "budget-conn", "gpt-x", async () => "ok"),
      "ok"
    );
  });
});

describe("RPD is charged only when a request is dispatched", () => {
  beforeEach(async () => {
    await rateLimitManager.__resetRateLimitManagerForTests();
  });
  afterEach(async () => {
    rateLimitManager.refreshConnectionRateLimits("budget-conn", null);
    rateLimitManager.disableRateLimitProtection("budget-conn");
    await rateLimitManager.__resetRateLimitManagerForTests();
  });

  it("does not charge an aborted request", async () => {
    rateLimitManager.refreshConnectionRateLimits("budget-conn", { rpd: 5 });
    rateLimitManager.enableRateLimitProtection("budget-conn");
    const controller = new AbortController();
    controller.abort();
    await assert.rejects(
      rateLimitManager.withRateLimit(
        "openai",
        "budget-conn",
        "gpt-x",
        async () => "ok",
        controller.signal
      )
    );
    assert.equal(getConnectionBudgetUsage("budget-conn").requestsDay, 0);
  });

  it("does not charge a request whose queue budget is already spent", async () => {
    rateLimitManager.refreshConnectionRateLimits("budget-conn", { rpd: 5 });
    rateLimitManager.enableRateLimitProtection("budget-conn");
    await assert.rejects(
      rateLimitManager.withRateLimit("openai", "budget-conn", "gpt-x", async () => "ok", null, 0)
    );
    assert.equal(getConnectionBudgetUsage("budget-conn").requestsDay, 0);
  });

  it("charges a request dispatched through the limiter", async () => {
    rateLimitManager.refreshConnectionRateLimits("budget-conn", { rpd: 5 });
    rateLimitManager.enableRateLimitProtection("budget-conn");
    assert.equal(
      await rateLimitManager.withRateLimit("openai", "budget-conn", "gpt-x", async () => "ok"),
      "ok"
    );
    assert.equal(getConnectionBudgetUsage("budget-conn").requestsDay, 1);
  });
});

describe("spent-budget 429 carries Retry-After", () => {
  it("adds Retry-After to the streaming error result", () => {
    const result = createStreamingErrorResult(
      429,
      "spent",
      RATE_LIMIT_BUDGET_EXHAUSTED_CODE,
      undefined,
      90_500
    );
    assert.equal(result.response.headers.get("Retry-After"), "91");
    const without = createStreamingErrorResult(429, "spent", RATE_LIMIT_BUDGET_EXHAUSTED_CODE);
    assert.equal(without.response.headers.get("Retry-After"), null);
  });
});
