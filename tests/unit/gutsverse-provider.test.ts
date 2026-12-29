import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-gutsverse-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { getRegistryEntry } = await import("../../open-sse/config/providerRegistry.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { getModelInfoCore, parseModel } = await import("../../open-sse/services/model.ts");
const { GET: discoverModels } = await import("../../src/app/api/providers/[id]/models/route.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { getSyncedCatalogModelPricing } =
  await import("../../src/lib/db/models/syncedCatalogPricing.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");
const { APIKEY_PROVIDERS, getProviderByAlias } =
  await import("../../src/shared/constants/providers.ts");

const PROVIDER = "gutsverse";
const API_KEY = "unit-test-key";
const CHAT_URL = "https://api.gutsverse.com/v1/chat/completions";
const MODELS_URL = "https://api.gutsverse.com/v1/models";
const KEY_URL = "https://api.gutsverse.com/v1/key";

test.after(() => {
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("Guts Verse is an OpenAI-compatible API-key gateway", () => {
  const entry = getRegistryEntry(PROVIDER);
  assert.ok(entry, "Guts Verse must be registered");
  assert.equal(entry.format, "openai");
  assert.equal(entry.executor, "default");
  assert.equal(entry.authHeader, "bearer");
  assert.equal(entry.baseUrl, CHAT_URL);
  assert.equal(entry.modelsUrl, MODELS_URL);
  assert.equal(entry.passthroughModels, true);
  assert.equal(APIKEY_PROVIDERS[PROVIDER]?.website, "https://gutsverse.com");
  assert.equal(getProviderByAlias(PROVIDER)?.id, PROVIDER);
});

test("Guts Verse is reached only with its prefix", async () => {
  for (const { id } of getRegistryEntry(PROVIDER)?.models ?? []) {
    const prefixed = parseModel(`${PROVIDER}/${id}`);
    assert.equal(prefixed.provider, PROVIDER);
    assert.equal(prefixed.model, id);
    const bare = await getModelInfoCore(id, {});
    assert.notEqual(bare.provider, PROVIDER, `bare ${id} must not route to Guts Verse`);
  }
});

test("Guts Verse discovery keeps active text models with their limits and prices", async (t) => {
  const connection = await createProviderConnection({
    provider: PROVIDER,
    authType: "apikey",
    name: "Guts Verse test",
    apiKey: API_KEY,
    providerSpecificData: { autoFetchModels: true },
  });
  const connectionId = connection.id;
  assert.ok(typeof connectionId === "string");
  const text = { input_modalities: ["text", "image"], output_modalities: ["text"] };
  // Trimmed rows of the public model list.
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({
      object: "list",
      data: [
        {
          id: "example-chat",
          name: "Example Chat",
          status: "ok",
          context_length: 1000000,
          architecture: text,
          top_provider: { max_completion_tokens: 384000 },
          supported_parameters: ["max_tokens", "tools", "reasoning"],
          pricing: { prompt: "0.000001", completion: "0.000004", input_cache_read: "0.0000002" },
        },
        { id: "example-inactive", status: "offline", architecture: text },
        {
          id: "example-image",
          status: "ok",
          architecture: { input_modalities: ["text"], output_modalities: ["image"] },
        },
      ],
    })
  );

  const response = await discoverModels(
    new Request(`http://localhost/api/providers/${connectionId}/models?refresh=1`),
    { params: Promise.resolve({ id: connectionId }) }
  );
  assert.equal(response.status, 200);
  const catalog = (await response.json()) as {
    source: string;
    models: Array<Record<string, unknown>>;
  };
  assert.equal(catalog.source, "api");
  assert.equal(String(fetchMock.mock.calls[0].arguments[0]), MODELS_URL);
  assert.deepEqual(
    catalog.models.map(({ id }) => id),
    ["example-chat"]
  );
  const [model] = catalog.models;
  assert.equal(model.inputTokenLimit, 1000000);
  assert.equal(model.outputTokenLimit, 384000);
  assert.equal(model.supportsVision, true);
  assert.equal(model.supportsTools, true);
  assert.deepEqual(getSyncedCatalogModelPricing(PROVIDER, "example-chat"), {
    input: 1,
    output: 4,
    cached: 0.2,
  });
});

test("Guts Verse checks a key on its authenticated route, not on the public list", async (t) => {
  const calls: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: unknown, init?: RequestInit) => {
    calls.push(String(url));
    // The public list answers any key, so a check that reads it would accept a wrong one.
    if (String(url) !== KEY_URL) return Response.json({ data: [{ id: "example-chat" }] });
    return new Headers(init?.headers).get("authorization") === `Bearer ${API_KEY}`
      ? Response.json({ data: { label: "test" } })
      : Response.json({ error: { code: "invalid_api_key" } }, { status: 401 });
  });
  const good = await validateProviderApiKey({ provider: PROVIDER, apiKey: API_KEY });
  assert.equal(good.valid, true);
  const bad = await validateProviderApiKey({ provider: PROVIDER, apiKey: "wrong-key" });
  assert.equal(bad.valid, false);
  assert.deepEqual(calls, [KEY_URL, KEY_URL]);
});

test("Guts Verse sends the plain model ID and returns the upstream status", async (t) => {
  const executor = await getExecutor(PROVIDER);
  let status = 200;
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json(status === 200 ? { choices: [] } : { error: { code: "invalid_api_key" } }, {
      status,
    })
  );
  const send = async () => {
    const result = await executor.execute({
      model: "glm-5.4",
      body: { model: "glm-5.4", messages: [{ role: "user", content: "Hello" }] },
      stream: false,
      credentials: { apiKey: API_KEY },
    });
    return result instanceof Response ? result : result.response;
  };

  assert.equal((await send()).status, 200);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), CHAT_URL);
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${API_KEY}`);
  assert.equal(JSON.parse(String(init?.body)).model, "glm-5.4");

  status = 401;
  assert.equal((await send()).status, 401);
});
