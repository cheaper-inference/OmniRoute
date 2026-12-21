import test from "node:test";
import assert from "node:assert/strict";

const { APIKEY_PROVIDERS, AGGREGATOR_PROVIDER_IDS } =
  await import("../../src/shared/constants/providers.ts");
const { PROVIDER_ENDPOINTS } = await import("../../src/shared/constants/config.ts");
const { REGISTRY: providerRegistry } = await import("../../open-sse/config/providerRegistry.ts");
const { isValidModel } = await import("../../src/shared/constants/models.ts");
const { DefaultExecutor, getExecutor } = await import("../../open-sse/executors/index.ts");
const { getModelInfoCore } = await import("../../open-sse/services/model.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => resetDbInstance());

const SIDEHOP_CHAT_URL = "https://api.sidehop.com/v1/chat/completions";
const SIDEHOP_MODELS_URL = "https://api.sidehop.com/v1/models";
const SEED_IDS = [
  "deepseek-v4.1-flash-1214",
  "kimi-k3.1-pro",
  "deepseek-v4.1-flash",
  "deepseek-v4-pro",
  "deepseek-v3.2",
  "deepseek-v4.1-flash-1017",
  "kimi-k3",
  "glm-5.4",
  "glm-5.3",
  "glm-5.3-flash",
  "minimax-m3.1-flash",
  "muse-ember-1.1",
  "mistral-5-flash",
  "muse-glimmer-1.5",
  "gpt-oss-120b",
  "gpt-oss-20b",
  "qwen3.5-9b",
  "qwen3-235b-a22b-2507",
  "qwen4-35b-a3b",
  "gemma-4-31b",
  "gemma-4-26b-a4b",
  "deepseek-v4.1-flash-uncensored",
  "glm-5.3-flash-uncensored",
  "abliterated-large-flash-v2",
  "abliterated-large-v2",
  "abliterated-large-flash",
  "deepseek-v4.1-flash-1017-uncensored",
  "qwen3.6-plus-uncensored",
  "gemma-4-26b-a4b-uncensored",
  "glm-4.7-flash-heretic",
  "venice-uncensored-1.2",
  "venice-uncensored-role-play",
  "kimi-k3.1-pro-abliterated",
];

test("sidehop is registered as an API-key gateway provider in the UI catalog", () => {
  const entry = APIKEY_PROVIDERS.sidehop;
  assert.ok(entry, "APIKEY_PROVIDERS.sidehop must be defined");
  assert.equal(entry.id, "sidehop");
  assert.equal(entry.alias, "sidehop");
  assert.equal(entry.name, "Sidehop");
  assert.equal(entry.website, "https://sidehop.com");
  assert.equal(entry.apiKeyUrl, "https://sidehop.com/dashboard/keys/");
  assert.equal(entry.passthroughModels, true);
  assert.notEqual(
    (entry as Record<string, unknown>).hasFree,
    true,
    "no free-tier claim for a pay-as-you-go provider"
  );
  assert.equal(
    entry.apiHint,
    "Create an API key at https://sidehop.com/dashboard/keys/, then paste it here as a Bearer token. " +
      "OpenAI-compatible base URL: https://api.sidehop.com/v1."
  );
});

test("sidehop registry entry uses OpenAI format with bearer API-key auth", () => {
  const entry = providerRegistry.sidehop;
  assert.ok(entry, "providerRegistry.sidehop must be defined");
  assert.equal(entry.id, "sidehop");
  assert.equal(entry.alias, "sidehop");
  assert.equal(entry.format, "openai");
  assert.equal(entry.executor, "default");
  assert.equal(entry.authType, "apikey");
  assert.equal(entry.authHeader, "bearer");
  assert.equal(entry.baseUrl, SIDEHOP_CHAT_URL);
  assert.equal(entry.modelsUrl, SIDEHOP_MODELS_URL);
  assert.equal(entry.passthroughModels, true);
});

test("sidehop seeds its chat catalog and accepts other ids via passthrough", () => {
  const ids = providerRegistry.sidehop.models.map((m: { id: string }) => m.id);
  assert.deepEqual(ids, SEED_IDS);
  assert.equal(new Set(ids).size, ids.length, "seed ids must be unique");
  assert.equal(ids.includes("jev-1.14"), false, "jev-1.14 is served on /v1/decisions, not chat");
  assert.equal(isValidModel("sidehop", "glm-5.3"), true);
  assert.equal(isValidModel("sidehop", "some-new-model"), true);
});

test("sidehop default executor targets the Sidehop chat completions endpoint", async () => {
  assert.ok((await getExecutor("sidehop")) instanceof DefaultExecutor);
  assert.equal(new DefaultExecutor("sidehop").buildUrl("glm-5.3", false), SIDEHOP_CHAT_URL);
  assert.equal(new DefaultExecutor("sidehop").buildUrl("glm-5.3", true), SIDEHOP_CHAT_URL);
});

test("sidehop is on the aggregator list and display endpoint", () => {
  assert.equal(AGGREGATOR_PROVIDER_IDS.has("sidehop"), true);
  assert.equal(PROVIDER_ENDPOINTS.sidehop, SIDEHOP_CHAT_URL);
});

test("sidehop is reached only by explicit prefix", () => {
  const entry = providerRegistry.sidehop;
  assert.equal(entry.manualRoutingOnly, true);
  for (const model of entry.models) {
    assert.equal(model.requiresProviderPrefix, true, model.id);
  }
});

test("a bare seed id does not route to sidehop, a prefixed one does", async () => {
  for (const id of SEED_IDS) {
    const bare = await getModelInfoCore(id, null);
    assert.notEqual(bare.provider, "sidehop", id);
    const prefixed = await getModelInfoCore(`sidehop/${id}`, null);
    assert.equal(prefixed.provider, "sidehop", id);
    assert.equal(prefixed.model, id);
  }
});
