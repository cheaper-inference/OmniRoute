import assert from "node:assert/strict";
import test from "node:test";
import { getKimiTemporaryRateLimitResetAt } from "../../open-sse/handlers/chatCore/kimiQuotaRecovery.ts";

const NOW = Date.parse("2026-08-11T01:00:00.000Z");
const RESET_AT = "2026-08-11T04:49:07.783Z";

test("Kimi temporary request limit stays recoverable when weekly quota remains", () => {
  const resetAt = getKimiTemporaryRateLimitResetAt(
    {
      quotas: {
        Ratelimit: { remaining: 0, resetAt: RESET_AT },
        Weekly: { remaining: 14 },
      },
    },
    NOW
  );

  assert.equal(resetAt, RESET_AT);
});

test("Kimi depleted weekly quota is not mistaken for a temporary request limit", () => {
  const resetAt = getKimiTemporaryRateLimitResetAt(
    {
      quotas: {
        Ratelimit: { remaining: 0, resetAt: RESET_AT },
        Weekly: { remaining: 0 },
      },
    },
    NOW
  );

  assert.equal(resetAt, null);
});

test("Kimi count and membership windows wait for every depleted short window", () => {
  const laterReset = "2026-08-11T05:00:00.000Z";
  const resetAt = getKimiTemporaryRateLimitResetAt(
    {
      quotas: {
        code_7d: { remaining: 14 },
        code_5h: { remaining: 0, resetAt: RESET_AT },
        code_5h_2: { remaining: 0, resetAt: laterReset },
        code_1h: { remaining: 0, resetAt: "2026-08-11T02:00:00.000Z" },
      },
    },
    NOW
  );

  assert.equal(resetAt, laterReset);
});

test("Kimi accepts the session and weekly fallback windows with percentage quotas", () => {
  const resetAt = getKimiTemporaryRateLimitResetAt(
    {
      quotas: {
        "session (5h)": { remainingPercentage: 0, resetAt: RESET_AT },
        "weekly (7d)": { remainingPercentage: 14 },
      },
    },
    NOW
  );

  assert.equal(resetAt, RESET_AT);
});

test("Kimi does not recover a short window when another weekly quota is depleted", () => {
  const resetAt = getKimiTemporaryRateLimitResetAt(
    {
      quotas: {
        code_7d: { remaining: 14 },
        code_7d_2: { remaining: 0 },
        code_5h: { remaining: 0, resetAt: RESET_AT },
      },
    },
    NOW
  );

  assert.equal(resetAt, null);
});

test("Kimi needs a future short-window reset and an available weekly quota", () => {
  const shortWindow = { remaining: 0, resetAt: RESET_AT };
  const usage = { quotas: { code_1h: shortWindow, code_1w: { remaining: 14 } } };
  assert.equal(
    getKimiTemporaryRateLimitResetAt(
      { quotas: { code_1h: shortWindow, monthly: { remaining: 14 } } },
      NOW
    ),
    null
  );
  assert.equal(getKimiTemporaryRateLimitResetAt(usage, Date.parse(RESET_AT) - 60_000), RESET_AT);
  assert.equal(getKimiTemporaryRateLimitResetAt(usage, Date.parse(RESET_AT)), null);
});
