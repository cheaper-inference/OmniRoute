import assert from "node:assert/strict";
import test from "node:test";

import { hengpanProvider } from "../../open-sse/config/providers/registry/hengpan/index.ts";

const { REGISTRY } = await import("../../open-sse/config/providerRegistry.ts");
const { DefaultExecutor, getExecutor } = await import("../../open-sse/executors/index.ts");
const { PROVIDER_ENDPOINTS } = await import("../../src/shared/constants/config.ts");
const { isValidModel } = await import("../../src/shared/constants/models.ts");
const { APIKEY_PROVIDERS } = await import("../../src/shared/constants/providers/apikey/index.ts");
const { AGGREGATOR_PROVIDER_IDS } = await import("../../src/shared/constants/providers.ts");
const { isNamedOpenAIStyleProvider } =
  await import("../../src/app/api/providers/[id]/models/discovery/providerSets.ts");
const { deriveConfigFromRegistryModelsUrl } =
  await import("../../src/app/api/providers/[id]/models/discoveryConfig.ts");
const { shouldFetchLiveModels } =
  await import("../../src/shared/components/modelSelectLiveProviders.ts");

const CHAT_URL = "https://www.hengpanmedia.com/gateway/v1/chat/completions";
const MODELS_URL = "https://www.hengpanmedia.com/gateway/v1/models";

test("Hengpan uses the OpenAI-compatible Chat Completions endpoint and Bearer key", () => {
  assert.equal(hengpanProvider.id, "hengpan");
  assert.equal(hengpanProvider.format, "openai");
  assert.equal(hengpanProvider.executor, "default");
  assert.equal(hengpanProvider.authType, "apikey");
  assert.equal(hengpanProvider.authHeader, "bearer");
  assert.equal(hengpanProvider.baseUrl, CHAT_URL);
  assert.equal(hengpanProvider.modelsUrl, MODELS_URL);
  assert.equal(hengpanProvider.passthroughModels, true);
});

test("Hengpan discovers the account-scoped model list with the user's key", () => {
  assert.deepEqual(hengpanProvider.models, []);
  assert.equal(isNamedOpenAIStyleProvider("hengpan"), true);
  const discovery = deriveConfigFromRegistryModelsUrl("hengpan");
  assert.ok(discovery);
  assert.equal(discovery.url, MODELS_URL);
  assert.equal(discovery.authHeader, "Authorization");
  assert.equal(discovery.authPrefix, "Bearer ");
  assert.deepEqual(discovery.parseResponse({ data: [{ id: "deepseek-v4-flash" }] }), [
    { id: "deepseek-v4-flash" },
  ]);
  assert.ok(String(APIKEY_PROVIDERS.hengpan?.apiHint).includes("/gateway/api/public-models"));
  assert.ok(String(APIKEY_PROVIDERS.hengpan?.apiHint).includes("/gateway/v1/models"));
});

test("Hengpan is registered in dashboard and routing contracts", async () => {
  assert.equal(REGISTRY.hengpan?.baseUrl, CHAT_URL);
  assert.equal(PROVIDER_ENDPOINTS.hengpan, CHAT_URL);
  assert.equal(APIKEY_PROVIDERS.hengpan?.id, "hengpan");
  assert.ok((await getExecutor("hengpan")) instanceof DefaultExecutor);
  assert.equal(isValidModel("hengpan", "live-account-model"), true);
  assert.equal(AGGREGATOR_PROVIDER_IDS.has("hengpan"), true);
  assert.equal(shouldFetchLiveModels("hengpan"), true);
});

test("Hengpan does not claim unverified capabilities or free service", () => {
  const metadata = APIKEY_PROVIDERS.hengpan as Record<string, unknown>;
  for (const key of ["hasFree", "supportsTools", "supportsVision", "capabilities"]) {
    assert.equal(metadata[key], undefined);
  }
});
