import test from "node:test";
import assert from "node:assert/strict";

import { calculateCostDetailed } from "../../src/lib/usage/costCalculator.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { getRegistryEntry } from "../../open-sse/config/providerRegistry.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import { getTargetFormat } from "../../open-sse/services/provider.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { initState, translateRequest, translateResponse } from "../../open-sse/translator/index.ts";
import { GET as discoverModels } from "../../src/app/api/providers/[id]/models/route.ts";
import { POST as syncModels } from "../../src/app/api/providers/[id]/sync-models/route.ts";
import { getSyncedAvailableModelsForConnection } from "../../src/lib/db/models.ts";
import { createProviderConnection, updateProviderConnection } from "../../src/lib/db/providers.ts";
import { buildModelSyncInternalHeaders } from "../../src/shared/services/modelSyncScheduler.ts";
import { getModelInfo } from "../../src/sse/services/model.ts";
import { sparkrayProvider } from "../../open-sse/config/providers/registry/sparkray/index.ts";

// Source: https://sparkray.ai/api/agent and https://sparkray.ai/models/claude-sonnet-5-6
// (USD per 1M tokens, checked 2026-12-26).
const SONNET_INPUT = 1.6;
const SONNET_OUTPUT = 8;
const SONNET_CACHED = 0.08;

// The pricing lookup opens the SQLite singleton; close it so the runner can exit.
test.after(resetDbInstance);

function near(actual: number, expected: number) {
  assert.ok(Math.abs(actual - expected) < 1e-10, `expected ${expected}, got ${actual}`);
}

test("sparkray registry entry exposes OpenAI-compatible config and seed models", () => {
  assert.equal(getRegistryEntry("sparkray")?.id, "sparkray");
  assert.equal(sparkrayProvider.id, "sparkray");
  assert.equal(sparkrayProvider.baseUrl, "https://api.sparkray.ai/v1/chat/completions");
  assert.equal(sparkrayProvider.authType, "apikey");
  assert.equal(sparkrayProvider.authHeader, "bearer");
  assert.equal(sparkrayProvider.passthroughModels, true);
  const model = sparkrayProvider.models.find((m) => m.id === "anthropic/claude-sonnet-5.6/chat");
  assert.ok(model, "anthropic/claude-sonnet-5.6/chat missing from the registry seed");
  assert.equal(model.contextLength, 1000000);
  assert.equal(model.maxOutputTokens, 128000);
  assert.equal(model.toolCalling, true);
  assert.equal(model.supportsVision, true);
});

test("anthropic/claude-sonnet-5.6/chat has a nonzero base estimate, including published cache-read rate", async () => {
  const result = await calculateCostDetailed("sparkray", "anthropic/claude-sonnet-5.6/chat", {
    input: 100000,
    output: 10000,
  });
  assert.equal(result.priced, true);
  near(result.costUsd, 0.1 * SONNET_INPUT + 0.01 * SONNET_OUTPUT);

  const withCache = await calculateCostDetailed("sparkray", "anthropic/claude-sonnet-5.6/chat", {
    input: 100000,
    cacheRead: 50000,
    output: 10000,
  });
  assert.equal(withCache.priced, true);
  near(withCache.costUsd, 0.05 * SONNET_INPUT + 0.05 * SONNET_CACHED + 0.01 * SONNET_OUTPUT);
});

test("unknown sparkray models stay unpriced", async () => {
  const result = await calculateCostDetailed("sparkray", "sparkray/unknown-model-v0/chat", {
    input: 100000,
    output: 10000,
  });
  assert.equal(result.priced, false);
  assert.equal(result.costUsd, 0);
});

const modelId = "deepseek/v4.1-flash/chat";
const apiKey = "unit-test-only";

test("SparkRay translates a Messages request and streams the reply through the default executor", async (t) => {
  const model = await getModelInfo(`sparkray/${modelId}`);
  assert.equal(model.provider, "sparkray");
  assert.equal(model.model, modelId);
  const executor = await getExecutor(model.provider);
  assert.ok(executor instanceof DefaultExecutor);
  const target = getTargetFormat(model.provider);
  assert.equal(target, FORMATS.OPENAI);
  const body = translateRequest(
    FORMATS.CLAUDE,
    target,
    model.model,
    {
      model: model.model,
      messages: [{ role: "user", content: [{ type: "text", text: "Hello" }] }],
      max_tokens: 24,
    },
    true,
    null,
    model.provider
  );
  const chunk = {
    id: "chatcmpl-test",
    object: "chat.completion.chunk",
    model: modelId,
    choices: [{ index: 0, delta: { role: "assistant", content: "Hi there" }, finish_reason: null }],
  };
  const outbound = t.mock.method(
    globalThis,
    "fetch",
    async (..._args: Parameters<typeof fetch>) =>
      new Response(`data: ${JSON.stringify(chunk)}\n\ndata: [DONE]\n\n`, {
        headers: { "content-type": "text/event-stream" },
      })
  );
  const { response } = await executor.execute({
    model: model.model,
    body,
    stream: true,
    credentials: { apiKey },
  });
  assert.equal(response.status, 200);
  const [url, init] = outbound.mock.calls[0].arguments;
  assert.equal(String(url), "https://api.sparkray.ai/v1/chat/completions");
  assert.equal(init?.method, "POST");
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${apiKey}`);
  const sent = JSON.parse(String(init?.body));
  assert.equal(sent.model, modelId);
  assert.equal(sent.stream, true);
  assert.equal(sent.messages[0].role, "user");
  assert.equal(sent.messages[0].content, "Hello");
  const first = JSON.parse((await response.text()).split("\n")[0].slice("data: ".length));
  const events = translateResponse(target, FORMATS.CLAUDE, first, initState(FORMATS.CLAUDE));
  const text = events.find((event) => event.type === "content_block_delta");
  assert.deepEqual(text?.delta, { type: "text_delta", text: "Hi there" });
});

test("SparkRay preserves an upstream authentication error without retrying", async (t) => {
  const executor = await getExecutor("sparkray");
  assert.ok(executor instanceof DefaultExecutor);
  const error = { error: { message: "Invalid API key", type: "authentication_error" } };
  const upstream = t.mock.method(globalThis, "fetch", async () =>
    Response.json(error, { status: 401 })
  );
  const { response } = await executor.execute({
    model: modelId,
    body: { model: modelId, messages: [{ role: "user", content: "Hello" }] },
    stream: false,
    credentials: { apiKey },
  });
  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), error);
  assert.equal(upstream.mock.callCount(), 1);
});

test("SparkRay discovery is read-only and sync publishes only results from the current key", async (t) => {
  const connection = await createProviderConnection({
    provider: "sparkray",
    authType: "apikey",
    apiKey,
  });
  assert.ok(connection?.id);
  const id = String(connection.id);
  const url = `http://localhost/api/providers/${id}`;
  const saved = async () =>
    (await getSyncedAvailableModelsForConnection("sparkray", id)).map((row) => row.id);
  const sync = () =>
    syncModels(
      new Request(`${url}/sync-models`, {
        method: "POST",
        headers: buildModelSyncInternalHeaders(),
      }),
      { params: Promise.resolve({ id }) }
    );
  const refreshed = "anthropic/claude-sonnet-5.6/chat";
  const replacement = "rotated-unit-test";
  let rotate = false;
  t.mock.method(globalThis, "fetch", async (input: URL | Request | string, init?: RequestInit) => {
    const endpoint = new URL(input instanceof Request ? input.url : input);
    if (endpoint.pathname.includes("__readiness_probe__"))
      return new Response(null, { status: 404 });
    if (endpoint.pathname === `/api/providers/${id}/models`) {
      return discoverModels(new Request(endpoint, { headers: init?.headers }), { params: { id } });
    }
    assert.equal(endpoint.href, "https://api.sparkray.ai/v1/models");
    const auth = new Headers(init?.headers).get("authorization");
    if (rotate) {
      rotate = false;
      await updateProviderConnection(id, { apiKey: replacement });
    }
    assert.ok(auth === `Bearer ${apiKey}` || auth === `Bearer ${replacement}`);
    return Response.json({ data: [{ id: auth === `Bearer ${apiKey}` ? modelId : refreshed }] });
  });
  const response = await discoverModels(new Request(`${url}/models?refresh=true`), {
    params: { id },
  });
  assert.equal(response.status, 200);
  const catalog = await response.json();
  assert.equal(catalog.source, "api");
  assert.equal(catalog.models[0].id, modelId);
  assert.deepEqual(await saved(), []);
  rotate = true;
  assert.equal((await sync()).status, 409);
  assert.deepEqual(await saved(), []);
  assert.equal((await sync()).status, 200);
  assert.deepEqual(await saved(), [refreshed]);
});
