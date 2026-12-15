import test from "node:test";
import assert from "node:assert/strict";

const { APIKEY_PROVIDERS, AGGREGATOR_PROVIDER_IDS } =
  await import("../../src/shared/constants/providers.ts");
const { PROVIDER_ENDPOINTS } = await import("../../src/shared/constants/config.ts");
const { REGISTRY: providerRegistry } = await import("../../open-sse/config/providerRegistry.ts");
const { isValidModel } = await import("../../src/shared/constants/models.ts");
const { DefaultExecutor, getExecutor } = await import("../../open-sse/executors/index.ts");

const MODAPI_CHAT_URL = "https://modapi.ai/v1/chat/completions";
const MODAPI_MODELS_URL = "https://modapi.ai/v1/models";
const SEED_IDS = [
  "gpt-6.3-astra",
  "gpt-6.2-sol",
  "gpt-6.2-astra",
  "claude-sonnet-5-5",
  "claude-opus-5-5",
  "claude-haiku-5-5",
  "gemini-4-hydrogen",
  "deepseek-v4.1-flash",
  "glm-5.3",
  "kimi-k3",
  "grok-4.7",
];

test("modapi is registered as an API-key gateway provider in the UI catalog", () => {
  const entry = APIKEY_PROVIDERS.modapi;
  assert.ok(entry, "APIKEY_PROVIDERS.modapi must be defined");
  assert.equal(entry.id, "modapi");
  assert.equal(entry.alias, "modapi");
  assert.equal(entry.name, "ModAPI");
  assert.equal(entry.website, "https://modapi.ai");
  assert.equal(entry.apiKeyUrl, "https://modapi.ai/keys");
  assert.equal(entry.passthroughModels, true);
  assert.notEqual(
    (entry as Record<string, unknown>).hasFree,
    true,
    "no free-tier claim for a pay-as-you-go gateway"
  );
  assert.match(entry.apiHint ?? "", /https:\/\/modapi\.ai\/v1\b/);
});

test("modapi registry entry uses OpenAI format with bearer API-key auth", () => {
  const entry = providerRegistry.modapi;
  assert.ok(entry, "providerRegistry.modapi must be defined");
  assert.equal(entry.id, "modapi");
  assert.equal(entry.alias, "modapi");
  assert.equal(entry.format, "openai");
  assert.equal(entry.executor, "default");
  assert.equal(entry.authType, "apikey");
  assert.equal(entry.authHeader, "bearer");
  assert.equal(entry.baseUrl, MODAPI_CHAT_URL);
  assert.equal(entry.modelsUrl, MODAPI_MODELS_URL);
  assert.equal(entry.passthroughModels, true);
});

test("modapi seeds a chat catalog and accepts other ids via passthrough", () => {
  const ids = providerRegistry.modapi.models.map((m: { id: string }) => m.id);
  assert.deepEqual(ids, SEED_IDS);
  assert.equal(new Set(ids).size, ids.length, "seed ids must be unique");
  assert.equal(isValidModel("modapi", "gpt-6.2-sol"), true);
  assert.equal(isValidModel("modapi", "some-account-scoped-model"), true);
});

test("modapi default executor targets the ModAPI chat completions endpoint", async () => {
  assert.ok((await getExecutor("modapi")) instanceof DefaultExecutor);
  assert.equal(new DefaultExecutor("modapi").buildUrl("gpt-6.2-sol", false), MODAPI_CHAT_URL);
  assert.equal(new DefaultExecutor("modapi").buildUrl("gpt-6.2-sol", true), MODAPI_CHAT_URL);
});

test("modapi is on the aggregator list and display endpoint", () => {
  assert.equal(AGGREGATOR_PROVIDER_IDS.has("modapi"), true);
  assert.equal(PROVIDER_ENDPOINTS.modapi, MODAPI_CHAT_URL);
});
