import assert from "node:assert/strict";
import test from "node:test";

import "../_setup/isolateDataDir.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { resolveAlternateFormat } from "../../open-sse/config/providers/alternateFormats.ts";
import { beatapiProvider } from "../../open-sse/config/providers/registry/beatapi/index.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import {
  getTargetFormat,
  shouldPreserveClaudeThinkingSignatures,
} from "../../open-sse/services/provider.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { PROVIDER_ENDPOINTS } from "../../src/shared/constants/config.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers/apikey/index.ts";
import { AGGREGATOR_PROVIDER_IDS } from "../../src/shared/constants/providers.ts";

const API_ROOT = "https://api.beatapi.io/v1";
const TEST_CREDENTIAL = ["sk", "beatapi", "unit", "test", "placeholder"].join("-");

test.after(() => resetDbInstance());

test("BeatAPI routes through the standard OpenAI endpoints and authenticates via /v1/tasks", () => {
  assert.equal(REGISTRY.beatapi, beatapiProvider);
  assert.equal(beatapiProvider.format, "openai");
  assert.equal(beatapiProvider.executor, "default");
  assert.equal(beatapiProvider.authType, "apikey");
  assert.equal(beatapiProvider.authHeader, "bearer");
  assert.equal(beatapiProvider.baseUrl, `${API_ROOT}/chat/completions`);
  assert.equal(beatapiProvider.responsesBaseUrl, `${API_ROOT}/responses`);
  assert.equal(beatapiProvider.modelsUrl, `${API_ROOT}/models`);
  assert.equal(beatapiProvider.testKeyModelsUrl, `${API_ROOT}/tasks?limit=1`);
  assert.equal(PROVIDER_ENDPOINTS.beatapi, beatapiProvider.baseUrl);
  assert.equal(APIKEY_PROVIDERS.beatapi.passthroughModels, true);
  assert.equal(AGGREGATOR_PROVIDER_IDS.has("beatapi"), true);
  assert.deepEqual(beatapiProvider.models, []);
});

test("BeatAPI declares OpenAI Responses and native Anthropic Messages alternate formats", () => {
  assert.equal(getTargetFormat("beatapi", null), "openai");
  assert.equal(
    getTargetFormat("beatapi", { targetFormat: "openai-responses" }),
    "openai-responses"
  );
  assert.equal(getTargetFormat("beatapi", { targetFormat: "claude" }), "claude");

  const responsesAlt = resolveAlternateFormat(beatapiProvider, {
    targetFormat: "openai-responses",
  });
  assert.equal(responsesAlt?.baseUrl, `${API_ROOT}/responses`);
  assert.equal(responsesAlt?.authHeader, "bearer");

  const claudeAlt = resolveAlternateFormat(beatapiProvider, { targetFormat: "claude" });
  assert.equal(claudeAlt?.baseUrl, `${API_ROOT}/messages`);
  assert.equal(claudeAlt?.authHeader, "x-api-key");
  assert.equal(claudeAlt?.preserveThinkingSignatures, true);
  assert.ok(claudeAlt?.headers?.["Anthropic-Version"]);
});

test("BeatAPI executes Chat Completions, Responses, and Anthropic Messages with expected headers", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ choices: [] })
  );
  const executor = await getExecutor("beatapi");
  assert.ok(executor instanceof DefaultExecutor);

  const chatResult = await executor.execute({
    model: "gpt-6.3-astra",
    body: { model: "gpt-6.3-astra", messages: [{ role: "user", content: "Hello" }] },
    stream: false,
    credentials: { apiKey: TEST_CREDENTIAL },
  });
  assert.equal(chatResult.response.status, 200);
  const [chatUrl, chatInit] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(chatUrl), `${API_ROOT}/chat/completions`);
  assert.equal(new Headers(chatInit?.headers).get("authorization"), `Bearer ${TEST_CREDENTIAL}`);

  const responsesResult = await executor.execute({
    model: "gpt-6.3-astra",
    body: { model: "gpt-6.3-astra", input: "Hello" },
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
    model: "claude-sonnet-5-5",
    body: {
      model: "claude-sonnet-5-5",
      messages: [{ role: "user", content: "Hello" }],
      max_tokens: 16,
    },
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

test("BeatAPI preserves signed Claude thinking blocks only on the native Anthropic alternate", () => {
  assert.equal(shouldPreserveClaudeThinkingSignatures("beatapi", null), false);
  assert.equal(
    shouldPreserveClaudeThinkingSignatures("beatapi", { targetFormat: "openai-responses" }),
    false
  );
  assert.equal(shouldPreserveClaudeThinkingSignatures("beatapi", { targetFormat: "claude" }), true);
});

test("BeatAPI API key validation probes authenticated GET /v1/tasks?limit=1", async (t) => {
  const responses = [
    new Response(JSON.stringify({ error: { code: "invalid_api_key" } }), { status: 401 }),
    Response.json({ object: "list", data: [] }, { status: 200 }),
  ];
  let idx = 0;
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    responses[idx++].clone()
  );

  const invalid = await validateProviderApiKey({
    provider: "beatapi",
    apiKey: "bad-key",
  });
  assert.equal(invalid.valid, false);
  assert.equal(String(fetchMock.mock.calls[0].arguments[0]), `${API_ROOT}/tasks?limit=1`);

  const valid = await validateProviderApiKey({
    provider: "beatapi",
    apiKey: TEST_CREDENTIAL,
  });
  assert.equal(valid.valid, true);
  assert.equal(String(fetchMock.mock.calls[1].arguments[0]), `${API_ROOT}/tasks?limit=1`);
  assert.equal(
    new Headers(fetchMock.mock.calls[1].arguments[1]?.headers).get("authorization"),
    `Bearer ${TEST_CREDENTIAL}`
  );
});
