import assert from "node:assert/strict";
import test from "node:test";

import "../_setup/isolateDataDir.ts";
import { FREE_TIER_BUDGETS, FREE_TIER_TOS } from "../../open-sse/config/freeTierCatalog.ts";
import { OPENROUTER_QUANTIZATIONS } from "../../open-sse/config/openRouterRouting.ts";
import { getDefaultModel, getProviderModels } from "../../open-sse/config/providerModels.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { resolveAlternateFormat } from "../../open-sse/config/providers/alternateFormats.ts";
import { bf16Provider } from "../../open-sse/config/providers/registry/bf16/index.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import {
  getTargetFormat,
  shouldPreserveClaudeThinkingSignatures,
} from "../../open-sse/services/provider.ts";
import { ALIAS_TO_PROVIDER_ID } from "../../open-sse/services/providerAlias.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { PROVIDER_ENDPOINTS } from "../../src/shared/constants/config.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { AGGREGATOR_PROVIDER_IDS, APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";

const API_ROOT = "https://api.bf16.ai/v1";
const TEST_CREDENTIAL = ["sk", "bf16", "v1", "unit-test-placeholder"].join("-");
const SEED_IDS = [
  "bf16/auto",
  "bf16/auto:fast",
  "bf16/auto:coding",
  "bf16/auto:reasoning",
  "deepseek/deepseek-v4.1-flash-uncensored",
  "deepseek/deepseek-v4.1-flash-uncensored-fast",
  "moonshotai/kimi-k3.1-pro-uncensored",
  "qwen/qwen4-35b-a3b-uncensored",
  "zai-org/glm-5.3-flash-uncensored",
  "zai-org/glm-5.3-uncensored",
];

test("bf16.ai is registered as a prepaid OpenAI-compatible gateway without alias collisions", () => {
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
      }
    >
  ).bf16;

  assert.equal(REGISTRY.bf16, bf16Provider);
  assert.equal(catalogEntry?.id, "bf16");
  assert.equal(catalogEntry?.alias, "bf16");
  assert.equal(catalogEntry?.name, "bf16.ai");
  assert.equal(catalogEntry?.website, "https://bf16.ai");
  assert.equal(catalogEntry?.hasFree, false);
  assert.equal(catalogEntry?.passthroughModels, true);
  assert.equal(AGGREGATOR_PROVIDER_IDS.has("bf16"), true);
  assert.equal(PROVIDER_ENDPOINTS.bf16, `${API_ROOT}/chat/completions`);
  assert.equal(FREE_TIER_TOS.bf16, "ok");
  assert.equal(FREE_TIER_BUDGETS.bf16, undefined);

  assert.equal(bf16Provider.format, "openai");
  assert.equal(bf16Provider.executor, "default");
  assert.equal(bf16Provider.authType, "apikey");
  assert.equal(bf16Provider.authHeader, "bearer");
  assert.equal(bf16Provider.baseUrl, `${API_ROOT}/chat/completions`);
  assert.equal(bf16Provider.responsesBaseUrl, `${API_ROOT}/responses`);
  assert.equal(bf16Provider.modelsUrl, `${API_ROOT}/models`);
  assert.equal(bf16Provider.testKeyModelsUrl, `${API_ROOT}/me`);
  assert.equal(bf16Provider.defaultContextLength, 1_048_576);

  assert.deepEqual(
    Object.keys(ALIAS_TO_PROVIDER_ID).filter((alias) => ALIAS_TO_PROVIDER_ID[alias] === "bf16"),
    ["bf16"]
  );
  // OpenRouter's quantization enum keeps "bf16" independently of the bf16 provider ID.
  assert.equal(OPENROUTER_QUANTIZATIONS.includes("bf16"), true);
});

test("bf16.ai seeds its 10 live models with prefix-only routing and preserves passthrough", () => {
  const models = getProviderModels("bf16");
  assert.deepEqual(
    models.map((m) => m.id),
    SEED_IDS
  );
  assert.equal(getDefaultModel("bf16"), "bf16/auto");

  for (const model of bf16Provider.models) {
    assert.equal(model.requiresProviderPrefix, true, `${model.id} requires provider prefix`);
    assert.equal(model.contextLength, 1_048_576, `${model.id} contextLength`);
    assert.equal(model.maxOutputTokens, 131_072, `${model.id} maxOutputTokens`);
    assert.equal(model.toolCalling, true, `${model.id} toolCalling`);
    assert.equal(model.supportsReasoning, true, `${model.id} supportsReasoning`);
  }

  const glmFlagship = bf16Provider.models.find((m) => m.id === "zai-org/glm-5.3-uncensored");
  assert.equal(glmFlagship?.supportsVision, false);
  const qwen = bf16Provider.models.find((m) => m.id === "qwen/qwen4-35b-a3b-uncensored");
  assert.equal(qwen?.supportsVision, true);
  assert.equal(qwen?.maxOutputTokens, 131_072);

  assert.deepEqual(parseModel("bf16/deepseek/deepseek-v4.1-flash-uncensored"), {
    provider: "bf16",
    providerAlias: "bf16",
    model: "deepseek/deepseek-v4.1-flash-uncensored",
    isAlias: false,
    extendedContext: false,
  });
  assert.equal(parseModel("bf16/bf16/auto").model, "bf16/auto");
  assert.equal(parseModel("bf16/bf16/auto:coding").model, "bf16/auto:coding");
  assert.equal(isValidModel("bf16", "vendor/future-live-model"), true);
});

test("bf16.ai declares OpenAI Responses and Anthropic Messages alternate formats", () => {
  assert.equal(getTargetFormat("bf16", null), "openai");
  assert.equal(getTargetFormat("bf16", { targetFormat: "openai-responses" }), "openai-responses");
  assert.equal(getTargetFormat("bf16", { targetFormat: "claude" }), "claude");

  const responsesAlt = resolveAlternateFormat(bf16Provider, { targetFormat: "openai-responses" });
  assert.equal(responsesAlt?.baseUrl, `${API_ROOT}/responses`);
  assert.equal(responsesAlt?.authHeader, "bearer");

  const claudeAlt = resolveAlternateFormat(bf16Provider, { targetFormat: "claude" });
  assert.equal(claudeAlt?.baseUrl, `${API_ROOT}/messages`);
  assert.equal(claudeAlt?.authHeader, "x-api-key");
  assert.ok(claudeAlt?.headers?.["Anthropic-Version"]);
});

test("bf16.ai executes Chat Completions, Responses, and Anthropic alternate requests with expected headers", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ choices: [] })
  );
  const executor = await getExecutor("bf16");
  assert.ok(executor instanceof DefaultExecutor);

  const modelId = "deepseek/deepseek-v4.1-flash-uncensored";
  const chatResult = await executor.execute({
    model: modelId,
    body: { model: modelId, messages: [{ role: "user", content: "Hello" }] },
    stream: false,
    credentials: { apiKey: TEST_CREDENTIAL },
  });
  assert.equal(chatResult.response.status, 200);
  const [chatUrl, chatInit] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(chatUrl), `${API_ROOT}/chat/completions`);
  assert.equal(chatInit?.method, "POST");
  assert.equal(new Headers(chatInit?.headers).get("authorization"), `Bearer ${TEST_CREDENTIAL}`);
  assert.equal(JSON.parse(String(chatInit?.body)).model, modelId);

  const responsesResult = await executor.execute({
    model: modelId,
    body: { model: modelId, input: "Hello" },
    stream: false,
    credentials: {
      apiKey: TEST_CREDENTIAL,
      providerSpecificData: { targetFormat: "openai-responses" },
    },
  });
  assert.equal(responsesResult.response.status, 200);
  const [responsesUrl, responsesInit] = fetchMock.mock.calls[1].arguments;
  assert.equal(String(responsesUrl), `${API_ROOT}/responses`);
  assert.equal(
    new Headers(responsesInit?.headers).get("authorization"),
    `Bearer ${TEST_CREDENTIAL}`
  );

  const claudeResult = await executor.execute({
    model: modelId,
    body: { model: modelId, messages: [{ role: "user", content: "Hello" }], max_tokens: 16 },
    stream: false,
    credentials: {
      apiKey: TEST_CREDENTIAL,
      providerSpecificData: { targetFormat: "claude" },
    },
  });
  assert.equal(claudeResult.response.status, 200);
  const [claudeUrl, claudeInit] = fetchMock.mock.calls[2].arguments;
  assert.equal(String(claudeUrl), `${API_ROOT}/messages`);
  assert.equal(new Headers(claudeInit?.headers).get("x-api-key"), TEST_CREDENTIAL);
  assert.ok(new Headers(claudeInit?.headers).get("anthropic-version"));
});

test("bf16.ai API key validation probes the authenticated GET /v1/me endpoint", async (t) => {
  const responses = [
    new Response(JSON.stringify({ error: { code: "invalid_api_key" } }), { status: 401 }),
    Response.json({ plan: "tier1" }, { status: 200 }),
  ];
  let idx = 0;
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    responses[idx++].clone()
  );

  const invalid = await validateProviderApiKey({
    provider: "bf16",
    apiKey: "bad-key",
  });
  assert.equal(invalid.valid, false);
  const [firstUrl] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(firstUrl), `${API_ROOT}/me`);

  const valid = await validateProviderApiKey({
    provider: "bf16",
    apiKey: TEST_CREDENTIAL,
  });
  assert.equal(valid.valid, true);
  const [secondUrl, secondInit] = fetchMock.mock.calls[1].arguments;
  assert.equal(String(secondUrl), `${API_ROOT}/me`);
  assert.equal(new Headers(secondInit?.headers).get("authorization"), `Bearer ${TEST_CREDENTIAL}`);
});

test("bf16.ai preserves signed thinking blocks only when the native Claude alternate is selected", () => {
  assert.equal(shouldPreserveClaudeThinkingSignatures("bf16", null), false);
  assert.equal(
    shouldPreserveClaudeThinkingSignatures("bf16", { targetFormat: "openai-responses" }),
    false
  );
  assert.equal(shouldPreserveClaudeThinkingSignatures("bf16", { targetFormat: "claude" }), true);

  const modelId = "deepseek/deepseek-v4.1-flash-uncensored";
  const requestBody = {
    model: modelId,
    max_tokens: 1024,
    thinking: { type: "enabled", budget_tokens: 512 },
    messages: [
      { role: "user", content: "Run tool 1" },
      {
        role: "assistant",
        content: [
          {
            type: "thinking",
            thinking: "older turn reasoning",
            signature: "hmac-bf16-turn-1",
          },
          { type: "tool_use", id: "toolu_1", name: "lookup", input: { q: "a" } },
        ],
      },
      {
        role: "user",
        content: [{ type: "tool_result", tool_use_id: "toolu_1", content: "result 1" }],
      },
      {
        role: "assistant",
        content: [
          {
            type: "thinking",
            thinking: "latest turn reasoning",
            signature: "hmac-bf16-turn-2",
          },
          { type: "tool_use", id: "toolu_2", name: "lookup", input: { q: "b" } },
        ],
      },
      {
        role: "user",
        content: [{ type: "tool_result", tool_use_id: "toolu_2", content: "result 2" }],
      },
    ],
  };

  const translated = translateRequest(
    "claude",
    "claude",
    modelId,
    structuredClone(requestBody),
    false,
    { apiKey: TEST_CREDENTIAL, providerSpecificData: { targetFormat: "claude" } },
    "bf16"
  ) as {
    messages: Array<{ role: string; content: Array<Record<string, unknown>> }>;
  };

  const olderThinking = translated.messages[1].content[0];
  const latestThinking = translated.messages[3].content[0];
  assert.equal(olderThinking.type, "thinking");
  assert.equal(olderThinking.thinking, "older turn reasoning");
  assert.equal(olderThinking.signature, "hmac-bf16-turn-1");
  assert.equal(latestThinking.type, "thinking");
  assert.equal(latestThinking.thinking, "latest turn reasoning");
  assert.equal(latestThinking.signature, "hmac-bf16-turn-2");

  // Without selecting the bf16 claude alternate, non-Anthropic signature stripping still applies.
  const withoutAlternate = translateRequest(
    "claude",
    "claude",
    modelId,
    structuredClone(requestBody),
    false,
    { apiKey: TEST_CREDENTIAL },
    "bf16"
  ) as {
    messages: Array<{ role: string; content: Array<Record<string, unknown>> }>;
  };
  assert.equal("signature" in withoutAlternate.messages[3].content[0], false);
});
