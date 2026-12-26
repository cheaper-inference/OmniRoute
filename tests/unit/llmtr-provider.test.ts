import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-llmtr-"));
process.env.DATA_DIR = dataDir;
process.env.APP_LOG_TO_FILE = "false";
process.env.CATALOG_BUILD_TIMEOUT_MS = "120000";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { getSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const { POST: validateKey } = await import("../../src/app/api/providers/validate/route.ts");
const { GET: discoverModels } = await import("../../src/app/api/providers/[id]/models/route.ts");
const { testSingleConnection } = await import("../../src/app/api/providers/[id]/test/route.ts");
const { getUnifiedModelsResponse } = await import("../../src/app/api/v1/models/catalog.ts");
const { getRegistryEntry } = await import("../../open-sse/config/providerRegistry.ts");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
const { parseModel } = await import("../../open-sse/services/model.ts");
const { sanitizeRequestForResolvedTarget } =
  await import("../../open-sse/services/targetRequestSanitizer.ts");
const { APIKEY_PROVIDERS } = await import("../../src/shared/constants/providers.ts");

const CHAT_URL = "https://llmtr.com/v1/chat/completions";
const MODELS_URL = "https://llmtr.com/v1/models";
const FREE_MODEL = "qwen/qwen3.8-27b-free";
const FIRST_PARTY_MODEL = "llmtr/qwen3-8-27b";
const DEEP_MODEL = "vendor/family/another-model";
const EMBEDDING_MODEL = "llmtr/embeddingmagibu-200m";
const catalog = [
  { id: FREE_MODEL, supported_operations: ["CHAT_COMPLETIONS", "RESPONSES"] },
  { id: FIRST_PARTY_MODEL, supported_operations: ["CHAT_COMPLETIONS"] },
  { id: DEEP_MODEL, supported_operations: ["CHAT_COMPLETIONS"] },
  { id: EMBEDDING_MODEL, supported_operations: ["EMBEDDINGS"] },
  { id: "vendor/responses-only", supported_operations: ["RESPONSES"] },
];

test.after(resetDbInstance);

// Discovery and connection tests can queue background writes after the response.
process.once("exit", () => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

async function createConnection(apiKey: string): Promise<string> {
  const { id } = await createProviderConnection({
    provider: "llmtr",
    authType: "apikey",
    name: apiKey,
    apiKey,
    isActive: true,
    testStatus: "active",
  });
  assert.ok(typeof id === "string");
  return id;
}

test("LLMTR is registered with bearer auth, two chat seeds and model passthrough", () => {
  const entry = getRegistryEntry("llmtr");
  assert.ok(entry);
  assert.equal(entry.baseUrl, CHAT_URL);
  assert.equal(entry.modelsUrl, MODELS_URL);
  assert.equal(entry.format, "openai");
  assert.equal(entry.executor, "default");
  assert.equal(entry.authHeader, "bearer");
  assert.equal(entry.passthroughModels, true);
  assert.deepEqual(
    entry.models.map(({ id }) => id),
    [FREE_MODEL, FIRST_PARTY_MODEL]
  );
  assert.equal(APIKEY_PROVIDERS.llmtr.alias, "lt");
});

test("LLMTR validates new and stored keys with a one-token chat probe", async (t) => {
  const requests: Array<{ url: string; init?: RequestInit }> = [];
  t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    requests.push({ url, init });
    if (url === MODELS_URL) return Response.json({ data: catalog });
    assert.equal(url, CHAT_URL);
    const key = new Headers(init?.headers).get("authorization");
    const status = key === "Bearer rejected" ? 401 : key === "Bearer forbidden" ? 403 : 429;
    return Response.json({}, { status });
  });

  const newKeyResponse = await validateKey(
    new Request("http://localhost/api/providers/validate", {
      method: "POST",
      body: JSON.stringify({ provider: "lt", apiKey: "rejected" }),
    })
  );
  assert.equal((await newKeyResponse.json()).valid, false);

  const storedId = await createConnection("forbidden");
  assert.equal((await testSingleConnection(storedId)).valid, false);

  const acceptedKeyResponse = await validateKey(
    new Request("http://localhost/api/providers/validate", {
      method: "POST",
      body: JSON.stringify({ provider: "llmtr", apiKey: "accepted" }),
    })
  );
  assert.equal((await acceptedKeyResponse.json()).valid, true);

  assert.deepEqual(
    requests.map(({ url }) => url),
    [CHAT_URL, CHAT_URL, CHAT_URL]
  );
  for (const { init } of requests) {
    assert.equal(init?.method, "POST");
    const body = JSON.parse(String(init?.body));
    assert.equal(body.model, FREE_MODEL);
    assert.equal(body.max_tokens, 1);
    assert.equal(body.messages.length, 1);
  }
});

test("LLMTR discovers chat models and publishes routable IDs without losing upstream prefixes", async (t) => {
  const connectionId = await createConnection("catalog-key");
  const requests: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: string) => {
    requests.push(url);
    return url === MODELS_URL
      ? Response.json({ data: catalog })
      : new Response(null, { status: 404 });
  });

  const response = await discoverModels(
    new Request(`http://localhost/api/providers/${connectionId}/models?refresh=true`),
    { params: { id: connectionId } }
  );
  assert.equal(response.status, 200);
  const discovery = await response.json();
  assert.equal(discovery.source, "api");
  assert.deepEqual(requests, [MODELS_URL]);
  const expectedIds = [FREE_MODEL, FIRST_PARTY_MODEL, DEEP_MODEL].sort();
  assert.deepEqual(discovery.models.map(({ id }: { id: string }) => id).sort(), expectedIds);
  const synced = await getSyncedAvailableModelsForConnection("llmtr", connectionId);
  assert.deepEqual(synced.map(({ id }) => id).sort(), expectedIds);

  const modelsResponse = await getUnifiedModelsResponse(
    new Request("http://localhost/api/v1/models?prefix=dual")
  );
  assert.equal(modelsResponse.status, 200);
  const { data: rows } = (await modelsResponse.json()) as { data: Array<{ id: string }> };
  for (const prefix of ["llmtr", "lt"]) {
    for (const model of expectedIds) {
      const qualifiedId = `${prefix}/${model}`;
      assert.ok(
        rows.some(({ id }) => id === qualifiedId),
        qualifiedId
      );
      const parsed = parseModel(qualifiedId);
      assert.equal(parsed.provider, "llmtr");
      assert.equal(parsed.model, model);
    }
    assert.ok(!rows.some(({ id }) => id === `${prefix}/${EMBEDDING_MODEL}`));
    assert.ok(!rows.some(({ id }) => id === `${prefix}/qwen3-8-27b`));
  }
});

test("LLMTR sends explicit reasoning as a boolean and preserves the routed model ID", () => {
  const executor = new DefaultExecutor("llmtr");
  const cases = [
    { model: FIRST_PARTY_MODEL, controls: { reasoning_effort: "high" }, expected: true },
    { model: FREE_MODEL, controls: { reasoning_effort: "none" }, expected: false },
    {
      model: DEEP_MODEL,
      controls: { reasoning: { effort: "high", summary: "auto" } },
      expected: true,
    },
    { model: DEEP_MODEL, controls: { reasoning: { enabled: false } }, expected: false },
    { model: FIRST_PARTY_MODEL, controls: { reasoning: false }, expected: false },
    { model: FREE_MODEL, controls: {}, expected: undefined },
  ];

  for (const { model, controls, expected } of cases) {
    const translated = sanitizeRequestForResolvedTarget(
      { model, messages: [{ role: "user", content: "test" }], ...controls },
      { provider: "llmtr", model }
    );
    const body = executor.transformRequest(model, translated, false, null) as Record<
      string,
      unknown
    >;
    assert.equal(body.model, model);
    assert.equal(body.reasoning, expected, JSON.stringify(controls));
    assert.equal(body.reasoning_effort, undefined);
  }
});
