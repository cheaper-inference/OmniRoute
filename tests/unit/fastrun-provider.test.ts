import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import "../_setup/isolateDataDir.ts";
import { FREE_MODEL_BUDGETS } from "../../open-sse/config/freeModelCatalog.ts";
import { FREE_TIER_BUDGETS } from "../../open-sse/config/freeTierCatalog.ts";
import { getProviderModels } from "../../open-sse/config/providerModels.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { fastrunProvider } from "../../open-sse/config/providers/registry/fastrun/index.ts";
import { sanitizeReasoningEffortForProvider } from "../../open-sse/executors/base/reasoningEffort.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import { resolveBuiltinAutoMaterialization } from "../../open-sse/services/autoCombo/builtinCatalog.ts";
import { buildAutoCandidateFilter } from "../../open-sse/services/autoCombo/suffixComposition.ts";
import {
  attachPreparedCapabilityValues,
  selectVirtualAutoCandidatePool,
  type VirtualAutoComboCandidate,
} from "../../open-sse/services/autoCombo/virtualFactory.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { ALIAS_TO_PROVIDER_ID } from "../../open-sse/services/providerAlias.ts";
import { deriveConfigFromRegistryModelsUrl } from "../../src/app/api/providers/[id]/models/discoveryConfig.ts";
import {
  createModelCapabilityResolutionSnapshot,
  getResolvedModelCapabilities,
} from "../../src/lib/modelCapabilities.ts";
import { providerEnvApiKeyName } from "../../src/lib/providers/envApiKey.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { computeCostFromPricing } from "../../src/lib/usage/costCalculator.ts";
import { PROVIDER_ENDPOINTS } from "../../src/shared/constants/config.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { getPricingForModel } from "../../src/shared/constants/pricing.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";
import { parseProviderProvenance } from "../../scripts/quality/providerProvenance.ts";

const API_ROOT = "https://api.fastrun.si/v1";
const TEST_CREDENTIAL = ["fr", "unit-test-placeholder"].join("_");

// https://docs.fastrun.si/models, /pricing and /guides/reasoning (checked 2026-12-18).
const MODELS = [
  {
    id: "deepseek/deepseek-v4.1-flash",
    context: 1_048_576,
    output: 393_216,
    efforts: ["none", "low", "high", "max"],
    alwaysReasons: false,
    price: { input: 0.15, cached: 0.003, output: 0.6 },
  },
  {
    id: "deepseek/deepseek-v4.1-flash-1017",
    context: 1_048_576,
    output: 393_216,
    efforts: ["none", "low", "high", "max"],
    alwaysReasons: false,
    price: { input: 0.15, cached: 0.003, output: 0.6 },
  },
  {
    id: "google/gemma-4-31b-it",
    context: 131_072,
    output: 16_384,
    efforts: ["none", "low", "medium", "high"],
    alwaysReasons: false,
    price: { input: 0.5, cached: 0.1, output: 0.9 },
  },
  {
    id: "z-ai/glm-5.3",
    context: 1_048_576,
    output: 131_072,
    efforts: ["low", "high", "max"],
    alwaysReasons: true,
    price: { input: 1.4, cached: 0.26, output: 4.4 },
  },
  {
    id: "z-ai/glm-5.3-flash",
    context: 1_048_576,
    output: 131_072,
    efforts: ["low", "high", "max"],
    alwaysReasons: true,
    price: { input: 0.15, cached: 0.03, output: 0.5 },
  },
  {
    id: "z-ai/glm-5.4",
    context: 1_048_576,
    output: 943_718,
    efforts: ["none", "low", "high"],
    alwaysReasons: false,
    price: { input: 1.75, cached: 0.325, output: 5.5 },
  },
  {
    id: "moonshotai/kimi-k3.1-pro",
    context: 1_048_576,
    output: 1_048_575,
    efforts: ["none", "low", "high", "max"],
    alwaysReasons: false,
    price: { input: 2.5, cached: 0.25, output: 12.5 },
  },
  {
    id: "qwen/qwen4-35b-a3b",
    context: 1_048_576,
    output: 262_144,
    efforts: ["none", "low", "high", "xhigh"],
    alwaysReasons: false,
    price: { input: 0.075, cached: 0.004, output: 0.45 },
  },
] as const;

test("fastrun is registered as an OpenAI-compatible API-key provider", () => {
  const catalogEntry = (APIKEY_PROVIDERS as Record<string, unknown>).fastrun as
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

  assert.equal(REGISTRY.fastrun, fastrunProvider);
  assert.equal(catalogEntry?.id, "fastrun");
  assert.equal(catalogEntry?.alias, "fastrun");
  assert.equal(catalogEntry?.name, "fastrun");
  assert.equal(catalogEntry?.website, "https://fastrun.si");
  assert.deepEqual(catalogEntry?.serviceKinds, ["llm"]);
  assert.equal(catalogEntry?.passthroughModels, true);
  assert.equal(PROVIDER_ENDPOINTS.fastrun, `${API_ROOT}/chat/completions`);

  // The signup credit is a one-time dollar credit, not a token quota.
  assert.equal(catalogEntry?.hasFree, true);
  assert.match(catalogEntry?.freeNote ?? "", /\$1 in free credits.*email address is verified/);
  assert.equal(Object.hasOwn(FREE_TIER_BUDGETS, "fastrun"), false);
  assert.equal(
    FREE_MODEL_BUDGETS.some(({ provider }) => provider === "fastrun"),
    false
  );

  assert.equal(fastrunProvider.format, "openai");
  assert.equal(fastrunProvider.executor, "default");
  assert.equal(fastrunProvider.authType, "apikey");
  assert.equal(fastrunProvider.authHeader, "bearer");
  assert.equal(fastrunProvider.baseUrl, `${API_ROOT}/chat/completions`);
  assert.equal(fastrunProvider.modelsUrl, `${API_ROOT}/models`);
  assert.equal(fastrunProvider.responsesBaseUrl, undefined);
  assert.equal(fastrunProvider.passthroughModels, true);
  assert.equal(providerEnvApiKeyName("fastrun"), "FASTRUN_API_KEY");

  assert.deepEqual(
    Object.keys(ALIAS_TO_PROVIDER_ID).filter((alias) => ALIAS_TO_PROVIDER_ID[alias] === "fastrun"),
    ["fastrun"]
  );
});

test("fastrun seeds its eight models with documented limits behind the provider prefix", () => {
  assert.deepEqual(
    getProviderModels("fastrun").map((model) => model.id),
    MODELS.map((model) => model.id)
  );

  for (const expected of MODELS) {
    const model = fastrunProvider.models.find((entry) => entry.id === expected.id);
    assert.ok(model, expected.id);
    assert.equal(model.requiresProviderPrefix, true, `${expected.id} requiresProviderPrefix`);
    assert.equal(model.contextLength, expected.context, `${expected.id} contextLength`);
    assert.equal(model.maxOutputTokens, expected.output, `${expected.id} maxOutputTokens`);
    assert.equal(model.toolCalling, true, `${expected.id} toolCalling`);
    assert.equal(model.supportsReasoning, true, `${expected.id} supportsReasoning`);
    assert.deepEqual(model.supportedThinkingEfforts, expected.efforts, `${expected.id} efforts`);
    assert.equal(model.alwaysReasons === true, expected.alwaysReasons, `${expected.id} always`);
    // Text in, text out.
    assert.equal(model.supportsVision, false, `${expected.id} supportsVision`);
    assert.notEqual(model.supportsAudio, true, `${expected.id} supportsAudio`);
    assert.notEqual(model.supportsVideo, true, `${expected.id} supportsVideo`);
  }

  assert.deepEqual(parseModel("fastrun/z-ai/glm-5.3"), {
    provider: "fastrun",
    providerAlias: "fastrun",
    model: "z-ai/glm-5.3",
    isAlias: false,
    extendedContext: false,
  });
  assert.equal(parseModel("fastrun/google/gemma-4-31b-it").model, "google/gemma-4-31b-it");
  assert.equal(isValidModel("fastrun", "qwen/qwen4-35b-a3b"), true);
  assert.equal(isValidModel("fastrun", "vendor/a-model-added-after-this-seed"), true);
});

test("fastrun models stay out of the vision Auto pool and in the text pools", async () => {
  // Kimi K3.1 Pro and GLM 5.3 Flash read images elsewhere (static specs), and GLM 5.3 Flash
  // also matches the shared vision-id heuristic. fastrun serves both text-only.
  const vision = { provider: "openai", model: "gpt-4o" };
  const raw: VirtualAutoComboCandidate[] = [
    ...MODELS.map(({ id }) => ({ provider: "fastrun", model: id })),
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
    const caps = getResolvedModelCapabilities({ provider: "fastrun", model: id });
    assert.equal(caps.supportsVision, false, `${id} resolved supportsVision`);
    const candidate = resolved.find((entry) => entry.model === id);
    assert.equal(candidate?.resolvedSupportsVision, false, `${id} prepared supportsVision`);
    // Both filter branches: pre-resolved (catalog build) and on-demand (request path).
    assert.equal(visionFilter(candidate!), false, `${id} pre-resolved vision filter`);
    assert.equal(visionFilter({ provider: "fastrun", model: id }), false, `${id} vision filter`);
  }

  const poolFor = async (autoId: string, candidates: readonly VirtualAutoComboCandidate[]) => {
    const materialization = resolveBuiltinAutoMaterialization(autoId, autoId.slice(5));
    assert.ok(materialization, autoId);
    const { effectivePool } = await selectVirtualAutoCandidatePool(
      { regularCandidates: candidates, familyCandidates: [] },
      materialization.spec
    );
    return effectivePool.map((candidate) => candidate.modelStr);
  };
  const fastrunIds = MODELS.map(({ id }) => `fastrun/${id}`);
  for (const candidates of [resolved, raw]) {
    assert.deepEqual(await poolFor("auto/best-vision", candidates), ["openai/gpt-4o"]);
    assert.deepEqual(await poolFor("auto/vision", candidates), ["openai/gpt-4o"]);
    const coding = await poolFor("auto/coding", candidates);
    const reasoning = await poolFor("auto/reasoning", candidates);
    for (const id of fastrunIds) {
      assert.ok(coding.includes(id), `${id} in auto/coding`);
      assert.ok(reasoning.includes(id), `${id} in auto/reasoning`);
    }
  }
});

test("fastrun maps reasoning_effort onto each model's documented vocabulary", () => {
  const effortFor = (model: string, effort: string) =>
    (
      sanitizeReasoningEffortForProvider({ reasoning_effort: effort }, "fastrun", model) as {
        reasoning_effort?: string;
      }
    ).reasoning_effort;

  // GLM 5.3 refuses `none`, so the lowest accepted tier is sent instead.
  assert.equal(effortFor("z-ai/glm-5.3", "none"), "low");
  assert.equal(effortFor("z-ai/glm-5.3-flash", "max"), "max");
  // DeepSeek V4.1 Flash has no `medium`; the next tier up is `high`.
  assert.equal(effortFor("deepseek/deepseek-v4.1-flash", "medium"), "high");
  assert.equal(effortFor("deepseek/deepseek-v4.1-flash", "none"), "none");
  // Gemma 4 31B tops out at `high`; GLM 5.4 too.
  assert.equal(effortFor("google/gemma-4-31b-it", "max"), "high");
  assert.equal(effortFor("z-ai/glm-5.4", "max"), "high");
  // Qwen4 takes `xhigh` natively.
  assert.equal(effortFor("qwen/qwen4-35b-a3b", "xhigh"), "xhigh");
  assert.equal(effortFor("moonshotai/kimi-k3.1-pro", "max"), "max");
});

test("fastrun prices every model per token, cached input included", () => {
  for (const expected of MODELS) {
    assert.deepEqual(getPricingForModel("fastrun", expected.id), expected.price, expected.id);
  }

  // The worked example on https://docs.fastrun.si/pricing:
  // (176 x $0.50 + 1,024 x $0.10 + 300 x $0.90) / 1,000,000 = $0.00046.
  const cost = computeCostFromPricing(getPricingForModel("fastrun", "google/gemma-4-31b-it"), {
    prompt_tokens: 1200,
    completion_tokens: 300,
    prompt_tokens_details: { cached_tokens: 1024 },
  });
  assert.ok(Math.abs(cost - 0.0004604) < 1e-12, String(cost));

  // Thinking tokens are output tokens: no extra charge on top of completion_tokens.
  const reasoningCost = computeCostFromPricing(getPricingForModel("fastrun", "z-ai/glm-5.3"), {
    prompt_tokens: 0,
    completion_tokens: 1_000_000,
    completion_tokens_details: { reasoning_tokens: 600_000 },
  });
  assert.ok(Math.abs(reasoningCost - 4.4) < 1e-9, String(reasoningCost));
});

test("fastrun chat requests go to /v1/chat/completions with a Bearer key", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ choices: [] })
  );
  const executor = await getExecutor("fastrun");
  assert.ok(executor instanceof DefaultExecutor);

  const result = await executor.execute({
    model: "google/gemma-4-31b-it",
    body: {
      model: "google/gemma-4-31b-it",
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
  assert.equal(JSON.parse(String(init?.body)).model, "google/gemma-4-31b-it");
});

test("fastrun key validation and model discovery use the authenticated /v1/models list", async (t) => {
  const responses = [
    new Response(
      JSON.stringify({
        error: {
          message: "invalid or missing API key",
          type: "authentication_error",
          code: 401,
        },
      }),
      { status: 401 }
    ),
    Response.json({
      object: "list",
      data: [{ id: "google/gemma-4-31b-it", object: "model", owned_by: "fastrun" }],
    }),
  ];
  let index = 0;
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    responses[index++].clone()
  );

  const invalid = await validateProviderApiKey({ provider: "fastrun", apiKey: "bad-key" });
  assert.equal(invalid.valid, false);
  assert.equal(String(fetchMock.mock.calls[0].arguments[0]), `${API_ROOT}/models`);

  const valid = await validateProviderApiKey({ provider: "fastrun", apiKey: TEST_CREDENTIAL });
  assert.equal(valid.valid, true);
  const [url, init] = fetchMock.mock.calls[1].arguments;
  assert.equal(String(url), `${API_ROOT}/models`);
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${TEST_CREDENTIAL}`);

  const discovery = deriveConfigFromRegistryModelsUrl("fastrun");
  assert.equal(discovery?.url, `${API_ROOT}/models`);
  assert.equal(discovery?.authHeader, "Authorization");
  assert.equal(discovery?.authPrefix, "Bearer ");
});

test("fastrun provenance cites its documentation for the provider and every seeded model", () => {
  const provenance = parseProviderProvenance(
    JSON.parse(
      readFileSync(
        new URL("../../config/quality/provider-provenance.json", import.meta.url),
        "utf8"
      )
    )
  );
  const record = provenance.added.find((addition) => addition.providerId === "fastrun");
  assert.equal(record?.discoveredVia, "contributor-pr");
  assert.equal(record?.sourceUrl, "https://docs.fastrun.si/api-reference/introduction");

  const evidence = provenance.factsByProvider.fastrun?.evidence ?? [];
  for (const field of ["baseUrl", "modelsUrl", "authType"]) {
    assert.ok(
      evidence.some((entry) => entry.fact.scope === "provider" && entry.fact.field === field),
      field
    );
  }
  for (const model of fastrunProvider.models) {
    for (const field of ["id", "contextWindow", "maxOutput", "capabilities"]) {
      assert.ok(
        evidence.some(
          (entry) =>
            entry.fact.scope === "model" &&
            entry.fact.modelId === model.id &&
            entry.fact.field === field &&
            entry.sourceUrl === "https://docs.fastrun.si/models"
        ),
        `${model.id}/${field}`
      );
    }
  }
});
