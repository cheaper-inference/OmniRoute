import test from "node:test";
import assert from "node:assert/strict";

const { APIKEY_PROVIDERS, AGGREGATOR_PROVIDER_IDS } =
  await import("../../src/shared/constants/providers.ts");
const { PROVIDER_ENDPOINTS } = await import("../../src/shared/constants/config.ts");
const { REGISTRY: providerRegistry } = await import("../../open-sse/config/providerRegistry.ts");
const { normalizeUpstreamRequestParams } =
  await import("../../open-sse/handlers/chatCore/upstreamRequestParams.ts");
const { isValidModel } = await import("../../src/shared/constants/models.ts");
const { calculateCostDetailed } = await import("../../src/lib/usage/costCalculator.ts");
const { DefaultExecutor, getExecutor } = await import("../../open-sse/executors/index.ts");
const { getModelInfoCore } = await import("../../open-sse/services/model.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => resetDbInstance());

const CHAT_URL = "https://api.oaklm.com/v1/chat/completions";

// id -> [context window, longest reply, input, cached input, output], prices in USD per 1M tokens.
// Source: https://oaklm.com/prices.json, checked 2026-12-28.
const SEED: Record<string, [number, number, number, number, number]> = {
  "deepseek-flash-4.1-cyber": [1000000, 16384, 0.12, 0.0029, 0.3],
  "kimi-k3.1-pro-cyber": [1000000, 8192, 1.8, 0.18, 8.55],
  "glm-5.4": [1000000, 8192, 0.57, 0.105, 1.89],
  "kimi-k3.2-flash": [1000000, 8192, 0.2, 0.004, 0.78],
  "deepseek-v4.1-flash-1214": [1000000, 16384, 0.018, 0.0015, 0.09],
  "deepseek-v4-pro-0813": [1000000, 8192, 0.17, 0.0069, 0.62],
  "glm-5.3": [1000000, 8192, 0.075, 0.0215, 0.7],
  "glm-5.3-flash": [1000000, 16384, 0.02, 0.0041, 0.1],
  "qwen3.8-max": [1000000, 8192, 0.13, 0.029, 0.45],
  "qwen3.8-flash": [1000000, 8192, 0.035, 0.0067, 0.11],
  "mimo-v2.6-pro": [1000000, 8192, 0.25, 0.0021, 0.52],
  "mimo-v2.6-flash": [700000, 16384, 0.1, 0.002, 0.2],
  "nemotron-3-super-120b": [262144, 16384, 0.013, 0.013, 0.2],
  "oak-flash": [240000, 8192, 0.018, 0.0026, 0.09],
  "gpt-6.2-sol": [922000, 6144, 0.21, 0.012, 0.8],
  "gpt-6.1-terra": [922000, 6144, 0.1, 0.006, 0.41],
};
// These take no reasoning effort.
const NO_EFFORT = ["nemotron-3-super-120b", "gpt-6.2-sol", "gpt-6.1-terra"];

test("oaklm is registered as an API-key gateway provider in the UI catalog", () => {
  const entry = APIKEY_PROVIDERS.oaklm;
  assert.ok(entry, "APIKEY_PROVIDERS.oaklm must be defined");
  assert.equal(entry.id, "oaklm");
  assert.equal(entry.alias, "oaklm");
  assert.equal(entry.name, "OakLM");
  assert.equal(entry.website, "https://oaklm.com");
  assert.equal(entry.passthroughModels, true);
  assert.notEqual(
    (entry as Record<string, unknown>).hasFree,
    true,
    "no free-tier claim for a pay-as-you-go gateway"
  );
  assert.match(entry.apiHint ?? "", /https:\/\/api\.oaklm\.com\/v1\b/);
  assert.equal(AGGREGATOR_PROVIDER_IDS.has("oaklm"), true);
  assert.equal(PROVIDER_ENDPOINTS.oaklm, CHAT_URL);
});

test("oaklm registry entry uses OpenAI format with bearer API-key auth", () => {
  const entry = providerRegistry.oaklm;
  assert.ok(entry, "providerRegistry.oaklm must be defined");
  assert.equal(entry.format, "openai");
  assert.equal(entry.executor, "default");
  assert.equal(entry.authType, "apikey");
  assert.equal(entry.authHeader, "bearer");
  assert.equal(entry.baseUrl, CHAT_URL);
  assert.equal(entry.modelsUrl, "https://api.oaklm.com/v1/models");
  assert.equal(entry.passthroughModels, true);
});

test("oaklm seeds text-only chat models with their own windows and accepts other ids", () => {
  const { models } = providerRegistry.oaklm;
  assert.deepEqual(
    models.map((m: { id: string }) => m.id),
    Object.keys(SEED)
  );
  for (const model of models) {
    assert.equal(model.contextLength, SEED[model.id][0], model.id);
    assert.equal(model.maxOutputTokens, SEED[model.id][1], model.id);
    assert.equal(model.toolCalling, true, model.id);
    assert.equal(model.supportsVision, false, model.id);
    assert.equal(model.supportsReasoning, !NO_EFFORT.includes(model.id), model.id);
  }
  assert.equal(isValidModel("oaklm", "deepseek-flash-4.1-cyber"), true);
  assert.equal(isValidModel("oaklm", "a-model-added-later"), true);
});

test("a higher client output limit is lowered to what oaklm accepts", () => {
  const limitFor = (field: string, value: number) => {
    const body: Record<string, unknown> = { model: "deepseek-flash-4.1-cyber", [field]: value };
    normalizeUpstreamRequestParams({
      translatedBody: body,
      provider: "oaklm",
      model: "deepseek-flash-4.1-cyber",
      targetFormat: "openai",
      modelSupportsMaxTokens: true,
      providerSpecificData: null,
    });
    return body.max_tokens ?? body.max_completion_tokens;
  };
  for (const field of ["max_tokens", "max_completion_tokens"]) {
    assert.equal(limitFor(field, 32000), 16384, field);
    assert.equal(limitFor(field, 500), 500, field);
  }
});

test("oaklm default executor targets the chat completions endpoint", async () => {
  assert.ok((await getExecutor("oaklm")) instanceof DefaultExecutor);
  for (const stream of [false, true]) {
    assert.equal(
      new DefaultExecutor("oaklm").buildUrl("deepseek-flash-4.1-cyber", stream),
      CHAT_URL
    );
  }
});

test("oaklm is reached only by explicit prefix", async () => {
  assert.equal(providerRegistry.oaklm.manualRoutingOnly, true);
  for (const id of Object.keys(SEED)) {
    const bare = await getModelInfoCore(id, null);
    assert.notEqual(bare.provider, "oaklm", id);
    const prefixed = await getModelInfoCore(`oaklm/${id}`, null);
    assert.equal(prefixed.provider, "oaklm", id);
    assert.equal(prefixed.model, id);
  }
});

test("oaklm models are priced at their published rates, cached input included", async () => {
  for (const [id, [, , input, cached, output]] of Object.entries(SEED)) {
    const result = await calculateCostDetailed("oaklm", id, {
      input: 100000,
      cacheRead: 50000,
      output: 10000,
    });
    assert.equal(result.priced, true, id);
    const expected = 0.05 * input + 0.05 * cached + 0.01 * output;
    assert.ok(Math.abs(result.costUsd - expected) < 1e-10, `${id}: ${result.costUsd}`);
  }
});
