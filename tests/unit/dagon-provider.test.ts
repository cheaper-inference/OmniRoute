import assert from "node:assert/strict";
import test from "node:test";

import { getRegistryEntry } from "../../open-sse/config/providerRegistry.ts";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import { getExecutor } from "../../open-sse/executors/index.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { getTargetFormat } from "../../open-sse/services/provider.ts";
import { GET as discoverModels } from "../../src/app/api/providers/[id]/models/route.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { createProviderConnection } from "../../src/lib/db/providers.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import {
  AGGREGATOR_PROVIDER_IDS,
  APIKEY_PROVIDERS,
  getProviderByAlias,
} from "../../src/shared/constants/providers.ts";

const PROVIDER = "dagon";
const API_KEY = "unit-test-key";
const MODELS_URL = "https://inference.dagon.so/v1/models";
const KEY_CHECK_URL = "https://inference.dagon.so/v1/key";
const CHAT_URL = "https://inference.dagon.so/v1/chat/completions";
const RESPONSES_URL = "https://inference.dagon.so/v1/responses";
const MESSAGES_URL = "https://inference.dagon.so/v1/messages";
const LIVE_MODEL = "newly-listed-model";

test.after(() => resetDbInstance());

test("Dagon Inference is an OpenAI-compatible gateway with a prefixed offline catalog", () => {
  const entry = getRegistryEntry(PROVIDER);
  assert.ok(entry, "Dagon Inference must be registered");
  assert.equal(entry.format, "openai");
  assert.equal(entry.executor, "default");
  assert.equal(entry.authType, "apikey");
  assert.equal(entry.authHeader, "bearer");
  assert.equal(entry.baseUrl, CHAT_URL);
  assert.equal(entry.modelsUrl, MODELS_URL);
  assert.equal(entry.testKeyModelsUrl, KEY_CHECK_URL);
  assert.equal(entry.responsesBaseUrl, RESPONSES_URL);
  assert.equal(entry.passthroughModels, true);
  assert.deepEqual(
    entry.models.map(({ id }) => id),
    [
      "abliterated-model",
      "abliterated-model-large-flash",
      "abliterated-model-large-v2",
      "glm-5.3-abliterated",
      "glm-5.3-flash-abliterated",
      "deepseek-v4.1-flash-abliterated",
      "deepseek-v4.1-flash-fast",
      "minimax-m3.1-flash",
      "kimi-k3.1-pro",
      "glm-5.3-flash",
      "kimi-k3.1-pro-abliterated",
      "hy4",
      "deepseek-v4.1-flash",
      "arcium-blackthorn/qwen3.8-27b-bllm",
      "inkling-2-mini-uncensored",
    ]
  );
  for (const model of entry.models) {
    assert.equal(model.requiresProviderPrefix, true, `${model.id} must require the prefix`);
    assert.ok(model.contextLength && model.contextLength > 0, `${model.id} needs a context`);
    assert.ok(model.maxOutputTokens && model.maxOutputTokens > 0, `${model.id} needs a cap`);
  }
  const small = entry.models.find(({ id }) => id === "arcium-blackthorn/qwen3.8-27b-bllm");
  assert.equal(small?.contextLength, 32768);
  assert.equal(small?.maxOutputTokens, 32768);

  const meta = APIKEY_PROVIDERS[PROVIDER];
  assert.equal(meta?.id, PROVIDER);
  assert.equal(meta?.website, "https://inference.dagon.so");
  assert.equal(AGGREGATOR_PROVIDER_IDS.has(PROVIDER), true);
  assert.equal(getProviderByAlias("dagon")?.id, PROVIDER);
  assert.equal(isValidModel(PROVIDER, LIVE_MODEL), true);
});

test("Dagon Inference declares Anthropic Messages and Responses as alternates", () => {
  assert.equal(getTargetFormat(PROVIDER, null), "openai");
  assert.equal(getTargetFormat(PROVIDER, { targetFormat: "claude" }), "claude");
  assert.equal(getTargetFormat(PROVIDER, { targetFormat: "openai-responses" }), "openai-responses");

  const executor = new DefaultExecutor(PROVIDER);
  const anthropic = { apiKey: API_KEY, providerSpecificData: { targetFormat: "claude" } } as never;
  assert.equal(executor.buildUrl("hy4", true, 0, anthropic), MESSAGES_URL);
  const anthropicHeaders = executor.buildHeaders(anthropic, true);
  assert.equal(anthropicHeaders["x-api-key"], API_KEY);
  assert.equal(typeof anthropicHeaders["Anthropic-Version"], "string");

  const responses = {
    apiKey: API_KEY,
    providerSpecificData: { targetFormat: "openai-responses" },
  } as never;
  assert.equal(executor.buildUrl("hy4", true, 0, responses), RESPONSES_URL);
  assert.equal(executor.buildHeaders(responses, true).Authorization, `Bearer ${API_KEY}`);
});

test("Dagon Inference discovers models from /v1/models with the bearer key", async (t) => {
  const connection = await createProviderConnection({
    provider: PROVIDER,
    authType: "apikey",
    name: "Dagon Inference test",
    apiKey: API_KEY,
    providerSpecificData: { autoFetchModels: true },
  });
  const connectionId = connection.id;
  assert.ok(typeof connectionId === "string");
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({
      object: "list",
      data: [
        {
          id: LIVE_MODEL,
          object: "model",
          owned_by: "dagon",
          context_length: 262144,
          max_output_tokens: 65536,
          input_modalities: ["text"],
          endpoints: ["/v1/chat/completions"],
        },
      ],
    })
  );

  const response = await discoverModels(
    new Request(`http://localhost/api/providers/${connectionId}/models?refresh=1`),
    { params: Promise.resolve({ id: connectionId }) }
  );
  assert.equal(response.status, 200);
  const catalog = (await response.json()) as { source: string; models: { id: string }[] };
  assert.equal(catalog.source, "api");
  assert.deepEqual(
    catalog.models.map(({ id }) => id),
    [LIVE_MODEL]
  );
  assert.equal(fetchMock.mock.callCount(), 1);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), MODELS_URL);
  assert.equal(init?.method, "GET");
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${API_KEY}`);
});

test("Dagon Inference validates keys with the authenticated GET /v1/key and rejects a 401", async (t) => {
  // Live behavior: /v1/models is public (200 for any or no key); /v1/key answers 200 with the
  // key's balance for a valid key and 401 otherwise.
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (url: Parameters<typeof fetch>[0], init?: RequestInit) => {
      if (String(url) === MODELS_URL) return Response.json({ object: "list", data: [] });
      if (String(url) !== KEY_CHECK_URL) return new Response(null, { status: 404 });
      return new Headers(init?.headers).get("authorization") === `Bearer ${API_KEY}`
        ? Response.json({ balance: 1 })
        : Response.json(
            { error: { code: "invalid_api_key", message: "Invalid API key." } },
            { status: 401 }
          );
    }
  );

  assert.deepEqual(await validateProviderApiKey({ provider: PROVIDER, apiKey: API_KEY }), {
    valid: true,
    error: null,
  });
  assert.deepEqual(await validateProviderApiKey({ provider: PROVIDER, apiKey: "invalid-key" }), {
    valid: false,
    error: "Invalid API key",
  });
  assert.deepEqual(
    fetchMock.mock.calls.map(({ arguments: [url, init] }) => [String(url), init?.method ?? "GET"]),
    [
      [KEY_CHECK_URL, "GET"],
      [KEY_CHECK_URL, "GET"],
    ]
  );
});

test("Dagon Inference sends the complete model ID to chat completions", async (t) => {
  const modelId = "arcium-blackthorn/qwen3.8-27b-bllm";
  const { provider, model } = parseModel(`${PROVIDER}/${modelId}`);
  assert.equal(provider, PROVIDER);
  assert.equal(model, modelId);

  const executor = await getExecutor(PROVIDER);
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ choices: [] })
  );
  const result = await executor.execute({
    model: modelId,
    body: { model: modelId, messages: [{ role: "user", content: "Hello" }] },
    stream: false,
    credentials: { apiKey: API_KEY },
  });
  assert.ok("response" in result);
  assert.equal(result.response.status, 200);
  assert.equal(fetchMock.mock.callCount(), 1);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), CHAT_URL);
  assert.equal(init?.method, "POST");
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${API_KEY}`);
  assert.equal(JSON.parse(String(init?.body)).model, modelId);
});
