import assert from "node:assert/strict";
import test from "node:test";

import type { FreeTierSummary } from "../../src/shared/types/freeTierSummary.ts";

process.env.INITIAL_PASSWORD = "test-bootstrap-password-for-promotions-summary";

const { GET } = await import("../../src/app/api/free-tier/summary/route.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { clearRadarPromotionsCache, setRadarPromotionsCache } =
  await import("../../src/lib/db/radarPromotions.ts");
const { getActivePromotionsSummary } = await import("../../src/lib/radar/promotions.ts");

const NOW = "2026-12-02T12:00:00.000Z";
const END = "2026-12-03T12:00:00.000Z";
const VERSION = "2026.12.02.1";
const OFFICIAL = "https://provider.example/promotion";

function seedPromotions() {
  setRadarPromotionsCache({
    version: VERSION,
    fetchedAt: NOW,
    signature: "test-signature-not-verified-on-read",
    payload: JSON.stringify({
      schemaVersion: 1,
      version: VERSION,
      generatedAt: NOW,
      promotions: [
        {
          id: "test-promotion",
          provider: "test-provider",
          category: "time_limited_promo",
          scope: "api",
          title: { en: "Test promotion" },
          conditions: { en: "Use the API" },
          amount: { kind: "tokens", count: 2_000_000, period: "one-time" },
          models: [],
          gates: [],
          startsAt: null,
          validUntil: END,
          verified: true,
          evidence: { url: OFFICIAL, observedAt: NOW, quote: { en: "Test" }, method: "manual" },
          links: { official: OFFICIAL },
          lastVerifiedAt: NOW,
          discovery: "manual",
        },
      ],
    }),
  });
}

async function getSummary(): Promise<FreeTierSummary> {
  const response = await GET(new Request("https://omni.test/api/free-tier/summary"));
  assert.equal(response.status, 200);
  return response.json();
}

test.beforeEach((context) => {
  context.mock.timers.enable({ apis: ["Date"], now: new Date(NOW) });
  process.env.RADAR_ENABLED = "true";
  clearRadarPromotionsCache();
});
test.after(() => resetDbInstance());

test("the public summary serves the active promotions from the local cache", async () => {
  seedPromotions();
  const { activePromotions } = await getSummary();
  assert.deepEqual(activePromotions, {
    tokens: 2_000_000,
    count: 1,
    nextExpiry: END,
    asOf: NOW,
  });
  assert.deepEqual(activePromotions, getActivePromotionsSummary());
});

test("cached promotions leave the recurring, row-sum and social-gated totals unchanged", async () => {
  const before = await getSummary();
  seedPromotions();
  const after = await getSummary();
  assert.equal(after.steadyRecurringTokens, before.steadyRecurringTokens);
  assert.equal(after.realTokens, before.realTokens);
  assert.deepEqual(after.rowSum, before.rowSum);
  assert.equal(after.socialGatedTokens, before.socialGatedTokens);
});

test("the summary returns null for active promotions when Radar is disabled", async () => {
  seedPromotions();
  process.env.RADAR_ENABLED = "false";
  assert.equal((await getSummary()).activePromotions, null);
});
