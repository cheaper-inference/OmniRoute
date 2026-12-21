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
const { readFileSync } = await import("node:fs");

test.after(() => resetDbInstance());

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

test("modapi is reached only by explicit prefix", () => {
  const entry = providerRegistry.modapi;
  assert.equal(entry.manualRoutingOnly, true);
  for (const model of entry.models) {
    assert.equal(model.requiresProviderPrefix, true, model.id);
  }
});

test("a bare seed id does not route to modapi, a prefixed one does", async () => {
  for (const id of SEED_IDS) {
    const bare = await getModelInfoCore(id, null);
    assert.notEqual(bare.provider, "modapi", id);
    const prefixed = await getModelInfoCore(`modapi/${id}`, null);
    assert.equal(prefixed.provider, "modapi", id);
    assert.equal(prefixed.model, id);
  }
});

function relativeLuminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test("the modapi logo is readable on light and dark backgrounds", () => {
  // The logo renders inside an <img>, which does not inherit currentColor.
  const svg = readFileSync(new URL("../../public/providers/modapi.svg", import.meta.url), "utf8");
  assert.doesNotMatch(svg, /currentColor/);
  const fills = [...svg.matchAll(/fill="(#[0-9a-fA-F]{6})"/g)].map((m) => m[1]);
  assert.ok(fills.length > 0, "the logo sets an explicit fill");
  for (const fill of fills) {
    assert.ok(contrast(fill, "#FFFFFF") >= 3, `${fill} on a light background`);
    assert.ok(contrast(fill, "#0B0B0B") >= 3, `${fill} on a dark background`);
  }
});
