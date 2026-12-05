import assert from "node:assert/strict";
import test from "node:test";

import { getRegistryEntry } from "../../open-sse/config/providerRegistry.ts";
import { getExecutor } from "../../open-sse/executors/index.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { GET as discoverModels } from "../../src/app/api/providers/[id]/models/route.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { createProviderConnection } from "../../src/lib/db/providers.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { getProviderByAlias } from "../../src/shared/constants/providers.ts";

const PROVIDER = "jembatanai";
const API_KEY = "unit-test-key";
const MODELS_URL = "https://freeai.jembatanai.com/v1/models";
const CHAT_URL = "https://freeai.jembatanai.com/v1/chat/completions";
const LIVE_MODEL = "vendor/account-only-model";

test.after(() => resetDbInstance());

test("JembatanAI exposes a namespaced offline catalog and accepts new model IDs", () => {
  const entry = getRegistryEntry(PROVIDER);
  assert.ok(entry, "JembatanAI must be registered");
  assert.equal(entry.format, "openai");
  assert.equal(entry.executor, "default");
  assert.equal(entry.authType, "apikey");
  assert.equal(entry.authHeader, "bearer");
  assert.equal(entry.modelsUrl, MODELS_URL);
  assert.equal("thinkingFormat" in entry, false);
  assert.deepEqual(
    entry.models.map(({ id }) => id),
    [
      "anthropic/claude-sonnet-5",
      "anthropic/claude-haiku-5.5",
      "openai/gpt-6-luna",
      "z-ai/glm-5.2",
      "deepseek/deepseek-v4.1-flash",
    ]
  );
  assert.equal(getProviderByAlias("jai")?.id, PROVIDER);
  assert.equal(isValidModel(PROVIDER, LIVE_MODEL), true);
});

test("JembatanAI discovers the account's catalog with its bearer key", async (t) => {
  const connection = await createProviderConnection({
    provider: PROVIDER,
    authType: "apikey",
    name: "JembatanAI test",
    apiKey: API_KEY,
    providerSpecificData: { autoFetchModels: true },
  });
  const connectionId = connection.id;
  assert.ok(typeof connectionId === "string");
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ data: [{ id: LIVE_MODEL }] })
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

test("JembatanAI validates keys with GET /v1/models and rejects a 401", async (t) => {
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (_url: Parameters<typeof fetch>[0], init?: RequestInit) =>
      new Headers(init?.headers).get("authorization") === `Bearer ${API_KEY}`
        ? Response.json({ data: [] })
        : new Response(null, { status: 401 })
  );

  assert.deepEqual(await validateProviderApiKey({ provider: PROVIDER, apiKey: API_KEY }), {
    valid: true,
    error: null,
  });
  assert.deepEqual(await validateProviderApiKey({ provider: "jai", apiKey: "invalid-key" }), {
    valid: false,
    error: "Invalid API key",
  });
  assert.deepEqual(
    fetchMock.mock.calls.map(({ arguments: [url, init] }) => [String(url), init?.method ?? "GET"]),
    [
      [MODELS_URL, "GET"],
      [MODELS_URL, "GET"],
    ]
  );
});

test("JembatanAI sends the complete vendor/model ID to chat completions", async (t) => {
  const modelId = "anthropic/claude-sonnet-5";
  for (const prefix of [PROVIDER, "jai"]) {
    const { provider, model } = parseModel(`${prefix}/${modelId}`);
    assert.equal(provider, PROVIDER);
    assert.equal(model, modelId);
  }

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
