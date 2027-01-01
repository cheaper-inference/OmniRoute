import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import "../_setup/isolateDataDir.ts";
import { FREE_MODEL_BUDGETS } from "../../open-sse/config/freeModelCatalog.ts";
import { FREE_TIER_BUDGETS } from "../../open-sse/config/freeTierCatalog.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import {
  isNodeHelixChatModelId,
  NODEHELIX_API_BASE_URL,
  NODEHELIX_CHAT_URL,
  NODEHELIX_MODELS_URL,
  NODEHELIX_VALIDATION_MODEL,
  nodehelixProvider,
  resolveNodeHelixChatUrl as resolveRegistryNodeHelixChatUrl,
} from "../../open-sse/config/providers/registry/nodehelix/index.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { ALIAS_TO_PROVIDER_ID } from "../../open-sse/services/providerAlias.ts";
import { deriveConfigFromRegistryModelsUrl } from "../../src/app/api/providers/[id]/models/discoveryConfig.ts";
import { createDiscoveryReconciliation } from "../../src/lib/providerModels/discoveryReconciliation.ts";
import { providerEnvApiKeyName } from "../../src/lib/providers/envApiKey.ts";
import { resolveNodeHelixChatUrl } from "../../src/lib/providers/validation/nodehelix.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { computeCostFromPricing } from "../../src/lib/usage/costCalculator.ts";
import { PROVIDER_ENDPOINTS } from "../../src/shared/constants/config.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { getPricingForModel } from "../../src/shared/constants/pricing.ts";
import { AGGREGATOR_PROVIDER_IDS, APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";
import {
  assertProviderFactCoverage,
  parseProviderProvenance,
} from "../../scripts/quality/providerProvenance.ts";

const TEST_CREDENTIAL = ["nh", "sk", "unit-test-placeholder"].join("_");

// Active LLM catalog from https://nodehelix.io/pricing.json and GET /api/v1/models (checked 2026-12-19).
const MODELS = [
  {
    id: "deepseek-v4.1-flash-economy",
    contextLength: 1_024_000,
    maxOutputTokens: 32_768,
    supportsVision: true,
    toolCalling: true,
    supportsReasoning: false,
    price: { input: 0.168, output: 0.672, cached: 0.00336 },
  },
  {
    id: "deepseek-v4.1-flash",
    contextLength: 1_024_000,
    maxOutputTokens: 32_768,
    supportsVision: true,
    toolCalling: true,
    supportsReasoning: false,
    price: { input: 0.21, output: 0.84, cached: 0.0042 },
  },
  {
    id: "deepseek-v4-pro",
    contextLength: 1_024_000,
    maxOutputTokens: 32_768,
    supportsVision: false,
    toolCalling: true,
    supportsReasoning: true,
    price: { input: 0.792, output: 2.376, cached: 0.0264 },
  },
  {
    id: "deepseek-v4-flash",
    contextLength: 1_048_576,
    maxOutputTokens: 32_768,
    supportsVision: false,
    toolCalling: true,
    supportsReasoning: false,
    price: { input: 0.528, output: 1.584, cached: 0.0168 },
  },
  {
    id: "glm-5.4",
    contextLength: 1_024_000,
    maxOutputTokens: 32_768,
    supportsVision: true,
    toolCalling: true,
    supportsReasoning: true,
    price: { input: 1.26, output: 3.96, cached: 0.234 },
  },
  {
    id: "glm-5.3-flash",
    contextLength: 1_024_000,
    maxOutputTokens: 32_768,
    supportsVision: true,
    toolCalling: true,
    supportsReasoning: false,
    price: { input: 0.15, output: 0.5, cached: 0.03 },
  },
  {
    id: "glm-5.2",
    contextLength: 1_024_000,
    maxOutputTokens: 32_768,
    supportsVision: false,
    toolCalling: true,
    supportsReasoning: true,
    price: { input: 0.84, output: 2.64, cached: 0.156 },
  },
  {
    id: "seed-2.1-turbo",
    contextLength: 256_000,
    maxOutputTokens: 32_768,
    supportsVision: true,
    toolCalling: true,
    supportsReasoning: false,
    price: { input: 0.45, output: 2.25, cached: 0.09 },
  },
  {
    id: "seed-2.0-pro",
    contextLength: 256_000,
    maxOutputTokens: 32_768,
    supportsVision: true,
    toolCalling: true,
    supportsReasoning: false,
    price: { input: 0.45, output: 2.7, cached: 0.09 },
  },
  {
    id: "seed-2.0-lite",
    contextLength: 256_000,
    maxOutputTokens: 32_768,
    supportsVision: true,
    toolCalling: false,
    supportsReasoning: false,
    price: { input: 0.225, output: 1.8, cached: 0.045 },
  },
  {
    id: "seed-2.0-mini",
    contextLength: 256_000,
    maxOutputTokens: 32_768,
    supportsVision: true,
    toolCalling: false,
    supportsReasoning: false,
    price: { input: 0.09, output: 0.36, cached: 0.018 },
  },
  {
    id: "seed-2.0-code",
    contextLength: 262_144,
    maxOutputTokens: 32_768,
    supportsVision: true,
    toolCalling: true,
    supportsReasoning: false,
    price: { input: 0.6, output: 3.6, cached: 0.12 },
  },
] as const;

test("nodehelix is registered in UI catalog, aggregator list, endpoints, and headless env key map", () => {
  const entry = APIKEY_PROVIDERS.nodehelix;
  assert.ok(entry, "APIKEY_PROVIDERS.nodehelix must be defined");
  assert.equal(entry.id, "nodehelix");
  assert.equal(entry.alias, "nodehelix");
  assert.equal(entry.name, "NodeHelix");
  assert.equal(entry.color, "#0D9488");
  assert.equal(entry.website, "https://nodehelix.io");
  assert.equal(entry.apiKeyUrl, "https://nodehelix.io/dashboard/ai");
  assert.equal(entry.passthroughModels, true);
  assert.deepEqual(entry.serviceKinds, ["llm"]);
  assert.notEqual(
    (entry as Record<string, unknown>).hasFree,
    true,
    "prepaid IDR billing gateway must not advertise a free tier"
  );
  assert.match(entry.apiHint ?? "", /https:\/\/nodehelix\.io\/api\/v1\b/);
  assert.equal(AGGREGATOR_PROVIDER_IDS.has("nodehelix"), true);
  assert.equal(PROVIDER_ENDPOINTS.nodehelix, NODEHELIX_CHAT_URL);
  assert.equal(ALIAS_TO_PROVIDER_ID.nodehelix, "nodehelix");
  assert.equal(providerEnvApiKeyName("nodehelix"), "NODEHELIX_API_KEY");
  assert.equal(
    FREE_MODEL_BUDGETS.some((row) => row.provider === "nodehelix"),
    false
  );
  assert.equal(Object.hasOwn(FREE_TIER_BUDGETS, "nodehelix"), false);
});

test("nodehelix registry entry wires OpenAI format, Bearer auth, 12 LLM seed models, and prefix isolation", () => {
  const entry = REGISTRY.nodehelix;
  assert.strictEqual(entry, nodehelixProvider);
  assert.equal(entry.id, "nodehelix");
  assert.equal(entry.alias, "nodehelix");
  assert.equal(entry.format, "openai");
  assert.equal(entry.executor, "default");
  assert.equal(entry.authType, "apikey");
  assert.equal(entry.authHeader, "bearer");
  assert.equal(entry.baseUrl, NODEHELIX_CHAT_URL);
  assert.equal(entry.modelsUrl, NODEHELIX_MODELS_URL);
  assert.equal(entry.passthroughModels, true);

  const ids = entry.models.map((m) => m.id);
  assert.deepEqual(
    ids,
    MODELS.map((m) => m.id)
  );
  assert.equal(new Set(ids).size, ids.length, "seed model ids must be unique");

  for (const expected of MODELS) {
    const actual = entry.models.find((m) => m.id === expected.id);
    assert.ok(actual, `missing model ${expected.id}`);
    assert.equal(actual.requiresProviderPrefix, true, `${expected.id} must require prefix`);
    assert.equal(actual.contextLength, expected.contextLength, `${expected.id} contextLength`);
    assert.equal(
      actual.maxOutputTokens,
      expected.maxOutputTokens,
      `${expected.id} maxOutputTokens`
    );
    assert.equal(actual.supportsVision, expected.supportsVision, `${expected.id} supportsVision`);
    assert.equal(Boolean(actual.toolCalling), expected.toolCalling, `${expected.id} toolCalling`);
    assert.equal(
      Boolean(actual.supportsReasoning),
      expected.supportsReasoning,
      `${expected.id} supportsReasoning`
    );

    const prefixed = parseModel(`nodehelix/${expected.id}`);
    assert.equal(prefixed.provider, "nodehelix");
    assert.equal(prefixed.model, expected.id);

    const bare = parseModel(expected.id);
    assert.notEqual(
      bare.provider,
      "nodehelix",
      `bare ${expected.id} must not shadow direct providers`
    );
  }

  assert.equal(isValidModel("nodehelix", "deepseek-v4.1-flash"), true);
  assert.equal(isValidModel("nodehelix", "future-nodehelix-model"), true);
});

test("nodehelix default executor builds the chat completions URL and Bearer header", async () => {
  const executor = await getExecutor("nodehelix");
  assert.ok(executor instanceof DefaultExecutor);
  assert.equal(executor.buildUrl("deepseek-v4.1-flash", false), NODEHELIX_CHAT_URL);
  assert.equal(executor.buildUrl("deepseek-v4.1-flash", true), NODEHELIX_CHAT_URL);

  const headers = executor.buildHeaders({ apiKey: TEST_CREDENTIAL }, true);
  assert.equal(headers.Authorization, `Bearer ${TEST_CREDENTIAL}`);
  assert.equal(headers.Accept, "text/event-stream");
});

test("nodehelix pricing matches published USD/1M token rates for every seeded model", () => {
  for (const expected of MODELS) {
    const pricing = getPricingForModel("nodehelix", expected.id);
    assert.ok(pricing, `missing pricing for nodehelix/${expected.id}`);
    assert.equal(pricing.input, expected.price.input);
    assert.equal(pricing.output, expected.price.output);
    assert.equal(pricing.cached, expected.price.cached);

    const cost = computeCostFromPricing(pricing, {
      prompt_tokens: 1_500_000,
      completion_tokens: 500_000,
      cached_tokens: 500_000,
    });
    const expectedCost =
      expected.price.input * 1 + expected.price.cached * 0.5 + expected.price.output * 0.5;
    assert.ok(
      Math.abs(cost - expectedCost) < 1e-9,
      `unexpected cost for ${expected.id}: got ${cost}, expected ${expectedCost}`
    );
  }
});

test("nodehelix live discovery targets /api/v1/models and filters out non-chat media models", () => {
  const config = deriveConfigFromRegistryModelsUrl("nodehelix");
  assert.ok(config, "discovery config must be derived from registry modelsUrl");
  assert.equal(config.url, NODEHELIX_MODELS_URL);
  assert.equal(config.method, "GET");

  const samplePayload = {
    object: "list",
    data: [
      { id: "deepseek-v4.1-flash-economy", object: "model" },
      { id: "glm-5.4", object: "model" },
      { id: "seed-2.0-code", object: "model" },
      { id: "seedance-2.0-mini", object: "model" },
      { id: "seedance-2.5", object: "model" },
      { id: "seedance-2.6", object: "model" },
      { id: "seedream-5.5", object: "model" },
      { id: "seedream-5.0-pro", object: "model" },
      { id: "seedream-4.0", object: "model" },
      { id: "seedream-5.0-flash", object: "model" },
    ],
  };

  const parsed = config.parseResponse(samplePayload) as Array<{ id: string }>;
  assert.deepEqual(
    parsed.map((m) => m.id),
    ["deepseek-v4.1-flash-economy", "glm-5.4", "seed-2.0-code"]
  );
  assert.equal(isNodeHelixChatModelId("deepseek-v4.1-flash"), true);
  assert.equal(isNodeHelixChatModelId("seedance-2.6"), false);
  assert.equal(isNodeHelixChatModelId("seedream-5.5"), false);
  assert.equal(isNodeHelixChatModelId(""), false);
  assert.equal(isNodeHelixChatModelId(null), false);
});

test("nodehelix live discovery reports the media models it leaves out", () => {
  const config = deriveConfigFromRegistryModelsUrl("nodehelix");
  assert.ok(config, "discovery config must be derived from registry modelsUrl");
  assert.equal(config.reconcilesUpstreamRows, true);

  const recorder = createDiscoveryReconciliation(true);
  const parsed = config.parseResponse(
    {
      data: [
        { id: "glm-5.4" },
        { id: "seedance-2.5" },
        { id: "seedream-5.5" },
        { object: "model" },
      ],
    },
    recorder
  ) as Array<{ id: string }>;

  assert.deepEqual(
    parsed.map((model) => model.id),
    ["glm-5.4"]
  );
  assert.deepEqual(recorder.result(parsed.length), {
    providerModelCount: 4,
    discoveredModelCount: 1,
    excludedByPolicy: { "unsupported-api-surface": 2 },
    unusableModelCount: 1,
    excludedModelIds: ["seedance-2.5", "seedream-5.5"],
  });
});

test("resolveNodeHelixChatUrl normalizes root, /api, /api/v1, /models, and full chat URLs", () => {
  assert.strictEqual(resolveNodeHelixChatUrl, resolveRegistryNodeHelixChatUrl);
  assert.equal(resolveNodeHelixChatUrl(""), NODEHELIX_CHAT_URL);
  assert.equal(resolveNodeHelixChatUrl("   "), NODEHELIX_CHAT_URL);
  assert.equal(resolveNodeHelixChatUrl("https://nodehelix.io"), NODEHELIX_CHAT_URL);
  assert.equal(resolveNodeHelixChatUrl("https://nodehelix.io/"), NODEHELIX_CHAT_URL);
  assert.equal(resolveNodeHelixChatUrl("https://nodehelix.io/api"), NODEHELIX_CHAT_URL);
  assert.equal(resolveNodeHelixChatUrl("https://nodehelix.io/api/"), NODEHELIX_CHAT_URL);
  assert.equal(resolveNodeHelixChatUrl(NODEHELIX_API_BASE_URL), NODEHELIX_CHAT_URL);
  assert.equal(resolveNodeHelixChatUrl(`${NODEHELIX_API_BASE_URL}/`), NODEHELIX_CHAT_URL);
  assert.equal(resolveNodeHelixChatUrl(NODEHELIX_MODELS_URL), NODEHELIX_CHAT_URL);
  assert.equal(resolveNodeHelixChatUrl(`${NODEHELIX_MODELS_URL}/`), NODEHELIX_CHAT_URL);
  assert.equal(resolveNodeHelixChatUrl(NODEHELIX_CHAT_URL), NODEHELIX_CHAT_URL);
  assert.equal(resolveNodeHelixChatUrl(`${NODEHELIX_CHAT_URL}/`), NODEHELIX_CHAT_URL);
});

test("validation and chat execution resolve the same URL for every supported NodeHelix base URL form", async () => {
  const originalFetch = globalThis.fetch;
  const executor = await getExecutor("nodehelix");
  assert.ok(executor instanceof DefaultExecutor);

  const cases: Array<{ label: string; baseUrl?: string; expectedUrl: string }> = [
    { label: "default (omitted)", baseUrl: undefined, expectedUrl: NODEHELIX_CHAT_URL },
    { label: "empty string", baseUrl: "", expectedUrl: NODEHELIX_CHAT_URL },
    { label: "root origin", baseUrl: "https://nodehelix.io", expectedUrl: NODEHELIX_CHAT_URL },
    {
      label: "root origin with trailing slash",
      baseUrl: "https://nodehelix.io/",
      expectedUrl: NODEHELIX_CHAT_URL,
    },
    { label: "/api path", baseUrl: "https://nodehelix.io/api", expectedUrl: NODEHELIX_CHAT_URL },
    {
      label: "/api/v1 path",
      baseUrl: NODEHELIX_API_BASE_URL,
      expectedUrl: NODEHELIX_CHAT_URL,
    },
    {
      label: "/api/v1/models path",
      baseUrl: NODEHELIX_MODELS_URL,
      expectedUrl: NODEHELIX_CHAT_URL,
    },
    {
      label: "full /chat/completions path",
      baseUrl: NODEHELIX_CHAT_URL,
      expectedUrl: NODEHELIX_CHAT_URL,
    },
    {
      label: "custom host root",
      baseUrl: "https://gateway.nodehelix.example",
      expectedUrl: "https://gateway.nodehelix.example/api/v1/chat/completions",
    },
    {
      label: "custom host /api",
      baseUrl: "https://gateway.nodehelix.example/api",
      expectedUrl: "https://gateway.nodehelix.example/api/v1/chat/completions",
    },
    {
      label: "custom host /api/v1",
      baseUrl: "https://gateway.nodehelix.example/api/v1",
      expectedUrl: "https://gateway.nodehelix.example/api/v1/chat/completions",
    },
    {
      label: "custom host /api/v1/models",
      baseUrl: "https://gateway.nodehelix.example/api/v1/models",
      expectedUrl: "https://gateway.nodehelix.example/api/v1/chat/completions",
    },
    {
      label: "custom host full /chat/completions",
      baseUrl: "https://gateway.nodehelix.example/api/v1/chat/completions",
      expectedUrl: "https://gateway.nodehelix.example/api/v1/chat/completions",
    },
  ];

  try {
    for (const testCase of cases) {
      const capturedUrls: string[] = [];
      globalThis.fetch = (async (input: RequestInfo | URL) => {
        capturedUrls.push(typeof input === "string" ? input : input.toString());
        return new Response(
          JSON.stringify({
            id: "chatcmpl-paired",
            choices: [{ index: 0, message: { role: "assistant", content: "ok" } }],
          }),
          {
            status: 200,
            headers: { "Content-Type": "application/json" },
          }
        );
      }) as typeof fetch;

      const providerSpecificData =
        testCase.baseUrl === undefined ? undefined : { baseUrl: testCase.baseUrl };
      const credentials = {
        apiKey: TEST_CREDENTIAL,
        ...(providerSpecificData ? { providerSpecificData } : {}),
      };

      const validationResult = await validateProviderApiKey({
        provider: "nodehelix",
        apiKey: TEST_CREDENTIAL,
        ...(providerSpecificData ? { providerSpecificData } : {}),
      });
      assert.equal(validationResult.valid, true, `${testCase.label}: validation should succeed`);

      const builtNonStreamUrl = executor.buildUrl("deepseek-v4.1-flash", false, 0, credentials);
      const builtStreamUrl = executor.buildUrl("deepseek-v4.1-flash", true, 0, credentials);
      assert.equal(
        builtNonStreamUrl,
        testCase.expectedUrl,
        `${testCase.label}: buildUrl (non-stream)`
      );
      assert.equal(builtStreamUrl, testCase.expectedUrl, `${testCase.label}: buildUrl (stream)`);

      const execResult = await executor.execute({
        model: "deepseek-v4.1-flash",
        body: {
          model: "deepseek-v4.1-flash",
          messages: [{ role: "user", content: "ping" }],
        },
        stream: false,
        credentials,
      });
      const response = execResult instanceof Response ? execResult : execResult.response;
      assert.equal(response.status, 200, `${testCase.label}: chat execute should succeed`);

      assert.equal(
        capturedUrls.length,
        2,
        `${testCase.label}: expected 1 validation + 1 chat call`
      );
      const [validationUrl, executionUrl] = capturedUrls;
      assert.equal(validationUrl, testCase.expectedUrl, `${testCase.label}: validation fetch URL`);
      assert.equal(executionUrl, testCase.expectedUrl, `${testCase.label}: execution fetch URL`);
      assert.equal(
        validationUrl,
        executionUrl,
        `${testCase.label}: validation and chat must hit the exact same URL`
      );
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("other OpenAI-format providers keep normalizeOpenAIChatUrl behavior for custom root base URLs", async () => {
  const openaiExecutor = await getExecutor("openai");
  assert.ok(openaiExecutor instanceof DefaultExecutor);
  assert.equal(
    openaiExecutor.buildUrl("gpt-4o-mini", false, 0, {
      apiKey: "sk-test",
      providerSpecificData: { baseUrl: "https://proxy.example.com" },
    }),
    "https://proxy.example.com/v1/chat/completions"
  );
});

test("validateProviderApiKey probes authenticated /api/v1/chat/completions instead of public /models", async () => {
  const originalFetch = globalThis.fetch;
  const calls: Array<{ url: string; method?: string; auth?: string | null; body?: string }> = [];

  try {
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === "string" ? input : input.toString();
      const headers = new Headers(init?.headers);
      calls.push({
        url,
        method: init?.method,
        auth: headers.get("authorization"),
        body: typeof init?.body === "string" ? init.body : undefined,
      });
      if (headers.get("authorization") === `Bearer ${TEST_CREDENTIAL}`) {
        return new Response(JSON.stringify({ id: "chatcmpl-ok", choices: [] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ detail: "Invalid credentials" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }) as typeof fetch;

    const validResult = await validateProviderApiKey({
      provider: "nodehelix",
      apiKey: TEST_CREDENTIAL,
    });
    assert.equal(validResult.valid, true);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, NODEHELIX_CHAT_URL);
    assert.equal(calls[0].method, "POST");
    assert.equal(calls[0].auth, `Bearer ${TEST_CREDENTIAL}`);
    assert.equal(JSON.parse(calls[0].body ?? "{}").model, NODEHELIX_VALIDATION_MODEL);

    const invalidResult = await validateProviderApiKey({
      provider: "nodehelix",
      apiKey: "nh_invalid",
    });
    assert.equal(invalidResult.valid, false);
    assert.equal(calls.length, 2);
    assert.equal(calls[1].url, NODEHELIX_CHAT_URL);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("provider-provenance.json records NodeHelix and covers all declared runtime facts", () => {
  const manifest = parseProviderProvenance(
    JSON.parse(
      readFileSync(
        new URL("../../config/quality/provider-provenance.json", import.meta.url),
        "utf8"
      )
    )
  );
  const record = manifest.added.find((entry) => entry.providerId === "nodehelix");
  assert.ok(record, "nodehelix must appear in provenance.added");
  assert.equal(record.discoveredVia, "contributor-pr");

  assertProviderFactCoverage(manifest, "nodehelix", [
    { scope: "provider", field: "baseUrl" },
    { scope: "provider", field: "modelsUrl" },
    { scope: "provider", field: "authType" },
    ...MODELS.flatMap((model) => [
      { scope: "model" as const, modelId: model.id, field: "id" as const },
      { scope: "model" as const, modelId: model.id, field: "contextWindow" as const },
      { scope: "model" as const, modelId: model.id, field: "maxOutput" as const },
      { scope: "model" as const, modelId: model.id, field: "capabilities" as const },
    ]),
  ]);
});
