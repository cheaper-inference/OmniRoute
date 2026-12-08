import assert from "node:assert/strict";
import test from "node:test";

import "../_setup/isolateDataDir.ts";
import { getProviderModels } from "../../open-sse/config/providerModels.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { bharatcodeProvider } from "../../open-sse/config/providers/registry/bharatcode/index.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { ALIAS_TO_PROVIDER_ID } from "../../open-sse/services/providerAlias.ts";
import { PROVIDER_ENDPOINTS } from "../../src/shared/constants/config.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";

const API_ROOT = "https://bharatcode.ai/api/model/v1";

test("BharatCode registers as an API-key OpenAI-compatible gateway without alias collisions", () => {
  const catalogEntry = (
    APIKEY_PROVIDERS as Record<
      string,
      {
        id: string;
        alias: string;
        name: string;
        website: string;
        hasFree: boolean;
        passthroughModels: boolean;
        serviceKinds: string[];
      }
    >
  ).bharatcode;

  assert.equal(REGISTRY.bharatcode, bharatcodeProvider);
  assert.equal(catalogEntry?.id, "bharatcode");
  assert.equal(catalogEntry?.alias, "bharatcode");
  assert.equal(catalogEntry?.name, "BharatCode");
  assert.equal(catalogEntry?.website, "https://bharatcode.ai");
  assert.equal(catalogEntry?.hasFree, false);
  assert.equal(catalogEntry?.passthroughModels, true);
  assert.deepEqual(catalogEntry?.serviceKinds, ["llm"]);

  assert.equal(bharatcodeProvider.format, "openai");
  assert.equal(bharatcodeProvider.executor, "default");
  assert.equal(bharatcodeProvider.authType, "apikey");
  assert.equal(bharatcodeProvider.authHeader, "bearer");
  assert.equal(bharatcodeProvider.baseUrl, `${API_ROOT}/chat/completions`);
  assert.equal(bharatcodeProvider.modelsUrl, `${API_ROOT}/models`);
  assert.equal(PROVIDER_ENDPOINTS.bharatcode, `${API_ROOT}/chat/completions`);

  // The base URL must be the full chat path: the default executor uses it verbatim.
  assert.ok(bharatcodeProvider.baseUrl.endsWith("/chat/completions"));

  assert.deepEqual(
    Object.keys(ALIAS_TO_PROVIDER_ID).filter(
      (alias) => ALIAS_TO_PROVIDER_ID[alias] === "bharatcode"
    ),
    ["bharatcode"]
  );
});

test("BharatCode seeds only live models, prefix-gated, and keeps passthrough for discovery", () => {
  const models = getProviderModels("bharatcode");
  assert.deepEqual(models.map((m) => m.id).sort(), ["deepseek-v4.1-flash", "glm-5.3-flash"]);

  for (const model of bharatcodeProvider.models ?? []) {
    assert.equal(model.requiresProviderPrefix, true, `${model.id} requires provider prefix`);
    assert.equal(model.toolCalling, true, `${model.id} toolCalling`);
    assert.equal(model.supportsReasoning, true, `${model.id} supportsReasoning`);
    assert.equal(model.supportsVision, true, `${model.id} supportsVision`);
    assert.equal(model.maxOutputTokens, 32_000, `${model.id} maxOutputTokens`);
    assert.ok((model.contextLength ?? 0) >= 262_144, `${model.id} contextLength`);
  }

  const glm = bharatcodeProvider.models?.find((m) => m.id === "glm-5.3-flash");
  assert.equal(glm?.contextLength, 262_144);
  const deepseek = bharatcodeProvider.models?.find((m) => m.id === "deepseek-v4.1-flash");
  assert.equal(deepseek?.contextLength, 1_000_000);

  // qwen-3.8-27b answers HTTP 410 retired_model upstream; it must never come back as a seed.
  assert.equal(
    (bharatcodeProvider.models ?? []).some((m) => m.id === "qwen-3.8-27b"),
    false,
    "the retired qwen-3.8-27b id must not be seeded"
  );

  // passthroughModels short-circuits validation, so live-only ids still route.
  assert.equal(isValidModel("bharatcode", "vendor/future-live-model"), true);
});

test("BharatCode model ids parse under the provider prefix", () => {
  assert.deepEqual(parseModel("bharatcode/glm-5.3-flash"), {
    provider: "bharatcode",
    providerAlias: "bharatcode",
    model: "glm-5.3-flash",
    isAlias: false,
    extendedContext: false,
  });
  assert.equal(parseModel("bharatcode/deepseek-v4.1-flash").model, "deepseek-v4.1-flash");
});
