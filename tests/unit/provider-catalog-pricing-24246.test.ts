/**
 * #24246: FreeTheAi publishes a price for every model in `/v1/models`. A sync stores it and the
 * price lookup uses it, below the operator's own prices and above every other source.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-catalog-pricing-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-catalog-pricing";

const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { getSyncedAvailableModels, replaceSyncedAvailableModelsForConnection } =
  await import("../../src/lib/db/models.ts");
const { getPricingForModel, getPricingWithSources, updatePricing } =
  await import("../../src/lib/db/settings/pricing.ts");
const { normalizeDiscoveredModels } =
  await import("../../src/lib/providerModels/modelDiscovery.ts");
const { importManagedModels } = await import("../../src/lib/providerModels/managedModelImport.ts");
const { calculateCost } = await import("../../src/lib/usage/costCalculator.ts");
const { getSyncedCatalogModelPricing } =
  await import("../../src/lib/db/models/syncedCatalogPricing.ts");
const { readUsdPerTokenPricing } = await import("../../src/shared/utils/catalogModelPricing.ts");
const { enrichCatalogModelEntry } = await import("../../src/lib/modelMetadataRegistry.ts");
const providerModelsRoute = await import("../../src/app/api/providers/[id]/models/route.ts");
const { saveSyncedPricing } = await import("../../src/lib/pricingSync.ts");

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

/** The shape FreeTheAi documents at https://docs.freetheai.org/api/models. */
const KIMI = {
  id: "kimi-k3",
  context_length: 1048576,
  pricing: {
    prompt: "0.0000006204",
    completion: "0.000003102",
    input_cache_read: "0.00000012408",
  },
};

async function sync(provider: string, connectionId: string, models: unknown[]) {
  await replaceSyncedAvailableModelsForConnection(
    provider,
    connectionId,
    normalizeDiscoveredModels(models, provider)
  );
}

test("USD per token becomes USD per million, without binary rounding noise", () => {
  assert.deepEqual(readUsdPerTokenPricing(KIMI.pricing), {
    input: 0.6204,
    output: 3.102,
    cached: 0.12408,
  });
  assert.deepEqual(readUsdPerTokenPricing({ prompt: 0.000001, completion: "0.000002" }), {
    input: 1,
    output: 2,
  });
  assert.deepEqual(
    readUsdPerTokenPricing({ prompt: "0", completion: "0", input_cache_write: "0.000001" }),
    {
      input: 0,
      output: 0,
      cache_creation: 1,
    }
  );
});

test("a price that is missing, unknown or billed per request is not a price of zero", () => {
  for (const pricing of [
    undefined,
    null,
    [],
    "0.1",
    {},
    { prompt: "0.000001" },
    { prompt: "", completion: "0.000001" },
    { prompt: "-1", completion: "-1" }, // OpenRouter's marker for a variable price
    { prompt: "free", completion: "0.000001" },
    { prompt: "0", completion: "0", request: "0.02" },
  ]) {
    assert.equal(readUsdPerTokenPricing(pricing), undefined, JSON.stringify(pricing));
  }
});

test("an import stores the price, and usage is charged with it", async () => {
  const connection = await createProviderConnection({
    provider: "freetheai",
    authType: "apikey",
    name: "FreeTheAi",
    apiKey: "test-key",
  });
  assert.equal(await getPricingForModel("freetheai", "kimi-k3"), null, "unpriced before the sync");

  await importManagedModels({
    providerId: "freetheai",
    connectionId: String(connection.id),
    fetchedModels: [
      KIMI,
      { id: "per-call", pricing: { prompt: "0", completion: "0", request: "0.02" } },
    ],
    mode: "sync",
  });

  const expected = { input: 0.6204, output: 3.102, cached: 0.12408 };
  assert.deepEqual(await getPricingForModel("freetheai", "kimi-k3"), expected);
  assert.deepEqual(await getPricingForModel("fta", "KIMI-K3"), expected, "by alias, any case");
  assert.equal(await getPricingForModel("freetheai", "per-call"), null);
  const cost = await calculateCost("freetheai", "kimi-k3", { input: 1_000_000, output: 1_000_000 });
  assert.ok(Math.abs(cost - 3.7224) < 1e-9, `cost ${cost}`);
});

test("the prices survive the route that fetches the provider's model list", async (t) => {
  const connection = await createProviderConnection({
    provider: "freetheai",
    authType: "apikey",
    name: "FreeTheAi",
    apiKey: "test-key",
  });
  const id = String(connection.id);
  const requested: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: string | URL | Request) => {
    requested.push(input instanceof Request ? input.url : String(input));
    return Response.json({ object: "list", data: [KIMI] });
  });
  const response = await providerModelsRoute.GET(
    new Request(`http://localhost/api/providers/${id}/models?refresh=true`),
    { params: Promise.resolve({ id }) }
  );
  assert.equal(response.status, 200);
  assert.deepEqual(requested, ["https://api.freetheai.org/v1/models"]);
  const { models } = (await response.json()) as { models: unknown[] };
  await importManagedModels({
    providerId: "freetheai",
    connectionId: id,
    fetchedModels: models,
    mode: "sync",
  });
  assert.equal((await getPricingForModel("freetheai", "kimi-k3"))?.input, 0.6204);
});

test("a later sync replaces the price at once", async () => {
  await sync("freetheai", "c1", [KIMI]);
  assert.equal((await getPricingForModel("freetheai", "kimi-k3"))?.input, 0.6204);
  await sync("freetheai", "c1", [
    { ...KIMI, pricing: { prompt: "0.000002", completion: "0.000004" } },
  ]);
  assert.deepEqual(await getPricingForModel("freetheai", "kimi-k3"), { input: 2, output: 4 });
  await sync("freetheai", "c1", [{ id: "kimi-k3" }]);
  assert.equal(await getPricingForModel("freetheai", "kimi-k3"), null, "no longer published");
});

test("the operator's own price wins, and the provider's wins over LiteLLM", async () => {
  saveSyncedPricing({
    fta: { "kimi-k3": { input: 9, output: 9 }, other: { input: 5, output: 6 } },
  });
  await sync("freetheai", "c1", [KIMI, { ...KIMI, id: "mine" }]);
  await updatePricing({ fta: { mine: { input: 1, output: 1 } } });

  assert.equal((await getPricingForModel("freetheai", "kimi-k3"))?.input, 0.6204);
  assert.equal((await getPricingForModel("freetheai", "other"))?.input, 5);
  assert.equal((await getPricingForModel("freetheai", "mine"))?.input, 1);
  const { sourceMap } = await getPricingWithSources();
  assert.deepEqual(sourceMap.fta, { "kimi-k3": "catalog", other: "litellm", mine: "user" });
});

test("accounts that see different prices are charged at the higher one", async () => {
  const free = { ...KIMI, pricing: { prompt: "0", completion: "0" } };
  for (const order of [
    [KIMI, free],
    [free, KIMI],
  ]) {
    await sync("freetheai", "c1", [order[0]]);
    await sync("freetheai", "c2", [order[1]]);
    assert.equal((await getPricingForModel("freetheai", "kimi-k3"))?.input, 0.6204);
  }
  await sync("freetheai", "c1", [free]);
  await sync("freetheai", "c2", [free]);
  const price = await getPricingForModel("freetheai", "kimi-k3");
  assert.deepEqual(price, { input: 0, output: 0 }, "free for everybody is a known price of zero");
  assert.equal((await getSyncedAvailableModels("freetheai"))[0].isFree, true);
});

test("a stored row keeps its price when it is normalized again", () => {
  const [stored] = normalizeDiscoveredModels([KIMI], "freetheai");
  assert.deepEqual(normalizeDiscoveredModels([stored], "freetheai")[0].catalogPricing, {
    input: 0.6204,
    output: 3.102,
    cached: 0.12408,
  });
});

test("/v1/models metadata finds the price by provider id and by alias", async () => {
  await sync("freetheai", "c1", [KIMI]);
  assert.equal(getSyncedCatalogModelPricing("freetheai", "kimi-k3")?.output, 3.102);
  assert.equal(getSyncedCatalogModelPricing("fta", "kimi-k3")?.output, 3.102);
  assert.equal(getSyncedCatalogModelPricing("freetheai", "toString"), undefined);
  for (const owner of ["freetheai", "fta"]) {
    const entry = enrichCatalogModelEntry({
      id: `${owner}/kimi-k3`,
      owned_by: owner,
      root: "kimi-k3",
    });
    assert.deepEqual(entry.pricing, { input: 0.6204, output: 3.102, cached: 0.12408 }, owner);
  }
});

test("other providers' catalog prices are left alone, since their unit is not known", async () => {
  const perMillion = { id: "some-model", pricing: { prompt: 0.6, completion: 2.5 } };
  for (const provider of ["openrouter", "openai-compatible-chat-1", "constructor"]) {
    const [model] = normalizeDiscoveredModels([perMillion], provider);
    assert.equal("catalogPricing" in model, false, provider);
  }
  await sync("chutes", "c1", [perMillion]);
  assert.equal((await getPricingWithSources()).sourceMap.chutes?.["some-model"], undefined);
});
