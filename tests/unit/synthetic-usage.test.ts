import assert from "node:assert/strict";
import test from "node:test";

import { getUsageForProvider } from "../../open-sse/services/usage.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(resetDbInstance);

const connection = { provider: "synthetic", apiKey: "test-key" };
const legacyQuota = { limit: 500, requests: 25, renewsAt: "2026-12-01T00:00:00Z" };
const regeneration = { nextRegenAt: "2026-11-29T13:30:00Z", nextRegenPercent: 2 };

for (const field of ["planWeeklyLimit", "weeklyTokenLimit"]) {
  test(`Synthetic treats ${field} as the weekly credit balance`, async (t) => {
    const fetchMock = t.mock.method(globalThis, "fetch", async () =>
      Response.json({
        subscription: legacyQuota,
        [field]: { percentRemaining: 34.47, ...regeneration },
      })
    );

    const result = await getUsageForProvider(connection);

    assert.deepEqual(result, {
      plan: "Synthetic",
      quotas: {
        weekly: {
          used: 65.53,
          total: 100,
          remaining: 34.47,
          remainingPercentage: 34.47,
          resetAt: null,
          unlimited: false,
          displayName: "Weekly credits",
          isPercentageOnly: true,
        },
      },
    });
    assert.equal(fetchMock.mock.callCount(), 1);
    const [url, init] = fetchMock.mock.calls[0].arguments;
    assert.equal(url, "https://api.synthetic.new/v2/quotas");
    assert.equal(new Headers(init?.headers).get("Authorization"), "Bearer test-key");
  });
}

test("Synthetic prefers a valid plan percentage, including zero", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      planWeeklyLimit: { percentRemaining: 0 },
      weeklyTokenLimit: { percentRemaining: 50 },
      subscription: legacyQuota,
    })
  );

  const result = await getUsageForProvider(connection);

  assert.partialDeepStrictEqual(result, {
    quotas: { weekly: { remainingPercentage: 0, used: 100 } },
  });
});

test("Synthetic accepts the alternate weekly field when the plan percentage is missing", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      planWeeklyLimit: { percentRemaining: null, ...regeneration },
      weeklyTokenLimit: { percentRemaining: "105" },
      subscription: legacyQuota,
    })
  );

  const result = await getUsageForProvider(connection);

  assert.partialDeepStrictEqual(result, {
    quotas: { weekly: { remainingPercentage: 100, used: 0 } },
  });
});

test("Synthetic falls back to legacy requests and their renewal when weekly data is unusable", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      planWeeklyLimit: { percentRemaining: " " },
      weeklyTokenLimit: { percentRemaining: "invalid" },
      subscription: legacyQuota,
    })
  );

  const result = await getUsageForProvider(connection);

  assert.deepEqual(result, {
    plan: "Synthetic",
    quotas: {
      requests: {
        used: 25,
        total: 500,
        remaining: 475,
        remainingPercentage: 95,
        resetAt: "2026-12-01T00:00:00.000Z",
        unlimited: false,
        displayName: "Requests",
      },
    },
  });
});
