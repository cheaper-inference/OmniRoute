import assert from "node:assert/strict";
import test from "node:test";

import { convertCachedUsageToQuotaInfo } from "../../src/lib/usage/cachedQuotaConversion";

test("paid OpenRouter models ignore exhausted free counters without changing the shared cache", () => {
  const usage = {
    quotas: {
      free_daily: { remainingPercentage: 0 },
      free_rpm: { remainingPercentage: 25 },
      credits: { remainingPercentage: 75 },
    },
  };
  const original = structuredClone(usage);
  const paid = convertCachedUsageToQuotaInfo("openrouter", usage, "vendor/model");
  assert.deepEqual(paid?.windows, { credits: { percentUsed: 0.25, resetAt: null } });
  assert.equal(paid?.limitReached, false);
  assert.deepEqual(usage, original);
  const free = convertCachedUsageToQuotaInfo("openrouter", usage, "vendor/model:free");
  assert.equal(free?.windows?.free_daily?.percentUsed, 1);
  assert.equal(free?.windows?.free_rpm?.percentUsed, 0.75);
  assert.equal(free?.limitReached, true);
});

test("missing and free-only windows provide no paid quota reading", () => {
  for (const quotas of [
    null,
    { free_daily: { remainingPercentage: 0 }, free_rpm: { remainingPercentage: 0 } },
  ]) {
    assert.equal(convertCachedUsageToQuotaInfo("openrouter", { quotas }, "vendor/model"), null);
    assert.equal(convertCachedUsageToQuotaInfo("openrouter", { quotas }, null), null);
  }
});
