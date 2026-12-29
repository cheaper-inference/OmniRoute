import assert from "node:assert/strict";
import test from "node:test";

import {
  AZURE_AI_DEFAULT_BASE_URL,
  buildAzureAiModelsUrl,
  detectAzureUrlFormat,
  normalizeAzureAiBaseUrl,
} from "../../open-sse/config/azureAi.ts";

test("Azure model discovery replaces only the terminal operation on a gateway path", () => {
  const base = "https://gateway.example/models/team/v1";
  for (const operation of ["chat/completions", "responses", "models"]) {
    assert.equal(buildAzureAiModelsUrl(` ${base}/${operation}/ `), `${base}/models`);
  }
});

test("Azure base paths complete the OpenAI prefix and preserve custom routes", () => {
  const host = "https://team.services.ai.azure.com";
  assert.equal(normalizeAzureAiBaseUrl(host + "/openai/"), host + "/openai/v1");
  assert.equal(normalizeAzureAiBaseUrl(host + "/custom/"), host + "/custom");
  assert.equal(normalizeAzureAiBaseUrl("https://gateway.example/v1"), "https://gateway.example/v1");
});

test("Azure defaults handle missing and whitespace-only addresses", () => {
  for (const value of [undefined, "  "]) {
    assert.equal(normalizeAzureAiBaseUrl(value), AZURE_AI_DEFAULT_BASE_URL);
  }
  assert.equal(detectAzureUrlFormat("  "), "foundry");
});

test("Azure format detection accepts a bare classic host and falls back on malformed input", () => {
  assert.equal(detectAzureUrlFormat(" team.openai.azure.com "), "classic");
  assert.equal(detectAzureUrlFormat("https://[invalid"), "foundry");
});
