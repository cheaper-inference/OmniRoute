import test from "node:test";
import assert from "node:assert/strict";

import { getKimiTemporaryRateLimitResetAt } from "../../open-sse/handlers/chatCore/kimiQuotaRecovery.ts";
import { getKimiUsage } from "../../open-sse/services/usage/kimi.ts";

const NOW = Date.parse("2026-08-11T01:00:00.000Z");
const RESET_5H = "2026-08-11T04:49:07.783Z";
const RESET_LATER = "2026-08-11T06:00:00.000Z";

// getKimiUsage names its windows code_7d (weekly count) and code_<N><unit> (limits[] windows),
// not the older Ratelimit / Weekly keys.
test("Kimi usage built by getKimiUsage feeds the temporary-limit reader", async () => {
  const reset5h = new Date(Date.now() + 2 * 3600_000).toISOString();
  const body = {
    usage: {
      limit: "100",
      remaining: "14",
      resetTime: new Date(Date.now() + 3 * 86400_000).toISOString(),
    },
    limits: [
      {
        window: { duration: 300, timeUnit: "TIME_UNIT_MINUTE" },
        detail: { limit: "100", remaining: "0", resetTime: reset5h },
      },
    ],
  };
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response(JSON.stringify(body), { status: 200 })) as typeof fetch;
  try {
    const usage = await getKimiUsage(undefined, "fixture-key", {});
    assert.deepEqual(Object.keys(usage.quotas ?? {}).sort(), ["code_5h", "code_7d"]);
    assert.equal(getKimiTemporaryRateLimitResetAt(usage), reset5h);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Kimi exhausted 5h window with weekly quota left is a temporary limit", () => {
  const usage = {
    quotas: {
      code_7d: { remaining: 14 },
      code_5h: { remaining: 0, resetAt: RESET_5H },
    },
  };
  assert.equal(getKimiTemporaryRateLimitResetAt(usage, NOW), RESET_5H);
});

test("Kimi depleted code_7d is not mistaken for a temporary limit", () => {
  const usage = {
    quotas: {
      code_7d: { remaining: 0, resetAt: RESET_LATER },
      code_5h: { remaining: 0, resetAt: RESET_5H },
    },
  };
  assert.equal(getKimiTemporaryRateLimitResetAt(usage, NOW), null);
});

test("Kimi 5h window with requests left is not a temporary limit", () => {
  const usage = {
    quotas: {
      code_7d: { remaining: 14 },
      code_5h: { remaining: 3, resetAt: RESET_5H },
    },
  };
  assert.equal(getKimiTemporaryRateLimitResetAt(usage, NOW), null);
});

test("Kimi with two exhausted short windows waits for the later reset", () => {
  const usage = {
    quotas: {
      code_7d: { remaining: 14 },
      code_5h: { remaining: 0, resetAt: RESET_5H },
      code_2h: { remaining: 0, resetAt: RESET_LATER },
    },
  };
  assert.equal(getKimiTemporaryRateLimitResetAt(usage, NOW), RESET_LATER);
});

test("Kimi exhausted short window without a future reset is not recoverable", () => {
  const usage = {
    quotas: {
      code_7d: { remaining: 14 },
      code_5h: { remaining: 0, resetAt: "2026-08-11T00:00:00.000Z" },
    },
  };
  assert.equal(getKimiTemporaryRateLimitResetAt(usage, NOW), null);
});

test("Kimi exhausted day window is not treated as a temporary limit", () => {
  const usage = {
    quotas: {
      code_7d: { remaining: 14 },
      code_1d: { remaining: 0, resetAt: RESET_LATER },
    },
  };
  assert.equal(getKimiTemporaryRateLimitResetAt(usage, NOW), null);
});
