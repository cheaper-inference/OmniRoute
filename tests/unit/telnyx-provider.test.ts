import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-telnyx-"));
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

const PROVIDER = "telnyx";
const API_KEY = "unit-test-key";
const MODELS_URL = "https://api.telnyx.com/v2/ai/openai/models";
const CHAT_URL = "https://api.telnyx.com/v2/ai/openai/chat/completions";

test.after(() => {
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("Telnyx is an OpenAI-compatible API-key provider with a prefixed catalog", () => {
  const entry = getRegistryEntry(PROVIDER);
  assert.ok(entry, "Telnyx must be registered");
  assert.equal(entry.format, "openai");
  assert.equal(entry.executor, "default");
  assert.equal(entry.authHeader, "bearer");
  assert.equal(entry.baseUrl, CHAT_URL);
  assert.equal(entry.modelsUrl, MODELS_URL);
  assert.equal(entry.passthroughModels, true);
  for (const model of entry.models) {
    assert.equal(model.requiresProviderPrefix, true, `${model.id} must require the prefix`);
    assert.ok(model.contextLength && model.contextLength > 0, `${model.id} needs a context`);
  }
  assert.equal(APIKEY_PROVIDERS[PROVIDER]?.website, "https://telnyx.com");
  assert.equal(getProviderByAlias("telnyx")?.id, PROVIDER);
});

test("Telnyx discovery keeps hosted text models and drops the rest", async (t) => {
  const connection = await createProviderConnection({
    provider: PROVIDER,
    authType: "apikey",
    name: "Telnyx test",
    apiKey: API_KEY,
    providerSpecificData: { autoFetchModels: true },
  });
  const connectionId = connection.id;
  assert.ok(typeof connectionId === "string");
  const hosted = { owned_by: "Telnyx", context_length: 262144, is_vision_supported: true };
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({
      object: "list",
      data: [
        { id: "vendor/hosted", task: "text-generation", max_completion_tokens: 64000, ...hosted },
        { id: "vendor/hosted-t2t", task: "text-to-text", ...hosted },
        { id: "vendor/voice", task: "speech-to-speech", ...hosted },
        { id: "anthropic/needs-own-key", owned_by: "Anthropic", task: "text-generation" },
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
    ["vendor/hosted", "vendor/hosted-t2t"]
  );
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), MODELS_URL);
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${API_KEY}`);
});

test("Telnyx key validation accepts a good key and rejects a 401", async (t) => {
  t.mock.method(globalThis, "fetch", async (_url: unknown, init?: RequestInit) =>
    new Headers(init?.headers).get("authorization") === `Bearer ${API_KEY}`
      ? Response.json({ object: "list", data: [] })
      : Response.json({ errors: [{ code: "10009" }] }, { status: 401 })
  );
  const good = await validateProviderApiKey({ provider: PROVIDER, apiKey: API_KEY });
  assert.equal(good.valid, true);
  const bad = await validateProviderApiKey({ provider: PROVIDER, apiKey: "invalid-key" });
  assert.equal(bad.valid, false);
});

test("Telnyx sends the complete model ID to chat completions", async (t) => {
  const modelId = "zai-org/GLM-5.3-Flash";
  const { provider, model } = parseModel(`${PROVIDER}/${modelId}`);
  assert.equal(provider, PROVIDER);
  assert.equal(model, modelId);

  const executor = await getExecutor(PROVIDER);
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ choices: [] })
  );
  await executor.execute({
    model: modelId,
    body: { model: modelId, messages: [{ role: "user", content: "Hello" }] },
    stream: false,
    credentials: { apiKey: API_KEY },
  });
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), CHAT_URL);
  assert.equal(JSON.parse(String(init?.body)).model, modelId);
});
