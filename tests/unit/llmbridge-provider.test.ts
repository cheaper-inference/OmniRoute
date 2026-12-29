import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-llmbridge-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { getRegistryEntry } = await import("../../open-sse/config/providerRegistry.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { parseModel } = await import("../../open-sse/services/model.ts");
const { GET: discoverModels } = await import("../../src/app/api/providers/[id]/models/route.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");
const { APIKEY_PROVIDERS, getProviderByAlias } =
  await import("../../src/shared/constants/providers.ts");

const PROVIDER = "llmbridge";
const API_KEY = "unit-test-key";
const MODELS_URL = "https://llmbridge.org/v1/models";
const CHAT_URL = "https://llmbridge.org/v1/chat/completions";

test.after(() => {
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("LLM Bridge registers a regular OpenAI-compatible API-key provider", () => {
  const entry = getRegistryEntry(PROVIDER);
  assert.ok(entry, "LLM Bridge must be registered");
  assert.equal(entry.format, "openai");
  assert.equal(entry.executor, "default");
  assert.equal(entry.authHeader, "bearer");
  assert.equal(entry.baseUrl, CHAT_URL);
  assert.equal(entry.modelsUrl, MODELS_URL);
  assert.equal(entry.passthroughModels, true);
  assert.ok(
    entry.models.some((model) => model.id === "z-ai/glm-5.3-flash" && model.requiresProviderPrefix)
  );
  assert.equal(APIKEY_PROVIDERS[PROVIDER]?.website, "https://llmbridge.org");
  assert.equal(APIKEY_PROVIDERS[PROVIDER]?.hasFree, false);
  assert.equal(getProviderByAlias(PROVIDER)?.id, PROVIDER);
});

test("LLM Bridge discovers account models using the documented bearer endpoint", async (t) => {
  const connection = await createProviderConnection({
    provider: PROVIDER,
    authType: "apikey",
    name: "LLM Bridge test",
    apiKey: API_KEY,
    providerSpecificData: { autoFetchModels: true },
  });
  const connectionId = connection.id;
  assert.ok(typeof connectionId === "string");
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (url: RequestInfo | URL, init?: RequestInit) => {
      assert.equal(String(url), MODELS_URL);
      assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${API_KEY}`);
      return Response.json({
        object: "list",
        data: [
          { id: "z-ai/glm-5.3-flash", object: "model" },
          { id: "vendor/account-model", object: "model" },
        ],
      });
    }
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
    ["z-ai/glm-5.3-flash", "vendor/account-model"]
  );
  assert.equal(fetchMock.mock.calls.length, 1);
});

test("LLM Bridge validates a user API key and rejects a 401", async (t) => {
  t.mock.method(globalThis, "fetch", async (url: RequestInfo | URL, init?: RequestInit) => {
    assert.equal(String(url), MODELS_URL);
    return new Headers(init?.headers).get("authorization") === `Bearer ${API_KEY}`
      ? Response.json({ object: "list", data: [] })
      : Response.json({ error: { code: "invalid_api_key" } }, { status: 401 });
  });
  const good = await validateProviderApiKey({ provider: PROVIDER, apiKey: API_KEY });
  assert.equal(good.valid, true);
  const bad = await validateProviderApiKey({ provider: PROVIDER, apiKey: "invalid-key" });
  assert.equal(bad.valid, false);
});

test("LLM Bridge preserves slash-qualified model IDs and sends streaming or ordinary chat", async (t) => {
  const modelId = "z-ai/glm-5.3-flash";
  const { provider, model } = parseModel(`${PROVIDER}/${modelId}`);
  assert.equal(provider, PROVIDER);
  assert.equal(model, modelId);
  assert.notEqual(parseModel(modelId).provider, PROVIDER);
  const executor = await getExecutor(PROVIDER);
  const sse =
    'data: {"choices":[{"delta":{"content":"Hello"}}]}\n\ndata: {"choices":[],"usage":{"prompt_tokens":2,"completion_tokens":1,"total_tokens":3}}\n\ndata: [DONE]\n\n';
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (url: RequestInfo | URL, init?: RequestInit) => {
      assert.equal(String(url), CHAT_URL);
      assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${API_KEY}`);
      const body = JSON.parse(String(init?.body));
      assert.equal(body.model, modelId);
      return body.stream
        ? new Response(sse, { headers: { "Content-Type": "text/event-stream" } })
        : Response.json({ choices: [{ message: { role: "assistant", content: "Hello" } }] });
    }
  );
  for (const stream of [false, true]) {
    const result = await executor.execute({
      model: modelId,
      body: { model: modelId, messages: [{ role: "user", content: "Hello" }], stream },
      stream,
      credentials: { apiKey: API_KEY },
    });
    assert.equal(result.response.status, 200);
    if (stream) assert.equal(await result.response.text(), sse);
    else
      assert.deepEqual(await result.response.json(), {
        choices: [{ message: { role: "assistant", content: "Hello" } }],
      });
  }
  assert.equal(fetchMock.mock.calls.length, 2);
});
