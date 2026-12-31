import test from "node:test";
import assert from "node:assert/strict";

import { builditomiProvider } from "../../open-sse/config/providers/registry/builditomi/index.ts";
import { REGISTRY } from "../../open-sse/config/providers/index.ts";
import { APIKEY_PROVIDERS_GATEWAYS } from "../../src/shared/constants/providers/apikey/gateways.ts";
import { NAMED_OPENAI_STYLE_PROVIDERS } from "../../src/app/api/providers/[id]/models/discovery/providerSets.ts";

test("builditomi registry entry is an OpenAI-compatible bearer provider", () => {
  assert.equal(REGISTRY.builditomi, builditomiProvider);
  assert.equal(builditomiProvider.baseUrl, "https://api.builditomi.com/v1/chat/completions");
  assert.equal(builditomiProvider.modelsUrl, "https://api.builditomi.com/v1/models");
  assert.equal(builditomiProvider.format, "openai");
  assert.equal(builditomiProvider.authType, "apikey");
  assert.equal(builditomiProvider.authHeader, "bearer");
});

test("builditomi seeds its current model with documented limits", () => {
  assert.equal(builditomiProvider.models.length, 1);
  const [model] = builditomiProvider.models;
  assert.equal(model.id, "arka-1.3-max");
  assert.equal(model.contextLength, 262144);
  assert.equal(model.maxOutputTokens, 65536);
  assert.equal(model.toolCalling, true);
  assert.equal(model.supportsVision, true);
});

test("builditomi seed ids do not shadow another provider", () => {
  const ids = new Set(builditomiProvider.models.map((m) => m.id));
  for (const [provider, entry] of Object.entries(REGISTRY)) {
    if (provider === "builditomi") continue;
    for (const model of entry.models ?? []) assert.equal(ids.has(model.id), false, provider);
  }
});

test("builditomi is listed as an API-key gateway with live model discovery", () => {
  const meta = APIKEY_PROVIDERS_GATEWAYS.builditomi;
  assert.equal(meta.id, "builditomi");
  assert.equal(meta.name, "BuildItOmi");
  assert.deepEqual(meta.serviceKinds, ["llm"]);
  assert.ok(NAMED_OPENAI_STYLE_PROVIDERS.has("builditomi"));
});
