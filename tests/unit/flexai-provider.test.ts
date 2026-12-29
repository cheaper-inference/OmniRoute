import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import "../_setup/isolateDataDir.ts";
import { getProviderModels } from "../../open-sse/config/providerModels.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { flexaiProvider } from "../../open-sse/config/providers/registry/flexai/index.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { ALIAS_TO_PROVIDER_ID } from "../../open-sse/services/providerAlias.ts";
import { deriveConfigFromRegistryModelsUrl } from "../../src/app/api/providers/[id]/models/discoveryConfig.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { AGGREGATOR_PROVIDER_IDS, APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";
import { parseProviderProvenance } from "../../scripts/quality/providerProvenance.ts";

const API_ROOT = "https://api.flex.ai/v1";
const TEST_CREDENTIAL = ["sk", "flexai", "unit-test-placeholder"].join("-");

test("FlexAI is registered as a paid OpenAI-compatible API-key provider", () => {
  const catalogEntry = (
    APIKEY_PROVIDERS as Record<
      string,
      {
        id: string;
        alias: string;
        name: string;
        website: string;
        serviceKinds: string[];
        hasFree?: boolean;
        freeNote?: string;
        passthroughModels?: boolean;
      }
    >
  ).flexai;

  assert.equal(REGISTRY.flexai, flexaiProvider);
  assert.equal(catalogEntry?.id, "flexai");
  assert.equal(catalogEntry?.alias, "flexai");
  assert.equal(catalogEntry?.name, "FlexAI");
  assert.equal(catalogEntry?.website, "https://flex.ai");
  assert.deepEqual(catalogEntry?.serviceKinds, [
    "llm",
    "embedding",
    "image",
    "video",
    "tts",
    "stt",
  ]);
  assert.equal(catalogEntry?.hasFree, false);
  assert.equal(catalogEntry?.freeNote, undefined);
  assert.equal(catalogEntry?.passthroughModels, true);
  assert.equal(AGGREGATOR_PROVIDER_IDS.has("flexai"), false);

  assert.equal(flexaiProvider.format, "openai");
  assert.equal(flexaiProvider.executor, "default");
  assert.equal(flexaiProvider.authType, "apikey");
  assert.equal(flexaiProvider.authHeader, "bearer");
  assert.equal(flexaiProvider.baseUrl, `${API_ROOT}/chat/completions`);
  assert.equal(flexaiProvider.modelsUrl, `${API_ROOT}/models`);
  assert.equal(flexaiProvider.passthroughModels, true);

  assert.deepEqual(
    Object.keys(ALIAS_TO_PROVIDER_ID).filter((alias) => ALIAS_TO_PROVIDER_ID[alias] === "flexai"),
    ["flexai"]
  );
});

test("FlexAI seeds its chat models behind the provider prefix and passes other ids through", () => {
  const ids = getProviderModels("flexai").map((model) => model.id);
  assert.ok(ids.length > 0);
  assert.equal(new Set(ids).size, ids.length, "seed ids must be unique");

  for (const model of flexaiProvider.models) {
    assert.equal(model.requiresProviderPrefix, true, `${model.id} requires the provider prefix`);
    assert.ok(Number.isInteger(model.contextLength) && model.contextLength > 0, model.id);
    assert.equal(model.toolCalling, true, `${model.id} toolCalling`);
  }

  assert.deepEqual(parseModel("flexai/GLM-5.2"), {
    provider: "flexai",
    providerAlias: "flexai",
    model: "GLM-5.2",
    isAlias: false,
    extendedContext: false,
  });
  assert.equal(isValidModel("flexai", "GLM-5.2"), true);
  assert.equal(isValidModel("flexai", "a-model-added-after-this-seed"), true);
});

test("FlexAI chat requests go to /v1/chat/completions with a Bearer key", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ choices: [] })
  );
  const executor = await getExecutor("flexai");
  assert.ok(executor instanceof DefaultExecutor);

  const result = await executor.execute({
    model: "GLM-5.2",
    body: { model: "GLM-5.2", messages: [{ role: "user", content: "Hello" }] },
    stream: false,
    credentials: { apiKey: TEST_CREDENTIAL },
  });
  assert.equal(result.response.status, 200);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), `${API_ROOT}/chat/completions`);
  assert.equal(init?.method, "POST");
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${TEST_CREDENTIAL}`);
  assert.equal(JSON.parse(String(init?.body)).model, "GLM-5.2");
});

test("FlexAI key validation and model discovery use the authenticated /v1/models list", async (t) => {
  const responses = [
    new Response(JSON.stringify({ error: { message: "Invalid API key" } }), { status: 401 }),
    Response.json({ object: "list", data: [{ id: "GLM-5.2", object: "model" }] }),
  ];
  let index = 0;
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    responses[index++].clone()
  );

  const invalid = await validateProviderApiKey({ provider: "flexai", apiKey: "bad-key" });
  assert.equal(invalid.valid, false);
  assert.equal(String(fetchMock.mock.calls[0].arguments[0]), `${API_ROOT}/models`);

  const valid = await validateProviderApiKey({ provider: "flexai", apiKey: TEST_CREDENTIAL });
  assert.equal(valid.valid, true);
  const [url, init] = fetchMock.mock.calls[1].arguments;
  assert.equal(String(url), `${API_ROOT}/models`);
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${TEST_CREDENTIAL}`);

  const discovery = deriveConfigFromRegistryModelsUrl("flexai");
  assert.equal(discovery?.url, `${API_ROOT}/models`);
  assert.equal(discovery?.authHeader, "Authorization");
  assert.equal(discovery?.authPrefix, "Bearer ");
});

test("FlexAI provenance cites its documentation and model listing", () => {
  const provenance = parseProviderProvenance(
    JSON.parse(
      readFileSync(
        new URL("../../config/quality/provider-provenance.json", import.meta.url),
        "utf8"
      )
    )
  );
  const record = provenance.added.find((addition) => addition.providerId === "flexai");
  assert.equal(record?.discoveredVia, "contributor-pr");
  assert.equal(record?.sourceUrl, "https://docs.flex.ai/inference-api/quickstart");

  const evidence = provenance.factsByProvider.flexai?.evidence ?? [];
  for (const field of ["baseUrl", "modelsUrl", "authType"]) {
    assert.ok(
      evidence.some((entry) => entry.fact.scope === "provider" && entry.fact.field === field),
      field
    );
  }
  for (const model of flexaiProvider.models) {
    for (const field of ["id", "contextWindow", "capabilities"]) {
      assert.ok(
        evidence.some(
          (entry) =>
            entry.fact.scope === "model" &&
            entry.fact.modelId === model.id &&
            entry.fact.field === field &&
            entry.sourceUrl === `${API_ROOT}/models`
        ),
        `${model.id}/${field}`
      );
    }
  }
});
