import test from "node:test";
import assert from "node:assert/strict";

const { fetchGoogleAiUltraQuota, parseGoogleAiUltraUsageResponse } =
  await import("../../src/lib/usage/googleAiUltraQuotaFetcher.ts");

test("remainingPercentage maps to used percent plus the monthly window", () => {
  const quota = parseGoogleAiUltraUsageResponse({
    remainingPercentage: 23.4,
    resetTime: "2027-01-01T00:00:00Z",
    modelUsages: [
      { modelId: "gemini-4-hydrogen", usedPercentage: 10 },
      { modelId: "gemini-4-carbon", usedPercentage: 70 },
    ],
  });
  assert.ok(quota);
  assert.equal(quota.percentUsed, 76.6);
  assert.equal(quota.windowMonthly?.percentUsed, 76.6);
  assert.equal(quota.resetAt, "2027-01-01T00:00:00Z");
  assert.deepEqual(
    quota.modelShares?.map((share) => share.model),
    ["gemini-4-carbon", "gemini-4-hydrogen"]
  );
});

test("a response without remainingPercentage is unreadable", () => {
  assert.equal(parseGoogleAiUltraUsageResponse({}), null);
  assert.equal(parseGoogleAiUltraUsageResponse({ remainingPercentage: "50" }), null);
  assert.equal(parseGoogleAiUltraUsageResponse(null), null);
});

const quotaResponse = () => Response.json({ remainingPercentage: 70 });

test("monthly allowance uses the persisted row token without rotating it", async () => {
  const result = await fetchGoogleAiUltraQuota("stored-ultra", undefined, {
    loadConnection: async () => ({
      accessToken: "stored-access",
      refreshToken: "stored-refresh",
      expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
      providerSpecificData: { accessToken: "wrong-location" },
    }),
    refresh: async () => assert.fail("a fresh token must not rotate"),
    request: async (token) => {
      assert.equal(token, "stored-access");
      return quotaResponse();
    },
  });
  assert.equal(result?.percentUsed, 30);
});

test("near-expiry quota read refreshes once using the persisted refresh token", async () => {
  const observed: string[] = [];
  const result = await fetchGoogleAiUltraQuota("expiring-ultra", undefined, {
    loadConnection: async () => ({
      accessToken: "old-access",
      refreshToken: "stored-refresh",
      expiresAt: new Date(Date.now() + 1000).toISOString(),
    }),
    refresh: async ({ refreshToken }) => {
      assert.equal(refreshToken, "stored-refresh");
      observed.push("refresh");
      return "new-access";
    },
    request: async (token) => {
      observed.push(token);
      return quotaResponse();
    },
  });
  assert.equal(result?.percentUsed, 30);
  assert.deepEqual(observed, ["refresh", "new-access"]);
});

test("quota 401 retries once; a repeated 401 does not rotate again", async () => {
  const observed: string[] = [];
  const result = await fetchGoogleAiUltraQuota("revoked-ultra", undefined, {
    loadConnection: async () => ({
      accessToken: "old-access",
      refreshToken: "stored-refresh",
      expiresAt: null,
    }),
    refresh: async ({ expiresAt }) => {
      assert.equal(expiresAt, 0);
      observed.push("refresh");
      return "new-access";
    },
    request: async (token) => {
      observed.push(token);
      return new Response(null, { status: 401 });
    },
  });
  assert.equal(result, null);
  assert.deepEqual(observed, ["old-access", "refresh", "new-access"]);
});

test("quota without persisted credentials fails open without sending requests", async () => {
  const observed: string[] = [];
  const result = await fetchGoogleAiUltraQuota("empty-ultra", undefined, {
    loadConnection: async () => ({ providerSpecificData: { accessToken: "wrong-location" } }),
    refresh: async () => {
      observed.push("refresh");
      return null;
    },
    request: async () => {
      observed.push("request");
      return quotaResponse();
    },
  });
  assert.equal(result, null);
  assert.deepEqual(observed, []);
});
