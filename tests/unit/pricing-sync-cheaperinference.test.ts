import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-pricing-cinf-"));
process.env.DATA_DIR = dir;
const core = await import("../../src/lib/db/core.ts");
const pricing = await import("../../src/lib/pricingSync.ts");
const originalFetch = globalThis.fetch;

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir);
});

test.after(() => {
  fs.rmSync(dir, { recursive: true, force: true });
});

const row = {
  id: "maker/model",
  input_per_million: "0.123456",
  output_per_million: "2",
  cache_read_per_million: "0",
  cache_write_per_million: "0.25",
  reference_input_per_million: "8",
};

function serve(models: unknown[]) {
  globalThis.fetch = async (url, init) => {
    if (String(url).startsWith("https://raw.githubusercontent.com/")) {
      return Response.json({
        model: { litellm_provider: "openai", input_cost_per_token: 0.000001 },
      });
    }
    assert.equal(String(url), "https://api.cheaperinference.com/public/models");
    assert.equal(new Headers(init?.headers).has("authorization"), false);
    return Response.json({ models });
  };
}

test("Cheaper Inference sync reads quoted USD per million, cache, long context and media", async () => {
  serve([
    {
      ...row,
      above_threshold: {
        applies_when: "prompt_tokens_above_threshold",
        input_token_price_threshold: 128000,
        input_per_million: "3",
        output_per_million: "4",
        cache_read_input_per_million: "0.3",
        cache_write_input_per_million: "3.75",
      },
    },
    { ...row, id: "image", media_unit: "image", media_unit_price: "0.04" },
    { ...row, id: "video", media_unit: "second", media_unit_price: "0.07" },
    { ...row, id: "hidden", is_visible: false },
    { ...row, id: "invalid", input_per_million: null },
    { ...row, id: "negative", output_per_million: "-2" },
    { ...row, id: "__proto__" },
    { ...row, id: "empty", input_per_million: " " },
  ]);
  const result = await pricing.syncPricingFromSources({
    sources: ["cheaperinference"],
    dryRun: true,
  });
  assert.equal(result.success, true, result.error);
  assert.equal(result.modelCount, 3);
  assert.deepEqual(result.data?.cinf[row.id], {
    input: 0.123456,
    output: 2,
    reasoning: 2,
    cached: 0,
    cache_creation: 0.25,
    long_context: {
      threshold: 128000,
      input: 3,
      output: 4,
      reasoning: 4,
      cached: 0.3,
      cache_creation: 3.75,
    },
  });
  assert.equal(result.data?.cinf.image.output_cost_per_image, 0.04);
  assert.equal(result.data?.cinf.video.output_cost_per_second, 0.07);
  assert.deepEqual(pricing.getSyncedPricing(), {});
});

test("one-source refresh preserves the other source and guards each against truncation", async () => {
  const models = Array.from({ length: 5 }, (_, i) => ({ ...row, id: "model-" + i }));
  serve(models);
  const both = ["cheaperinference", "litellm"];
  const result = await pricing.syncPricingFromSources({ sources: both });
  assert.equal(result.success, true, result.error);
  assert.equal(pricing.getSyncedPricing().openai.model.input, 1);
  assert.equal((await pricing.syncPricingFromSources({ sources: ["litellm"] })).success, true);
  assert.equal(Object.keys(pricing.getSyncedPricing().cinf).length, 5);

  serve(models.map((item) => ({ ...item, output_per_million: "5" })));
  assert.equal(
    (await pricing.syncPricingFromSources({ sources: ["cheaperinference"] })).success,
    true
  );
  assert.equal(pricing.getSyncedPricing().openai.model.input, 1);
  assert.equal(pricing.getSyncedPricing().cinf["model-0"].output, 5);
  for (const bad of [[], [row]]) {
    serve(bad);
    assert.equal((await pricing.syncPricingFromSources({ sources: both })).success, false);
    assert.equal(Object.keys(pricing.getSyncedPricing().cinf).length, 5);
  }
});

test("conditional tiers and unsupported billing units do not turn into unconditional rates", async () => {
  serve([
    {
      ...row,
      id: "conditional",
      input_token_price_threshold: 15000,
      input_per_million_above_threshold: "6",
      output_per_million_above_threshold: "9",
      above_threshold: {
        applies_when: "prompt_tokens_above_threshold_and_supplier_charges_long_context_premium",
        input_token_price_threshold: 15000,
        input_per_million: "6",
        output_per_million: "9",
      },
    },
    {
      ...row,
      id: "legacy",
      input_token_price_threshold: 15000,
      input_per_million_above_threshold: "6",
      output_per_million_above_threshold: "9",
    },
    { ...row, id: "speech", media_unit: "character", media_input_unit_price: "0.00005" },
    { ...row, id: "search", media_unit: "search_unit", media_unit_price: "0.02" },
    {
      id: "unknown",
      input_per_million: "0",
      output_per_million: "0",
      media_unit: "clip",
      media_unit_price: "0.3",
    },
    { id: "free", is_free: true, input_per_million: "0", output_per_million: "0" },
  ]);
  const result = await pricing.syncPricingFromSources({
    sources: ["cheaperinference"],
    dryRun: true,
  });
  assert.equal(result.success, true, result.error);
  const data = result.data?.cinf;
  assert.ok(data);
  assert.equal(data.conditional.long_context, undefined);
  assert.deepEqual(data.legacy.long_context, {
    threshold: 15000,
    input: 6,
    output: 9,
    reasoning: 9,
  });
  assert.equal(data.speech.input_cost_per_character, 0.00005);
  assert.equal(data.search.search_unit_cost, 0.02);
  assert.equal(data.unknown, undefined);
  assert.deepEqual(data.free, { input: 0, output: 0, reasoning: 0 });
});

test("invalid or unavailable catalogs do not erase the last good prices", async () => {
  const sources = ["cheaperinference"];
  serve([row]);
  assert.equal((await pricing.syncPricingFromSources({ sources })).success, true);
  for (const response of [new Response(null, { status: 503 }), Response.json({ data: [] })]) {
    globalThis.fetch = async () => response;
    assert.equal((await pricing.syncPricingFromSources({ sources })).success, false);
    assert.equal(pricing.getSyncedPricing().cinf[row.id].input, 0.123456);
  }
});

test("billing resolves fresh and previously hardcoded quotes by provider ID or alias", async () => {
  const { getPricingForModel, updatePricing, resetPricing } =
    await import("../../src/lib/db/settings/pricing.ts");
  const known = "claude-opus-5.5";
  serve([row, { ...row, id: known }]);
  const result = await pricing.syncPricingFromSources({ sources: ["cheaperinference"] });
  assert.equal(result.success, true, result.error);
  for (const provider of ["cheaperinference", "cinf"]) {
    for (const model of [known, row.id]) {
      const price = await getPricingForModel(provider, model);
      assert.equal(price?.input, 0.123456);
      assert.equal(price?.output, 2);
      assert.equal(price?.reasoning, 2);
      assert.equal(pricing.getSyncedPricing()[provider][model].input, 0.123456);
    }
  }
  await updatePricing({ cheaperinference: { [known]: { input: 9 } } });
  assert.equal((await getPricingForModel("cinf", known))?.input, 9);
  assert.equal((await getPricingForModel("cheaperinference", known))?.output, 2);
  await resetPricing("cinf", known);
  assert.equal((await getPricingForModel("cheaperinference", known))?.input, 0.123456);
});
