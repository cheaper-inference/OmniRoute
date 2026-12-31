import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import "../_setup/isolateDataDir.ts";
import { FREE_MODEL_BUDGETS } from "../../open-sse/config/freeModelCatalog.ts";
import { FREE_TIER_BUDGETS } from "../../open-sse/config/freeTierCatalog.ts";
import {
  IMAGE_PROVIDERS,
  getImageModelEntry,
  parseImageModel,
} from "../../open-sse/config/imageRegistry.ts";
import { getRegistryMediaKinds } from "../../open-sse/config/mediaServiceKinds.ts";
import { getProviderModels } from "../../open-sse/config/providerModels.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { LXMONE_IMAGE_PROVIDER } from "../../open-sse/config/providers/registry/lxmone/imageModels.ts";
import { lxmoneProvider } from "../../open-sse/config/providers/registry/lxmone/index.ts";
import { sanitizeReasoningEffortForProvider } from "../../open-sse/executors/base/reasoningEffort.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import { handleImageGeneration } from "../../open-sse/handlers/imageGeneration.ts";
import { getModelInfoCore, parseModel } from "../../open-sse/services/model.ts";
import { ALIAS_TO_PROVIDER_ID } from "../../open-sse/services/providerAlias.ts";
import { deriveConfigFromRegistryModelsUrl } from "../../src/app/api/providers/[id]/models/discoveryConfig.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { providerEnvApiKeyName } from "../../src/lib/providers/envApiKey.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { computeCostFromPricing } from "../../src/lib/usage/costCalculator.ts";
import { PROVIDER_ENDPOINTS } from "../../src/shared/constants/config.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { getPricingForModel } from "../../src/shared/constants/pricing.ts";
import {
  AGGREGATOR_PROVIDER_IDS,
  APIKEY_PROVIDERS,
  IMAGE_ONLY_PROVIDER_IDS,
} from "../../src/shared/constants/providers.ts";
import {
  assertProviderFactCoverage,
  parseProviderProvenance,
} from "../../scripts/quality/providerProvenance.ts";

const API_ROOT = "https://lxmone.xyz/v1";
const CATALOG_URL = "https://lxmone.xyz/api/v1/docs/model-catalog?lang=en";
const DOCS_URL = "https://lxmone.xyz/docs/";
const TEST_CREDENTIAL = ["sk", "lxmone-unit-test-placeholder"].join("-");

// Live (`available: true`) language models checked 2026-12-31 on CATALOG_URL.
const CHAT_MODELS = [
  {
    id: "gpt-6.2-sol",
    context: undefined,
    supportsReasoning: true,
    alwaysReasons: true,
    efforts: ["low", "medium", "high", "xhigh"] as readonly string[],
    price: { input: 0.0441, output: 0.2207 },
  },
  {
    id: "gemini-4-hydrogen",
    context: 1_000_000,
    supportsReasoning: true,
    alwaysReasons: true,
    efforts: ["low", "medium", "high", "xhigh"] as readonly string[],
    price: { input: 0.3309, output: 1.6544 },
  },
  {
    id: "claude-fable-5-1-kiro",
    context: undefined,
    supportsReasoning: false,
    alwaysReasons: false,
    efforts: undefined,
    price: { input: 0.3309, output: 1.4339 },
  },
  {
    id: "claude-opus-5-5-kiro",
    context: undefined,
    supportsReasoning: false,
    alwaysReasons: false,
    efforts: undefined,
    price: { input: 0.5514, output: 1.875 },
  },
  {
    id: "deepseek-v4.1-flash",
    context: undefined,
    supportsReasoning: true,
    alwaysReasons: false,
    efforts: undefined,
    price: { input: 0.0441, output: 0.1764 },
  },
] as const;

const IMAGE_MODEL_IDS = ["seedream-5.5", "gpt-image-2.6", "nano-banana-3"] as const;

test.after(() => {
  resetDbInstance();
});

test("lxmone is registered as an opt-in OpenAI-compatible API-key gateway", () => {
  const catalogEntry = (APIKEY_PROVIDERS as Record<string, unknown>).lxmone as
    | {
        id: string;
        alias: string;
        name: string;
        website: string;
        serviceKinds: readonly string[];
        hasFree?: boolean;
        passthroughModels?: boolean;
      }
    | undefined;

  assert.equal(REGISTRY.lxmone, lxmoneProvider);
  assert.equal(catalogEntry?.id, "lxmone");
  assert.equal(catalogEntry?.alias, "lxmone");
  assert.equal(catalogEntry?.name, "lxmone.xyz");
  assert.equal(catalogEntry?.website, "https://lxmone.xyz");
  assert.deepEqual(catalogEntry?.serviceKinds, ["llm"]);
  assert.deepEqual(getRegistryMediaKinds("lxmone"), ["image"]);
  assert.equal(catalogEntry?.passthroughModels, true);
  assert.equal(Object.hasOwn(catalogEntry ?? {}, "hasFree"), false);
  assert.equal(AGGREGATOR_PROVIDER_IDS.has("lxmone"), true);
  assert.equal(IMAGE_ONLY_PROVIDER_IDS.has("lxmone"), false);
  assert.equal(PROVIDER_ENDPOINTS.lxmone, `${API_ROOT}/chat/completions`);

  assert.equal(Object.hasOwn(FREE_TIER_BUDGETS, "lxmone"), false);
  assert.equal(
    FREE_MODEL_BUDGETS.some(({ provider }) => provider === "lxmone"),
    false
  );

  assert.equal(lxmoneProvider.format, "openai");
  assert.equal(lxmoneProvider.executor, "default");
  assert.equal(lxmoneProvider.authType, "apikey");
  assert.equal(lxmoneProvider.authHeader, "bearer");
  assert.equal(lxmoneProvider.baseUrl, `${API_ROOT}/chat/completions`);
  assert.equal(lxmoneProvider.modelsUrl, `${API_ROOT}/models`);
  assert.equal(lxmoneProvider.responsesBaseUrl, undefined);
  assert.equal(lxmoneProvider.passthroughModels, true);
  assert.equal(providerEnvApiKeyName("lxmone"), "LXMONE_API_KEY");

  assert.deepEqual(
    Object.keys(ALIAS_TO_PROVIDER_ID).filter((alias) => ALIAS_TO_PROVIDER_ID[alias] === "lxmone"),
    ["lxmone"]
  );
});

test("lxmone seeds live chat models behind the provider prefix without hijacking bare ids", async () => {
  assert.deepEqual(
    getProviderModels("lxmone").map((model) => model.id),
    CHAT_MODELS.map((model) => model.id)
  );

  for (const expected of CHAT_MODELS) {
    const model = lxmoneProvider.models.find((entry) => entry.id === expected.id);
    assert.ok(model, expected.id);
    assert.equal(model.requiresProviderPrefix, true, `${expected.id} requiresProviderPrefix`);
    assert.equal(model.contextLength, expected.context, `${expected.id} contextLength`);
    assert.equal(model.supportsReasoning, expected.supportsReasoning, `${expected.id} reasoning`);
    assert.equal(model.alwaysReasons === true, expected.alwaysReasons, `${expected.id} always`);
    assert.deepEqual(model.supportedThinkingEfforts, expected.efforts, `${expected.id} efforts`);

    const bare = await getModelInfoCore(expected.id, null);
    assert.notEqual(bare.provider, "lxmone", `bare ${expected.id} must not infer lxmone`);
  }

  assert.deepEqual(parseModel("lxmone/gpt-6.2-sol"), {
    provider: "lxmone",
    providerAlias: "lxmone",
    model: "gpt-6.2-sol",
    isAlias: false,
    extendedContext: false,
  });
  assert.equal(parseModel("lxmone/gemini-4-hydrogen").model, "gemini-4-hydrogen");
  assert.equal(isValidModel("lxmone", "gpt-6.2-sol"), true);
  assert.equal(isValidModel("lxmone", "model-discovered-via-live-endpoint"), true);
});

test("lxmone clamps reasoning_effort to documented values on always-reasoning models", () => {
  const effortFor = (model: string, effort: string) =>
    (
      sanitizeReasoningEffortForProvider({ reasoning_effort: effort }, "lxmone", model) as {
        reasoning_effort?: string;
      }
    ).reasoning_effort;

  for (const id of ["gpt-6.2-sol", "gemini-4-hydrogen"]) {
    assert.equal(effortFor(id, "none"), "low", `${id} clamps none -> low`);
    assert.equal(effortFor(id, "medium"), "medium", `${id} accepts medium`);
    assert.equal(effortFor(id, "xhigh"), "xhigh", `${id} accepts xhigh`);
  }
});

test("lxmone prices every seeded chat model per token in USD", () => {
  for (const expected of CHAT_MODELS) {
    assert.deepEqual(getPricingForModel("lxmone", expected.id), expected.price, expected.id);
  }

  // 1,000,000 input + 500,000 output tokens on gpt-6.2-sol:
  // $0.0441 + 0.5 * $0.2207 = $0.15445.
  const cost = computeCostFromPricing(getPricingForModel("lxmone", "gpt-6.2-sol"), {
    prompt_tokens: 1_000_000,
    completion_tokens: 500_000,
  });
  assert.ok(Math.abs(cost - 0.15445) < 1e-12, String(cost));
});

test("lxmone registers live OpenAI-compatible image models last without hijacking bare ids", () => {
  const provider = IMAGE_PROVIDERS.lxmone;
  assert.equal(provider, LXMONE_IMAGE_PROVIDER);
  assert.equal(provider.baseUrl, `${API_ROOT}/images/generations`);
  assert.equal(provider.authType, "apikey");
  assert.equal(provider.authHeader, "bearer");
  assert.equal(provider.format, "openai");
  assert.equal(provider.alias, "lxmone");
  assert.deepEqual(
    provider.models.map((m) => m.id),
    [...IMAGE_MODEL_IDS]
  );

  for (const id of IMAGE_MODEL_IDS) {
    assert.deepEqual(parseImageModel(`lxmone/${id}`), {
      provider: "lxmone",
      model: id,
    });
    assert.deepEqual(
      getImageModelEntry(`lxmone/${id}`)?.inputModalities,
      ["text"],
      `${id} must truthfully advertise text-only input for the generic OpenAI image path`
    );
    const chatIds = new Set(lxmoneProvider.models.map((m) => m.id));
    assert.equal(chatIds.has(id), false, `${id} must stay out of the chat registry`);
  }

  const keys = Object.keys(IMAGE_PROVIDERS);
  assert.equal(keys[keys.length - 1], "lxmone", "lxmone must be appended last in IMAGE_PROVIDERS");
  for (const id of IMAGE_MODEL_IDS) {
    const earlierOwners = keys.filter(
      (providerId) =>
        providerId !== "lxmone" &&
        IMAGE_PROVIDERS[providerId].authHeader !== "cookie" &&
        IMAGE_PROVIDERS[providerId].models.some(
          (model) => model.id === id || model.catalogId === id
        )
    );
    if (earlierOwners.length > 0) {
      assert.equal(
        parseImageModel(id).provider,
        earlierOwners[0],
        `bare image id ${id} must keep resolving to ${earlierOwners[0]}`
      );
    }
  }
});

test("lxmone chat requests go to /v1/chat/completions with a Bearer key", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ choices: [] })
  );
  const executor = await getExecutor("lxmone");
  assert.ok(executor instanceof DefaultExecutor);

  const result = await executor.execute({
    model: "gpt-6.2-sol",
    body: {
      model: "gpt-6.2-sol",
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
  assert.equal(JSON.parse(String(init?.body)).model, "gpt-6.2-sol");
});

test("lxmone image requests go to /v1/images/generations as a single Bearer POST", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ created: 1, data: [{ url: "https://cdn.example.invalid/out.png" }] })
  );

  const result = await handleImageGeneration({
    body: { model: "lxmone/nano-banana-3", prompt: "minimal studio product photo" },
    credentials: { apiKey: TEST_CREDENTIAL },
    log: null,
  });
  assert.equal(result.success, true);
  assert.equal(fetchMock.mock.calls.length, 1);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), `${API_ROOT}/images/generations`);
  assert.equal(init?.method, "POST");
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${TEST_CREDENTIAL}`);
  assert.equal(JSON.parse(String(init?.body)).model, "nano-banana-3");
});

test("lxmone key validation and model discovery use the authenticated /v1/models endpoint", async (t) => {
  const responses = [
    new Response(
      JSON.stringify({
        code: "API_KEY_REQUIRED",
        message: "API key is required in Authorization header (Bearer scheme)",
      }),
      { status: 401 }
    ),
    Response.json({
      object: "list",
      data: [{ id: "gpt-6.2-sol", object: "model", owned_by: "lxmone" }],
    }),
  ];
  let index = 0;
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    responses[index++].clone()
  );

  const invalid = await validateProviderApiKey({ provider: "lxmone", apiKey: "bad-key" });
  assert.equal(invalid.valid, false);
  assert.equal(String(fetchMock.mock.calls[0].arguments[0]), `${API_ROOT}/models`);

  const valid = await validateProviderApiKey({ provider: "lxmone", apiKey: TEST_CREDENTIAL });
  assert.equal(valid.valid, true);
  const [url, init] = fetchMock.mock.calls[1].arguments;
  assert.equal(String(url), `${API_ROOT}/models`);
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${TEST_CREDENTIAL}`);

  const discovery = deriveConfigFromRegistryModelsUrl("lxmone");
  assert.equal(discovery?.url, `${API_ROOT}/models`);
  assert.equal(discovery?.authHeader, "Authorization");
  assert.equal(discovery?.authPrefix, "Bearer ");
});

test("lxmone provenance cites public docs and catalog for the provider and every seeded model", () => {
  const provenance = parseProviderProvenance(
    JSON.parse(
      readFileSync(
        new URL("../../config/quality/provider-provenance.json", import.meta.url),
        "utf8"
      )
    )
  );
  const record = provenance.added.find((addition) => addition.providerId === "lxmone");
  assert.equal(record?.discoveredVia, "contributor-pr");
  assert.equal(record?.sourceUrl, DOCS_URL);

  assertProviderFactCoverage(provenance, "lxmone", [
    { scope: "provider", field: "baseUrl" },
    { scope: "provider", field: "modelsUrl" },
    { scope: "provider", field: "authType" },
    ...lxmoneProvider.models.flatMap((model) => [
      { scope: "model" as const, modelId: model.id, field: "id" as const },
      ...(model.contextLength === undefined
        ? []
        : [{ scope: "model" as const, modelId: model.id, field: "contextWindow" as const }]),
      { scope: "model" as const, modelId: model.id, field: "capabilities" as const },
    ]),
    ...LXMONE_IMAGE_PROVIDER.models.map((model) => ({
      scope: "model" as const,
      modelId: model.id,
      field: "id" as const,
    })),
  ]);

  const evidence = provenance.factsByProvider.lxmone?.evidence ?? [];
  assert.ok(
    evidence.some((entry) => entry.sourceUrl === CATALOG_URL),
    "expected catalog evidence URL"
  );
});
