import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { getModelsByProviderId, isValidModel } from "../../src/shared/constants/models.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";

const CHAT_OPENAI_COMPAT_PROVIDER_IDS = [
  "deepinfra",
  "vercel-ai-gateway",
  "qianfan",
  "lambda-ai",
  "runcrate",
  "sambanova",
  "nscale",
  "ovhcloud",
  "baseten",
  "publicai",
  "kimi",
  "meta-llama",
  "v0-vercel",
  "morph",
  "featherless-ai",
  "friendliai",
  "llamagate",
  "heroku",
  "galadriel",
  "databricks",
  "snowflake",
  "wandb",
  "volcengine",
  "ai21",
  "gigachat",
  "venice",
  "codestral",
  "upstage",
  "maritalk",
  "xiaomi-mimo",
  "inference-net",
  "hetzner",
  "cerebrium",
  "grokified",
  "nanogpt",
  "apmix",
  "predibase",
  "bytez",
  "reka",
  "byteplus",
  "orcarouter",
  "trustedrouter",
  "typhoon",
  "inception",
  "sarvam",
  "writer",
  "plamo",
  "clova-studio",
  "internlm",
  "ant-ling",
  "ashna",
  "gapgpt",
  "hooshyar",
];

test("chat-openai-compat providers are registered across provider metadata, registry and local catalog", () => {
  for (const providerId of CHAT_OPENAI_COMPAT_PROVIDER_IDS) {
    assert.ok(APIKEY_PROVIDERS[providerId], `${providerId} missing from APIKEY_PROVIDERS`);
    assert.ok(REGISTRY[providerId], `${providerId} missing from REGISTRY`);

    const models = getModelsByProviderId(providerId);
    assert.ok(Array.isArray(models), `${providerId} models must be an array`);
    assert.ok(models.length > 0, `${providerId} models must not be empty`);
  }
});

test("orcarouter models keep the orcarouter/ namespace prefix and enable passthrough", () => {
  const modelIds = REGISTRY.orcarouter.models.map((model) => model.id);

  // OrcaRouter's distributor matches channels by the namespaced id, so a bare
  // "auto" returns 503 "No available channel" — the router id must stay prefixed.
  assert.ok(modelIds.includes("orcarouter/auto"), "expected namespaced orcarouter/auto");
  assert.equal(modelIds.includes("auto"), false, "bare 'auto' would 503 upstream");

  // Pinned vendor models also carry their upstream namespace.
  assert.ok(modelIds.includes("anthropic/claude-opus-4.8"));

  // The 150+ catalog beyond the curated flagship list is reachable via passthrough.
  assert.equal(APIKEY_PROVIDERS.orcarouter.passthroughModels, true);
  assert.equal(isValidModel("orcarouter", "vendor/unlisted-model"), true);
  assert.equal(isValidModel("unknown-provider", "vendor/unlisted-model"), false);
});

test("upstage chat catalog does not include non-chat specialty models", () => {
  const modelIds = REGISTRY.upstage.models.map((model) => model.id);

  assert.ok(modelIds.includes("solar-pro3"));
  assert.ok(modelIds.includes("solar-mini"));
  assert.equal(modelIds.includes("document-parse"), false);
  assert.equal(modelIds.includes("embedding-query"), false);
  assert.equal(modelIds.includes("embedding-passage"), false);
});

test("CoreWeave keeps the wandb provider ID and namespaced model IDs", () => {
  const provider = APIKEY_PROVIDERS.wandb;
  assert.equal(provider.name, "CoreWeave Serverless Inference");
  assert.equal(provider.alias, "wandb");
  assert.equal(REGISTRY.wandb.baseUrl, "https://api.inference.wandb.ai/v1/chat/completions");
  const en = JSON.parse(readFileSync("src/i18n/messages/en.json", "utf8"));
  assert.equal(en.providers.onboardingProviderDescriptions.wandb, provider.apiHint);
});

test("CoreWeave keeps the original model IDs available for offline routing", () => {
  const ids = getModelsByProviderId("wandb").map((model) => model.id);
  assert.ok(ids.includes("openai/gpt-oss-120b"));
  assert.ok(ids.includes("Qwen/Qwen3-Coder-480B-A35B-Instruct"));
  assert.ok(ids.includes("deepseek-ai/DeepSeek-V3.1"));
  assert.ok(ids.every((id) => id.includes("/")));
});
