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
const { createProviderConnection, deleteProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const {
  deleteSyncedAvailableModelsForConnection,
  deleteSyncedAvailableModelsForProvider,
  getSyncedAvailableModels,
  pruneStaleSyncedAvailableModelsForProvider,
  removeSyncedAvailableModel,
  replaceSyncedAvailableModelsForConnection,
} = await import("../../src/lib/db/models.ts");
const { invalidateUserPricingMemo } = await import("../../src/lib/catalogUserPricing.ts");
const { classifyTier, classifyTierAsync, clearTierCache } =
  await import("../../open-sse/services/tierResolver.ts");
const { getPricingForModel, getPricingWithSources, resetPricing, updatePricing } =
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
  clearTierCache();
  invalidateUserPricingMemo();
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

/** Sync `models` for the account called `name`, and return the id of its connection. */
async function sync(provider: string, models: unknown[], name = "c1") {
  const connection = await createProviderConnection({
    provider,
    authType: "apikey",
    name,
    apiKey: `test-key-${name}`,
  });
  const id = String(connection.id);
  await replaceSyncedAvailableModelsForConnection(
    provider,
    id,
    normalizeDiscoveredModels(models, provider)
  );
  return id;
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
  await sync("freetheai", [KIMI], "c1");
  assert.equal((await getPricingForModel("freetheai", "kimi-k3"))?.input, 0.6204);
  await sync(
    "freetheai",
    [{ ...KIMI, pricing: { prompt: "0.000002", completion: "0.000004" } }],
    "c1"
  );
  assert.deepEqual(await getPricingForModel("freetheai", "kimi-k3"), { input: 2, output: 4 });
  await sync("freetheai", [{ id: "kimi-k3" }], "c1");
  assert.equal(await getPricingForModel("freetheai", "kimi-k3"), null, "no longer published");
});

test("the operator's own price wins, and the provider's wins over LiteLLM", async () => {
  saveSyncedPricing({
    fta: { "kimi-k3": { input: 9, output: 9 }, other: { input: 5, output: 6 } },
  });
  await sync("freetheai", [KIMI, { ...KIMI, id: "mine" }], "c1");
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
    await sync("freetheai", [order[0]], "c1");
    await sync("freetheai", [order[1]], "c2");
    assert.equal((await getPricingForModel("freetheai", "kimi-k3"))?.input, 0.6204);
  }
  await sync("freetheai", [free], "c1");
  await sync("freetheai", [free], "c2");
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
  await sync("freetheai", [KIMI], "c1");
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
  await sync("chutes", [perMillion], "c1");
  assert.equal((await getPricingWithSources()).sourceMap.chutes?.["some-model"], undefined);
});

/** A price that `PATCH /api/pricing` saved under the provider id before prices had an alias. */
function savePricingRow(namespace: string, provider: string, models: object) {
  core
    .getDbInstance()
    .prepare("INSERT INTO key_value (namespace, key, value) VALUES (?, ?, ?)")
    .run(namespace, provider, JSON.stringify(models));
}

test("the operator's own price wins when it was saved under the provider id", async () => {
  savePricingRow("pricing", "freetheai", { "kimi-k3": { input: 1, output: 1 } });
  savePricingRow("pricing_synced", "freetheai", { listed: { input: 7, output: 7 } });
  savePricingRow("models_dev_pricing", "freetheai", { indexed: { input: 8, output: 8 } });
  await sync("freetheai", [KIMI, { ...KIMI, id: "other" }]);
  for (const name of ["freetheai", "fta"]) {
    assert.equal((await getPricingForModel(name, "kimi-k3"))?.input, 1, name);
    assert.equal((await getPricingForModel(name, "other"))?.input, 0.6204, name);
    assert.equal((await getPricingForModel(name, "listed"))?.input, 7, name);
    assert.equal((await getPricingForModel(name, "indexed"))?.input, 8, name);
    assert.equal(classifyTier(name, "kimi-k3").costPer1MInput, 1, `cost tier, ${name}`);
    const entry = enrichCatalogModelEntry({
      id: `${name}/kimi-k3`,
      owned_by: name,
      root: "kimi-k3",
    });
    assert.equal((entry.pricing as { input?: number }).input, 1, `/v1/models, ${name}`);
  }
  const { sourceMap } = await getPricingWithSources();
  assert.equal(sourceMap.fta["kimi-k3"], "user");

  await updatePricing({ fta: { "kimi-k3": { input: 3, output: 3 } } });
  await updatePricing({ freetheai: { "kimi-k3": { input: 2, output: 2 } } });
  assert.equal((await getPricingForModel("fta", "kimi-k3"))?.input, 2, "the last save wins");

  await resetPricing("fta", "kimi-k3"); // what the pricing page sends
  assert.equal((await getPricingForModel("freetheai", "kimi-k3"))?.input, 0.6204);
});

test("each rate is the highest one that any account publishes", async () => {
  const price = (prompt: string, completion: string, read: string, write: string) => ({
    ...KIMI,
    pricing: { prompt, completion, input_cache_read: read, input_cache_write: write },
  });
  await sync("freetheai", [price("0.000001", "0.00001", "0.0000005", "0.000003")], "a");
  await sync("freetheai", [price("0.000002", "0.000001", "0.0000001", "0.000004")], "b");
  assert.deepEqual(await getPricingForModel("freetheai", "kimi-k3"), {
    input: 2,
    output: 10,
    cached: 0.5,
    cache_creation: 4,
  });
});

test("a cache rate that only some accounts publish does not lower the price", async () => {
  await sync("freetheai", [KIMI], "a");
  await sync(
    "freetheai",
    [{ ...KIMI, pricing: { prompt: "0.0000006204", completion: "0.000003102" } }],
    "b"
  );
  // An account without a cache rate charges cached tokens at its input rate.
  assert.equal((await getPricingForModel("freetheai", "kimi-k3"))?.cached, 0.6204);
});

test("a model may be named like an object member", async () => {
  await sync("freetheai", [
    { ...KIMI, id: "constructor" },
    { ...KIMI, id: "__proto__" },
  ]);
  for (const id of ["constructor", "__proto__"]) {
    assert.equal(getSyncedCatalogModelPricing("freetheai", id)?.input, 0.6204, id);
  }
  assert.equal((await getPricingForModel("freetheai", "constructor"))?.input, 0.6204);
});

test("a price is dropped at once when its rows are deleted", async () => {
  const removals: Array<(connectionId: string) => Promise<unknown>> = [
    () => removeSyncedAvailableModel("freetheai", "kimi-k3"),
    (id) => deleteSyncedAvailableModelsForConnection("freetheai", id),
    () => deleteSyncedAvailableModelsForProvider("freetheai"),
    () => pruneStaleSyncedAvailableModelsForProvider("freetheai", ["another"]),
  ];
  for (const [index, remove] of removals.entries()) {
    const id = await sync("freetheai", [KIMI]);
    assert.equal((await getPricingForModel("freetheai", "kimi-k3"))?.input, 0.6204);
    await remove(id);
    assert.equal(await getPricingForModel("freetheai", "kimi-k3"), null, `removal ${index}`);
  }
});

test("a sync that ends after its connection was deleted sets no price", async () => {
  const id = await sync("freetheai", [KIMI]);
  await deleteProviderConnection(id);
  await replaceSyncedAvailableModelsForConnection(
    "freetheai",
    id,
    normalizeDiscoveredModels([KIMI], "freetheai")
  );
  assert.equal(await getPricingForModel("freetheai", "kimi-k3"), null);
});

test("a price change moves the model to its new cost tier", async () => {
  await sync("freetheai", [{ ...KIMI, pricing: { prompt: "0", completion: "0" } }]);
  assert.equal((await classifyTierAsync("freetheai", "kimi-k3")).tier, "free");
  await sync("freetheai", [{ ...KIMI, pricing: { prompt: "0.00002", completion: "0.00004" } }]);
  assert.equal(classifyTier("freetheai", "kimi-k3").tier, "premium");
  assert.equal(classifyTier("fta", "kimi-k3").costPer1MInput, 20);
});
