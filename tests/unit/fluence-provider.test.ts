import test from "node:test";
import assert from "node:assert/strict";

import { fluenceProvider } from "../../open-sse/config/providers/registry/fluence/index.ts";
import { REGISTRY } from "../../open-sse/config/providers/index.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";
import { NAMED_OPENAI_STYLE_PROVIDERS } from "../../src/app/api/providers/[id]/models/discovery/providerSets.ts";

// Source: GET https://api.fluence.cloud/v1/models (checked 2026-12-21).

test("fluence registry entry points at the OpenAI-compatible endpoint with bearer auth", () => {
  assert.equal(fluenceProvider.id, "fluence");
  assert.equal(fluenceProvider.baseUrl, "https://api.fluence.cloud/v1/chat/completions");
  assert.equal(fluenceProvider.format, "openai");
  assert.equal(fluenceProvider.authType, "apikey");
  assert.equal(fluenceProvider.authHeader, "bearer");
  assert.equal(fluenceProvider.passthroughModels, true);
});

test("fluence seed catalog lists models under their upstream ids", () => {
  const flash = fluenceProvider.models.find((m) => m.id === "deepseek/deepseek-v4.1-flash");
  assert.ok(flash, "deepseek/deepseek-v4.1-flash missing from the registry seed");
  assert.equal(flash.contextLength, 1048576);
  assert.equal(flash.maxOutputTokens, 384000);
  assert.equal(flash.toolCalling, true);
  const glm = fluenceProvider.models.find((m) => m.id === "z-ai/glm-5.3-flash");
  assert.ok(glm, "z-ai/glm-5.3-flash missing from the registry seed");
  assert.equal(glm.maxOutputTokens, 131072);
});

test("fluence is registered, shown as an API-key gateway and served from its live catalog", () => {
  assert.equal(REGISTRY.fluence, fluenceProvider);
  const gateway = APIKEY_PROVIDERS.fluence;
  assert.equal(gateway.name, "Fluence");
  assert.equal(gateway.website, "https://inference.fluence.cloud");
  assert.ok(NAMED_OPENAI_STYLE_PROVIDERS.has("fluence"));
});
