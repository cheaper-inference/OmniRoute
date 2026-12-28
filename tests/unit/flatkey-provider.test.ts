import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import "../_setup/isolateDataDir.ts";
import { getProviderModels } from "../../open-sse/config/providerModels.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { flatkeyProvider } from "../../open-sse/config/providers/registry/flatkey/index.ts";
import { sanitizeReasoningEffortForProvider } from "../../open-sse/executors/base/reasoningEffort.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { deriveConfigFromRegistryModelsUrl } from "../../src/app/api/providers/[id]/models/discoveryConfig.ts";
import { createDiscoveryReconciliation } from "../../src/lib/providerModels/discoveryReconciliation.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { PROVIDER_ENDPOINTS } from "../../src/shared/constants/config.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { getPricingForModel } from "../../src/shared/constants/pricing.ts";
import { AGGREGATOR_PROVIDER_IDS, APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";
import { parseProviderProvenance } from "../../scripts/quality/providerProvenance.ts";

const API_ROOT = "https://router.flatkey.ai/v1";
const TEST_CREDENTIAL = ["sk", "unit-test-placeholder"].join("-");

// https://flatkey.ai/api/models/price-index and the model table in
// https://github.com/flatkey-ai/hermes-flatkey (checked 2026-12-28).
const MODELS = [
  {
    id: "deepseek-v4-1-flash-1214",
    context: 1_000_000,
    efforts: ["none", "low", "medium", "high", "max"],
    alwaysReasons: false,
    price: { input: 0.12, output: 0.48, cached: 0.0024 },
  },
  {
    id: "glm-5.4",
    context: 1_000_000,
    efforts: ["low", "high", "max"],
    alwaysReasons: true,
    price: { input: 1.12, output: 3.52, cached: 0.208 },
  },
  {
    id: "kimi-k3.1-pro",
    context: 1_048_576,
    efforts: ["low", "high", "max"],
    alwaysReasons: true,
    price: { input: 2, output: 10, cached: 0.2 },
  },
  {
    id: "qwen4-max",
    context: 991_808,
    efforts: ["low", "high", "xhigh"],
    alwaysReasons: false,
    price: { input: 1.2, output: 3.6, cached: 0.06 },
  },
  {
    id: "MiniMax-M4",
    context: 1_000_000,
    efforts: ["low", "medium", "high", "xhigh", "max"],
    alwaysReasons: true,
    price: { input: 0.64, output: 2.48, cached: 0.04 },
  },
] as const;

test("flatkey is registered as an OpenAI-compatible API-key gateway", () => {
  assert.equal(REGISTRY.flatkey, flatkeyProvider);
  assert.equal(flatkeyProvider.format, "openai");
  assert.equal(flatkeyProvider.executor, "default");
  assert.equal(flatkeyProvider.authType, "apikey");
  assert.equal(flatkeyProvider.authHeader, "bearer");
  assert.equal(flatkeyProvider.baseUrl, `${API_ROOT}/chat/completions`);
  assert.equal(flatkeyProvider.modelsUrl, `${API_ROOT}/models`);
  assert.equal(flatkeyProvider.passthroughModels, true);

  const entry = APIKEY_PROVIDERS.flatkey;
  assert.equal(entry.id, "flatkey");
  assert.equal(entry.alias, "flatkey");
  assert.equal(entry.name, "Flatkey");
  assert.equal(entry.website, "https://flatkey.ai");
  assert.deepEqual(entry.serviceKinds, ["llm"]);
  assert.equal(Object.hasOwn(entry, "hasFree"), false);
  assert.equal(AGGREGATOR_PROVIDER_IDS.has("flatkey"), true);
  assert.equal(PROVIDER_ENDPOINTS.flatkey, `${API_ROOT}/chat/completions`);
});

test("flatkey seeds five models that need the provider prefix", () => {
  assert.deepEqual(
    getProviderModels("flatkey").map((model) => model.id),
    MODELS.map((model) => model.id)
  );
  for (const expected of MODELS) {
    const model = flatkeyProvider.models.find((entry) => entry.id === expected.id);
    assert.ok(model, expected.id);
    assert.equal(model.requiresProviderPrefix, true, `${expected.id} requiresProviderPrefix`);
    assert.equal(model.contextLength, expected.context, `${expected.id} contextLength`);
    assert.equal(model.toolCalling, true, `${expected.id} toolCalling`);
    assert.equal(model.supportsReasoning, true, `${expected.id} supportsReasoning`);
    assert.equal(model.supportsVision, true, `${expected.id} supportsVision`);
    assert.deepEqual(model.supportedThinkingEfforts, expected.efforts, `${expected.id} efforts`);
    assert.equal(model.alwaysReasons === true, expected.alwaysReasons, `${expected.id} always`);
  }

  assert.equal(parseModel("flatkey/glm-5.4").provider, "flatkey");
  assert.equal(parseModel("flatkey/glm-5.4").model, "glm-5.4");
  assert.notEqual(parseModel("glm-5.4").provider, "flatkey");
  assert.equal(isValidModel("flatkey", "a-model-added-after-this-seed"), true);
});

test("flatkey maps reasoning_effort onto each model's levels", () => {
  const effortFor = (model: string, effort: string) =>
    (
      sanitizeReasoningEffortForProvider({ reasoning_effort: effort }, "flatkey", model) as {
        reasoning_effort?: string;
      }
    ).reasoning_effort;

  assert.equal(effortFor("deepseek-v4-1-flash-1214", "none"), "none");
  assert.equal(effortFor("deepseek-v4-1-flash-1214", "medium"), "medium");
  // GLM 5.4 always thinks and has no `medium`.
  assert.equal(effortFor("glm-5.4", "none"), "low");
  assert.equal(effortFor("glm-5.4", "medium"), "high");
});

test("flatkey prices every seeded model, cached input included", () => {
  for (const expected of MODELS) {
    assert.deepEqual(getPricingForModel("flatkey", expected.id), expected.price, expected.id);
  }
});

test("flatkey discovery keeps the models that take chat completions", () => {
  const discovery = deriveConfigFromRegistryModelsUrl("flatkey");
  assert.equal(discovery?.url, `${API_ROOT}/models`);
  assert.equal(discovery?.authHeader, "Authorization");
  assert.equal(discovery?.authPrefix, "Bearer ");
  const reconciliation = createDiscoveryReconciliation(true);
  const models = discovery?.parseResponse(
    {
      object: "list",
      data: [
        {
          id: "glm-5.4",
          type: "text",
          supported_endpoint_types: ["openai"],
          context_length: 1_000_000,
        },
        { id: "no-context", type: "text", supported_endpoint_types: ["anthropic", "openai"] },
        { id: "own-format-only", type: "text", supported_endpoint_types: ["gemini"] },
        { id: "a-picture", type: "image", supported_endpoint_types: ["image-generation"] },
        { id: "a-video", type: "video", supported_endpoint_types: ["openai-video"] },
        { type: "text", supported_endpoint_types: ["openai"] },
      ],
    },
    reconciliation
  );
  assert.deepEqual(models, [
    { id: "glm-5.4", name: "glm-5.4", contextLength: 1_000_000 },
    { id: "no-context", name: "no-context" },
  ]);
  assert.deepEqual(reconciliation.result(models.length), {
    providerModelCount: 6,
    discoveredModelCount: 2,
    excludedByPolicy: { "unsupported-api-surface": 3 },
    unusableModelCount: 1,
    excludedModelIds: ["own-format-only", "a-picture", "a-video"],
  });
});

test("flatkey key validation accepts a good key and rejects a 401", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (_url: unknown, init?: RequestInit) =>
    new Headers(init?.headers).get("authorization") === `Bearer ${TEST_CREDENTIAL}`
      ? Response.json({ object: "list", data: [] })
      : Response.json({ error: { message: "Invalid token" } }, { status: 401 })
  );
  const good = await validateProviderApiKey({ provider: "flatkey", apiKey: TEST_CREDENTIAL });
  assert.equal(good.valid, true);
  assert.equal(String(fetchMock.mock.calls[0].arguments[0]), `${API_ROOT}/models`);
  const bad = await validateProviderApiKey({ provider: "flatkey", apiKey: "bad-key" });
  assert.equal(bad.valid, false);
});

test("flatkey chat requests go to /v1/chat/completions with a Bearer key", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ choices: [] })
  );
  const executor = await getExecutor("flatkey");
  assert.ok(executor instanceof DefaultExecutor);
  await executor.execute({
    model: "glm-5.4",
    body: { model: "glm-5.4", messages: [{ role: "user", content: "Hello" }] },
    stream: false,
    credentials: { apiKey: TEST_CREDENTIAL },
  });
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), `${API_ROOT}/chat/completions`);
  assert.equal(init?.method, "POST");
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${TEST_CREDENTIAL}`);
  assert.equal(JSON.parse(String(init?.body)).model, "glm-5.4");
});

test("flatkey provenance names a source for every declared fact", () => {
  const provenance = parseProviderProvenance(
    JSON.parse(
      readFileSync(
        new URL("../../config/quality/provider-provenance.json", import.meta.url),
        "utf8"
      )
    )
  );
  const record = provenance.added.find((addition) => addition.providerId === "flatkey");
  assert.equal(record?.discoveredVia, "contributor-pr");
  assert.equal(record?.sourceUrl, "https://docs.flatkey.ai/api-reference/overview");

  const evidence = provenance.factsByProvider.flatkey?.evidence ?? [];
  for (const field of ["baseUrl", "modelsUrl", "authType"]) {
    assert.ok(
      evidence.some((entry) => entry.fact.scope === "provider" && entry.fact.field === field),
      field
    );
  }
  for (const { id } of flatkeyProvider.models) {
    for (const field of ["id", "contextWindow", "capabilities"]) {
      assert.ok(
        evidence.some(
          (entry) =>
            entry.fact.scope === "model" && entry.fact.modelId === id && entry.fact.field === field
        ),
        `${id}/${field}`
      );
    }
  }
});
