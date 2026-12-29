import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Review follow-ups for the FreeTheAi pricing source (#24286): bucket id, truncation
// guard scope, published precision, per-request models.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-pricing-sync-fta-review-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "test-api-key-secret-for-fta-review";

const core = await import("../../src/lib/db/core.ts");
const pricingSync = await import("../../src/lib/pricingSync.ts");
const settings = await import("../../src/lib/db/settings/pricing.ts");
const { invalidateUserPricingMemo } = await import("../../src/lib/catalogUserPricing.ts");
const { classifyTier, clearTierCache } = await import("../../open-sse/services/tierResolver.ts");

const originalFetch = globalThis.fetch;

function ftaBody(rows: Array<{ slug: string; in: number; out: number }>) {
  return {
    basis: "cheapest_live_offer",
    models: rows.map((r) => ({
      slug: r.slug,
      input_usd_per_mtok: r.in,
      output_usd_per_mtok: r.out,
    })),
  };
}

function litellmBody(count: number) {
  const body: Record<string, unknown> = {};
  for (let i = 0; i < count; i++) {
    body[`openai/lt-model-${i}`] = {
      input_cost_per_token: 0.000001,
      output_cost_per_token: 0.000002,
      litellm_provider: "openai",
      mode: "chat",
    };
  }
  return body;
}

function stubFetch(fta: unknown, litellm: unknown) {
  globalThis.fetch = (async (url: string | URL | Request) =>
    new Response(
      JSON.stringify(new URL(String(url)).hostname === "freetheai.org" ? fta : litellm),
      {
        status: 200,
      }
    )) as typeof fetch;
}

beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  clearTierCache();
  invalidateUserPricingMemo();
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("synced FreeTheAi rows live under the registry alias `fta`", () => {
  const out = pricingSync.transformFreeTheAiPrices(
    ftaBody([{ slug: "glm-5.3", in: 0.6, out: 2.2 }])
  );
  assert.deepEqual(Object.keys(out), ["fta"]);
  assert.deepEqual(out.fta["glm-5.3"], { input: 0.6, output: 2.2 });
});

test("classifyTier: a user price wins over the synced row under both ids", async () => {
  stubFetch(ftaBody([{ slug: "glm-5.3", in: 0.6, out: 2.2 }]), litellmBody(1));
  const sync = await pricingSync.syncPricingFromSources({ sources: ["freetheai"] });
  assert.equal(sync.success, true, sync.error);
  clearTierCache();
  assert.equal(classifyTier("freetheai", "glm-5.3").costPer1MInput, 0.6, "synced price used");

  for (const userKey of ["fta", "freetheai"]) {
    await settings.resetPricing();
    await settings.updatePricing({ [userKey]: { "glm-5.3": { input: 9, output: 9 } } });
    clearTierCache();
    invalidateUserPricingMemo();
    for (const id of ["freetheai", "fta"]) {
      assert.equal(
        classifyTier(id, "glm-5.3").costPer1MInput,
        9,
        `user price saved under ${userKey} must win for classifyTier(${id})`
      );
    }
  }
});

test("published precision is stored unrounded", () => {
  const out = pricingSync.transformFreeTheAiPrices(
    ftaBody([
      { slug: "claude-haiku-5-5", in: 0.00132, out: 0.0066 },
      { slug: "deepseek-v4-1-flash", in: 0.002508, out: 0.0099 },
    ])
  );
  assert.equal(out.fta["claude-haiku-5-5"].input, 0.00132);
  assert.equal(out.fta["deepseek-v4-1-flash"].input, 0.002508);
});

test("rows priced 0/0 (billed per request) stay unpriced; all-0/0 is rejected", () => {
  const out = pricingSync.transformFreeTheAiPrices(
    ftaBody([
      { slug: "per-request", in: 0, out: 0 },
      { slug: "half-free", in: 0, out: 1 },
      { slug: "glm-5.3", in: 0.6, out: 2.2 },
    ])
  );
  assert.deepEqual(Object.keys(out.fta).sort(), ["glm-5.3", "half-free"]);
  assert.throws(
    () => pricingSync.transformFreeTheAiPrices(ftaBody([{ slug: "per-request", in: 0, out: 0 }])),
    /FreeTheAi/
  );
});

test("guard: a small FreeTheAi-only run after a big LiteLLM sync is accepted", async () => {
  stubFetch(ftaBody([{ slug: "glm-5.3", in: 0.6, out: 2.2 }]), litellmBody(200));
  const first = await pricingSync.syncPricingFromSources({ sources: ["litellm"] });
  assert.equal(first.success, true, first.error);
  const second = await pricingSync.syncPricingFromSources({ sources: ["freetheai"] });
  assert.equal(second.success, true, second.error);
  const stored = pricingSync.getSyncedPricing();
  assert.equal(Object.keys(stored.openai).length, 200, "litellm rows carried over");
  assert.equal(stored.fta["glm-5.3"].input, 0.6);
});

test("guard: a LiteLLM-only run compares only the rows it replaces, keeping the fta bucket", async () => {
  // 3 fta rows + 4 litellm rows stored. A 2-row LiteLLM run replaces 4 rows (2*2 >= 4): ok.
  // Counting the carried fta rows too (7) would wrongly reject it.
  stubFetch(
    ftaBody([
      { slug: "a", in: 1, out: 1 },
      { slug: "b", in: 1, out: 1 },
      { slug: "c", in: 1, out: 1 },
    ]),
    litellmBody(4)
  );
  await pricingSync.syncPricingFromSources({ sources: ["litellm", "freetheai"] });
  stubFetch(ftaBody([{ slug: "a", in: 1, out: 1 }]), litellmBody(2));
  const run = await pricingSync.syncPricingFromSources({ sources: ["litellm"] });
  assert.equal(run.success, true, run.error);
  assert.equal(
    Object.keys(pricingSync.getSyncedPricing().fta).length,
    3,
    "fta bucket carried over"
  );
});

test("guard: a combined run compares against the whole stored map", async () => {
  stubFetch(ftaBody([{ slug: "a", in: 1, out: 1 }]), litellmBody(10));
  await pricingSync.syncPricingFromSources({ sources: ["litellm", "freetheai"] });
  stubFetch(ftaBody([{ slug: "a", in: 1, out: 1 }]), litellmBody(2));
  const run = await pricingSync.syncPricingFromSources({ sources: ["litellm", "freetheai"] });
  assert.equal(run.success, false);
  assert.match(String(run.error), /Fetched price map rejected/);
});

test("guard: a truncated FreeTheAi-only run still fails against the stored fta bucket", async () => {
  const many = Array.from({ length: 10 }, (_, i) => ({ slug: `m${i}`, in: 1, out: 1 }));
  stubFetch(ftaBody(many), litellmBody(1));
  await pricingSync.syncPricingFromSources({ sources: ["freetheai"] });
  stubFetch(ftaBody([{ slug: "m0", in: 1, out: 1 }]), litellmBody(1));
  const run = await pricingSync.syncPricingFromSources({ sources: ["freetheai"] });
  assert.equal(run.success, false);
  assert.match(String(run.error), /Fetched price map rejected/);
});
