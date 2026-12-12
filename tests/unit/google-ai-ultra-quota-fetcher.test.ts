import test from "node:test";
import assert from "node:assert/strict";

const { parseGoogleAiUltraUsageResponse } =
  await import("../../open-sse/services/googleAiUltraQuotaFetcher.ts");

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
