import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// FreeTheAi pricing sync source (#24246): per-model prices from
// https://freetheai.org/api/public/prices (USD per 1M tokens, no auth).

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-pricing-sync-fta-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const pricingSync = await import("../../src/lib/pricingSync.ts");
const settings = await import("../../src/lib/db/settings/pricing.ts");
const { resolvePricingRow } = await import("../../src/lib/usage/costCalculator.ts");
const { pricingSyncSourceSchema, pricingSyncRequestSchema } =
  await import("../../src/shared/validation/schemas/pricing.ts");

const originalFetch = globalThis.fetch;

function fixture() {
  return {
    basis: "cheapest_live_offer",
    updated_at: "2026-12-27T00:00:00Z",
    models: [
      {
        model: "GLM 5.3",
        slug: "glm-5.3",
        input_usd_per_mtok: 0.6,
        output_usd_per_mtok: 2.2,
        official_input_usd_per_mtok: 1,
        official_output_usd_per_mtok: 3,
        below_official_pct: 40,
        providers: 3,
      },
      { slug: "free-model", input_usd_per_mtok: 0, output_usd_per_mtok: 0 },
      // Malformed rows must be skipped, never turned into invented prices.
      { slug: "negative", input_usd_per_mtok: -1, output_usd_per_mtok: 2 },
      { slug: "missing-output", input_usd_per_mtok: 1 },
      { slug: "string-price", input_usd_per_mtok: "1", output_usd_per_mtok: "2" },
      { slug: "", input_usd_per_mtok: 1, output_usd_per_mtok: 1 },
    ],
  };
}

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("freetheai is an accepted sync source in the request schema", () => {
  assert.equal(pricingSyncSourceSchema.safeParse("freetheai").success, true);
  assert.equal(pricingSyncSourceSchema.safeParse("litellm").success, true);
  assert.equal(pricingSyncRequestSchema.safeParse({ sources: ["freetheai"] }).success, true);
});

test("transformFreeTheAiPrices keeps only valid rows, USD per 1M tokens, no invented cache price", () => {
  const out = pricingSync.transformFreeTheAiPrices(fixture());
  assert.deepEqual(Object.keys(out), ["freetheai"]);
  assert.deepEqual(out.freetheai, {
    "glm-5.3": { input: 0.6, output: 2.2 },
    "free-model": { input: 0, output: 0 },
  });
});

test("transformFreeTheAiPrices rejects a payload that is not the documented shape", () => {
  assert.throws(() => pricingSync.transformFreeTheAiPrices({ nope: true }), /FreeTheAi/);
  assert.throws(() => pricingSync.transformFreeTheAiPrices(null), /FreeTheAi/);
});

test("sync from freetheai stores prices, user override wins, sub-provider ids resolve", async () => {
  let requestedUrl = "";
  globalThis.fetch = (async (url: string | URL | Request) => {
    requestedUrl = String(url);
    return new Response(JSON.stringify(fixture()), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;

  const result = await pricingSync.syncPricingFromSources({ sources: ["freetheai"] });
  assert.equal(result.success, true, result.error);
  assert.equal(requestedUrl, "https://freetheai.org/api/public/prices");
  assert.equal(result.modelCount, 2);

  const row = await settings.getPricingForModel("freetheai", "glm-5.3");
  assert.equal(row?.input, 0.6);
  assert.equal(row?.output, 2.2);

  // Sub-provider ids (freetheai/<sub>/<model>, fta/<sub>/<model>) resolve to the model slug price.
  const viaFull = await resolvePricingRow("freetheai", "freetheai/zai/glm-5.3");
  assert.equal(viaFull?.input, 0.6);
  const viaAlias = await resolvePricingRow("freetheai", "fta/zai/glm-5.3");
  assert.equal(viaAlias?.output, 2.2);

  // A user-set price always wins over the synced one.
  await settings.updatePricing({ freetheai: { "glm-5.3": { input: 9, output: 9 } } });
  const overridden = await settings.getPricingForModel("freetheai", "glm-5.3");
  assert.equal(overridden?.input, 9);
  assert.equal(overridden?.output, 9);
});

test("litellm + freetheai in one sync keeps both sources' rows", async () => {
  globalThis.fetch = (async (url: string | URL | Request) => {
    const body = String(url).includes("freetheai.org")
      ? fixture()
      : {
          "openai/gpt-4o": {
            input_cost_per_token: 0.0000025,
            output_cost_per_token: 0.00001,
            litellm_provider: "openai",
            mode: "chat",
          },
        };
    return new Response(JSON.stringify(body), { status: 200 });
  }) as typeof fetch;

  const result = await pricingSync.syncPricingFromSources({
    sources: ["litellm", "freetheai"],
    dryRun: true,
  });
  assert.equal(result.success, true, result.error);
  assert.equal(result.data?.openai?.["gpt-4o"]?.input, 2.5);
  assert.equal(result.data?.freetheai?.["glm-5.3"]?.input, 0.6);
});

test("freetheai fetch failure and invalid JSON surface as a failed sync, not a partial write", async () => {
  globalThis.fetch = (async () =>
    new Response("nope", { status: 503, statusText: "Service Unavailable" })) as typeof fetch;
  const failed = await pricingSync.syncPricingFromSources({ sources: ["freetheai"], dryRun: true });
  assert.equal(failed.success, false);
  assert.match(String(failed.error), /FreeTheAi/);

  globalThis.fetch = (async () => new Response("<html>", { status: 200 })) as typeof fetch;
  const bad = await pricingSync.syncPricingFromSources({ sources: ["freetheai"], dryRun: true });
  assert.equal(bad.success, false);
  assert.match(String(bad.error), /invalid JSON/);
});
