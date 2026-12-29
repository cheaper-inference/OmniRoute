import assert from "node:assert/strict";
import test, { after } from "node:test";

import "../_setup/isolateDataDir.ts";
import { shutdownDbInstance } from "../../src/lib/db/core.ts";
import { FREE_MODEL_BUDGETS } from "../../open-sse/config/freeModelCatalog.ts";
import { FREE_TIER_BUDGETS } from "../../open-sse/config/freeTierCatalog.ts";
import { getProviderModels } from "../../open-sse/config/providerModels.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { nexrouteProvider } from "../../open-sse/config/providers/registry/nexroute/index.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import {
  attachPreparedCapabilityValues,
  type VirtualAutoComboCandidate,
} from "../../open-sse/services/autoCombo/virtualFactory.ts";
import { buildAutoCandidateFilter } from "../../open-sse/services/autoCombo/suffixComposition.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { ALIAS_TO_PROVIDER_ID } from "../../open-sse/services/providerAlias.ts";
import { deriveConfigFromRegistryModelsUrl } from "../../src/app/api/providers/[id]/models/discoveryConfig.ts";
import { assembleProviderModelsHeaders } from "../../src/app/api/providers/[id]/models/discovery/providerModelsConfig.ts";
import { resolveBuiltinAutoMaterialization } from "../../open-sse/services/autoCombo/builtinCatalog.ts";
import { selectVirtualAutoCandidatePool } from "../../open-sse/services/autoCombo/virtualFactory.ts";
import {
  createModelCapabilityResolutionSnapshot,
  getResolvedModelCapabilities,
} from "../../src/lib/modelCapabilities.ts";
import { providerEnvApiKeyName } from "../../src/lib/providers/envApiKey.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import {
  isPlainHttpRemoteBaseUrl,
  NEXROUTE_HTTPS_REQUIRED_MESSAGE,
  resolveNexrouteChatUrl,
} from "../../src/lib/providers/validation/nexroute.ts";
import { computeCostFromPricing } from "../../src/lib/usage/costCalculator.ts";
import { PROVIDER_ENDPOINTS } from "../../src/shared/constants/config.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { getPricingForModel } from "../../src/shared/constants/pricing.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";

const API_ROOT = "https://nexroute.run/v1";
const TEST_CREDENTIAL = "unit-test-placeholder";

// The capability checks open the database; the isolated data directory is removed at exit.
after(async () => {
  await shutdownDbInstance();
});

// GET https://nexroute.run/v1/models (checked 2026-12-28). NexRoute has no cached-input rate.
const MODELS = [
  {
    id: "gemma-4-26b-a4b-it",
    tools: true,
    reasoning: true,
    price: { input: 0.013151, output: 0.048221 },
  },
  {
    id: "gemma-sea-lion-v4-27b-it",
    tools: false,
    reasoning: false,
    price: { input: 0.0957273, output: 0.1513635 },
  },
  {
    id: "glm-4.7-flash",
    tools: true,
    reasoning: true,
    price: { input: 0.0165, output: 0.1090908 },
  },
  { id: "gpt-oss-120b", tools: true, reasoning: true, price: { input: 0.012, output: 0.06 } },
  { id: "gpt-oss-20b", tools: true, reasoning: true, price: { input: 0.0068, output: 0.034 } },
  {
    id: "granite-4.0-h-micro",
    tools: true,
    reasoning: false,
    price: { input: 0.0046365, output: 0.0305454 },
  },
  {
    id: "llama-3.3-70b-instruct-fp8-fast",
    tools: true,
    reasoning: false,
    price: { input: 0.04, output: 0.128 },
  },
  {
    id: "llama-4-scout-17b-16e-instruct",
    tools: true,
    reasoning: false,
    price: { input: 0.032, output: 0.096 },
  },
  {
    id: "phonellm-mini-alpha-2",
    tools: true,
    reasoning: false,
    price: { input: 0.0163635, output: 0.0654546 },
  },
  {
    id: "qwen2.5-coder-32b-instruct",
    tools: false,
    reasoning: false,
    price: { input: 0.18, output: 0.2727273 },
  },
  { id: "qwen3.8-27b", tools: true, reasoning: true, price: { input: 0.014, output: 0.42 } },
] as const;

test("nexroute is registered as an OpenAI-compatible API-key provider", () => {
  const catalogEntry = (APIKEY_PROVIDERS as Record<string, unknown>).nexroute as
    | {
        id: string;
        alias: string;
        name: string;
        website: string;
        serviceKinds: readonly string[];
        hasFree?: boolean;
        freeNote?: string;
        passthroughModels?: boolean;
      }
    | undefined;

  assert.equal(REGISTRY.nexroute, nexrouteProvider);
  assert.equal(catalogEntry?.id, "nexroute");
  assert.equal(catalogEntry?.alias, "nexroute");
  assert.equal(catalogEntry?.name, "NexRoute");
  assert.equal(catalogEntry?.website, "https://nexroute.run");
  assert.deepEqual(catalogEntry?.serviceKinds, ["llm"]);
  assert.equal(catalogEntry?.passthroughModels, true);
  assert.equal(PROVIDER_ENDPOINTS.nexroute, `${API_ROOT}/chat/completions`);

  // The trial credit is a one-time balance, not a token quota.
  assert.equal(catalogEntry?.hasFree, true);
  assert.match(catalogEntry?.freeNote ?? "", /One-time \$0\.30 trial credit/);
  assert.equal(Object.hasOwn(FREE_TIER_BUDGETS, "nexroute"), false);
  assert.equal(
    FREE_MODEL_BUDGETS.some(({ provider }) => provider === "nexroute"),
    false
  );

  assert.equal(nexrouteProvider.format, "openai");
  assert.equal(nexrouteProvider.executor, "default");
  assert.equal(nexrouteProvider.authType, "apikey");
  assert.equal(nexrouteProvider.authHeader, "bearer");
  assert.equal(nexrouteProvider.baseUrl, `${API_ROOT}/chat/completions`);
  assert.equal(nexrouteProvider.modelsUrl, `${API_ROOT}/models`);
  assert.equal(nexrouteProvider.responsesBaseUrl, undefined);
  assert.equal(nexrouteProvider.passthroughModels, true);
  assert.equal(providerEnvApiKeyName("nexroute"), "NEXROUTE_API_KEY");

  assert.deepEqual(
    Object.keys(ALIAS_TO_PROVIDER_ID).filter((alias) => ALIAS_TO_PROVIDER_ID[alias] === "nexroute"),
    ["nexroute"]
  );
});

test("nexroute seeds its eleven chat models behind the provider prefix", () => {
  assert.deepEqual(
    getProviderModels("nexroute").map((model) => model.id),
    MODELS.map((model) => model.id)
  );

  for (const expected of MODELS) {
    const model = nexrouteProvider.models.find((entry) => entry.id === expected.id);
    assert.ok(model, expected.id);
    assert.equal(model.requiresProviderPrefix, true, `${expected.id} requiresProviderPrefix`);
    // NexRoute publishes no context or output limits: none are claimed for it.
    assert.equal(model.contextLength, undefined, `${expected.id} contextLength`);
    assert.equal(model.maxOutputTokens, undefined, `${expected.id} maxOutputTokens`);
    assert.equal(model.toolCalling, expected.tools, `${expected.id} toolCalling`);
    assert.equal(model.supportsReasoning, expected.reasoning, `${expected.id} supportsReasoning`);
    // What the router will actually see: an omitted flag is not `false` to the resolver.
    const caps = getResolvedModelCapabilities({ provider: "nexroute", model: expected.id });
    assert.equal(caps.toolCalling, expected.tools, `${expected.id} resolved toolCalling`);
    assert.equal(caps.reasoning, expected.reasoning, `${expected.id} resolved reasoning`);
    // Text in, text out.
    assert.equal(model.supportsVision, false, `${expected.id} supportsVision`);
    assert.notEqual(model.supportsAudio, true, `${expected.id} supportsAudio`);
    assert.notEqual(model.supportsVideo, true, `${expected.id} supportsVideo`);
  }

  assert.deepEqual(parseModel("nexroute/glm-4.7-flash"), {
    provider: "nexroute",
    providerAlias: "nexroute",
    model: "glm-4.7-flash",
    isAlias: false,
    extendedContext: false,
  });
  assert.equal(isValidModel("nexroute", "llama-4-scout-17b-16e-instruct"), true);
  assert.equal(isValidModel("nexroute", "a-model-added-after-this-seed"), true);
});

test("nexroute models stay out of the vision Auto pool and in the text pools", async () => {
  // Llama 4 Scout and the Gemma 4 line read images elsewhere; NexRoute serves them text-only.
  const vision = { provider: "openai", model: "gpt-4o" };
  const raw: VirtualAutoComboCandidate[] = [
    ...MODELS.map(({ id }) => ({ provider: "nexroute", model: id })),
    vision,
  ].map(({ provider, model }) => ({
    provider,
    model,
    modelStr: `${provider}/${model}`,
    connectionId: null,
    costPer1MTokens: 1,
  }));
  const resolved = await attachPreparedCapabilityValues(raw, {
    byTarget: new Map(),
    resolvedSinceYield: 0,
    resolutionSnapshot: createModelCapabilityResolutionSnapshot(),
  });

  const visionFilter = buildAutoCandidateFilter("vision");
  assert.ok(visionFilter);
  for (const { id } of MODELS) {
    const caps = getResolvedModelCapabilities({ provider: "nexroute", model: id });
    assert.equal(caps.supportsVision, false, `${id} resolved supportsVision`);
    const candidate = resolved.find((entry) => entry.model === id);
    assert.equal(candidate?.resolvedSupportsVision, false, `${id} prepared supportsVision`);
    // Both filter branches: pre-resolved (catalog build) and on-demand (request path).
    assert.equal(visionFilter(candidate!), false, `${id} pre-resolved vision filter`);
    assert.equal(visionFilter({ provider: "nexroute", model: id }), false, `${id} vision filter`);
  }

  // Positive control: the filter admits a real vision model, so the rejections above are
  // NexRoute's and not a filter that rejects everything.
  const control = resolved.find((entry) => entry.modelStr === "openai/gpt-4o");
  assert.ok(control);
  assert.equal(
    getResolvedModelCapabilities({ provider: "openai", model: "gpt-4o" }).supportsVision,
    true
  );
  assert.equal(control.resolvedSupportsVision, true);
  assert.equal(visionFilter(control), true, "openai/gpt-4o pre-resolved vision filter");
  assert.equal(
    visionFilter({ provider: "openai", model: "gpt-4o" }),
    true,
    "openai/gpt-4o vision filter"
  );

  // As the title says: out of the vision pools, still in the text pools.
  const poolFor = async (autoId: string, candidates: readonly VirtualAutoComboCandidate[]) => {
    const materialization = resolveBuiltinAutoMaterialization(autoId, autoId.slice(5));
    assert.ok(materialization, autoId);
    const { effectivePool } = await selectVirtualAutoCandidatePool(
      { regularCandidates: candidates, familyCandidates: [] },
      materialization.spec
    );
    return effectivePool.map((candidate) => candidate.modelStr);
  };
  for (const candidates of [resolved, raw]) {
    assert.deepEqual(await poolFor("auto/best-vision", candidates), ["openai/gpt-4o"]);
    assert.deepEqual(await poolFor("auto/vision", candidates), ["openai/gpt-4o"]);
    const coding = await poolFor("auto/coding", candidates);
    const reasoning = await poolFor("auto/reasoning", candidates);
    for (const expected of MODELS) {
      const id = `nexroute/${expected.id}`;
      assert.ok(coding.includes(id), `${id} in auto/coding`);
      // Only the models that reason join the reasoning pool.
      assert.equal(reasoning.includes(id), expected.reasoning, `${id} in auto/reasoning`);
    }
  }
});

test("nexroute prices every model per token", () => {
  for (const expected of MODELS) {
    const pricing = getPricingForModel("nexroute", expected.id);
    assert.equal(pricing.input, expected.price.input, `${expected.id} input`);
    assert.equal(pricing.output, expected.price.output, `${expected.id} output`);
  }

  // (1,000 x $0.012 + 1,000 x $0.06) / 1,000,000 = $0.000072.
  const cost = computeCostFromPricing(getPricingForModel("nexroute", "gpt-oss-120b"), {
    prompt_tokens: 1000,
    completion_tokens: 1000,
  });
  assert.ok(Math.abs(cost - 0.000072) < 1e-12, String(cost));
});

test("nexroute chat requests go to /v1/chat/completions with a Bearer key", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ choices: [] })
  );
  const executor = await getExecutor("nexroute");
  assert.ok(executor instanceof DefaultExecutor);

  const result = await executor.execute({
    model: "glm-4.7-flash",
    body: {
      model: "glm-4.7-flash",
      messages: [{ role: "user", content: "Hello" }],
    },
    stream: false,
    credentials: { apiKey: TEST_CREDENTIAL },
  });
  assert.equal(result.response.status, 200);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), `${API_ROOT}/chat/completions`);
  assert.equal(init?.method, "POST");
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${TEST_CREDENTIAL}`);
  assert.equal(JSON.parse(String(init?.body)).model, "glm-4.7-flash");
});

test("nexroute key validation probes the authenticated chat route, not the public /v1/models", async (t) => {
  // GET /v1/models answers 200 with the whole catalog for any key, or none.
  // POST /v1/chat/completions answers 401 for a bad key and 200 for a good one.
  const calls: { url: string; init: RequestInit | undefined }[] = [];
  t.mock.method(globalThis, "fetch", async (...args: Parameters<typeof fetch>) => {
    const [url, init] = args;
    calls.push({ url: String(url), init });
    if (String(url) === `${API_ROOT}/models`) {
      return Response.json({ object: "list", data: [{ id: "glm-4.7-flash", object: "model" }] });
    }
    assert.equal(String(url), `${API_ROOT}/chat/completions`);
    return new Headers(init?.headers).get("authorization") === `Bearer ${TEST_CREDENTIAL}`
      ? Response.json({ choices: [{ message: { role: "assistant", content: "" } }] })
      : new Response(JSON.stringify({ error: { message: "Invalid API key" } }), { status: 401 });
  });

  const invalid = await validateProviderApiKey({ provider: "nexroute", apiKey: "bad-key" });
  assert.equal(invalid.valid, false);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, `${API_ROOT}/chat/completions`);
  assert.equal(calls[0].init?.method, "POST");
  assert.equal(new Headers(calls[0].init?.headers).get("authorization"), "Bearer bad-key");
  // One token at most: the probe is the cheapest request that proves the key.
  assert.equal(JSON.parse(String(calls[0].init?.body)).max_tokens, 1);

  const valid = await validateProviderApiKey({ provider: "nexroute", apiKey: TEST_CREDENTIAL });
  assert.equal(valid.valid, true);
  assert.equal(calls.length, 2);
  assert.equal(
    new Headers(calls[1].init?.headers).get("authorization"),
    `Bearer ${TEST_CREDENTIAL}`
  );
  assert.equal(JSON.parse(String(calls[1].init?.body)).model, "glm-4.7-flash");
});

test("nexroute key validation keeps an explicit chat endpoint and refuses remote plain http", async (t) => {
  const urls: string[] = [];
  t.mock.method(globalThis, "fetch", async (...args: Parameters<typeof fetch>) => {
    urls.push(String(args[0]));
    return Response.json({ choices: [{ message: { role: "assistant", content: "" } }] });
  });

  // The same route the executor would call: an explicit endpoint is kept, a root gets /v1.
  assert.equal(
    resolveNexrouteChatUrl("https://gateway.example/openai/chat/completions"),
    "https://gateway.example/openai/chat/completions"
  );
  assert.equal(
    resolveNexrouteChatUrl("https://gateway.example"),
    "https://gateway.example/v1/chat/completions"
  );

  await validateProviderApiKey({
    provider: "nexroute",
    apiKey: TEST_CREDENTIAL,
    providerSpecificData: { baseUrl: "https://gateway.example/openai/chat/completions" },
  });
  assert.deepEqual(urls, ["https://gateway.example/openai/chat/completions"]);

  // The Bearer key never travels over plain http to a remote host; loopback is allowed.
  assert.equal(isPlainHttpRemoteBaseUrl("http://nexroute.run/v1"), true);
  assert.equal(isPlainHttpRemoteBaseUrl("http://localhost:8080/v1"), false);
  assert.equal(isPlainHttpRemoteBaseUrl("https://nexroute.run/v1"), false);
  const refused = await validateProviderApiKey({
    provider: "nexroute",
    apiKey: TEST_CREDENTIAL,
    providerSpecificData: { baseUrl: "http://nexroute.run/v1" },
  });
  assert.equal(refused.valid, false);
  assert.equal(refused.error, NEXROUTE_HTTPS_REQUIRED_MESSAGE);
  assert.equal(urls.length, 1, "the refused probe must not be sent");

  await validateProviderApiKey({
    provider: "nexroute",
    apiKey: TEST_CREDENTIAL,
    providerSpecificData: { baseUrl: "http://localhost:8080/v1" },
  });
  assert.equal(urls.at(-1), "http://localhost:8080/v1/chat/completions");
});

test("nexroute discovery reads the public /v1/models list without carrying a connection token", () => {
  const discovery = deriveConfigFromRegistryModelsUrl("nexroute");
  assert.equal(discovery?.url, `${API_ROOT}/models`);
  assert.equal(discovery?.method, "GET");
  assert.equal(discovery?.authHeader, undefined);
  assert.equal(discovery?.authPrefix, undefined);
  assert.equal(Object.keys(discovery?.headers ?? {}).includes("Authorization"), false);
  // A connection saved for another server keeps its token off the built-in catalog.
  assert.deepEqual(discovery?.buildHeaders?.("a-connection-token", null), {});
  // The fully assembled request: neither the token nor a connection's own credential headers.
  const assembled = assembleProviderModelsHeaders(discovery!, "a-connection-token", {
    authType: "apikey",
    providerSpecificData: {
      baseUrl: "https://another.example/v1",
      customHeaders: { "X-Gateway-Token": "secret" },
    },
  });
  assert.deepEqual(assembled, {});
  const listing = discovery?.parseResponse?.({
    data: [{ id: "glm-4.7-flash" }, { id: "gpt-oss-120b" }],
  });
  assert.deepEqual(
    (Array.isArray(listing) ? listing : []).map((item: { id: string }) => item.id),
    ["glm-4.7-flash", "gpt-oss-120b"]
  );
});
