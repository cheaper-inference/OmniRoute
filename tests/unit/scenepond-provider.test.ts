import assert from "node:assert/strict";
import test from "node:test";

import { scenepondProvider } from "../../open-sse/config/providers/registry/scenepond/index.ts";
import { DEFAULT_PRICING_INFERENCE } from "../../src/shared/constants/pricing/inference-hosts.ts";

test("scenepond registry entry exposes canonical /v1 endpoint and prefixed seed models", () => {
  assert.equal(scenepondProvider.id, "scenepond");
  assert.equal(scenepondProvider.alias, "scenepond");
  assert.equal(scenepondProvider.format, "openai");
  assert.equal(scenepondProvider.authType, "apikey");
  assert.equal(scenepondProvider.authHeader, "bearer");
  assert.equal(scenepondProvider.baseUrl, "https://open.scenepond.ai/v1/chat/completions");
  assert.equal(scenepondProvider.modelsUrl, "https://open.scenepond.ai/v1/models");
  assert.equal(scenepondProvider.passthroughModels, true);
  assert.ok(scenepondProvider.models.length >= 6);
  for (const model of scenepondProvider.models) {
    assert.equal(model.requiresProviderPrefix, true, model.id);
    assert.ok(
      Object.hasOwn(DEFAULT_PRICING_INFERENCE.scenepond, model.id),
      `missing pricing for ${model.id}`
    );
  }
});
