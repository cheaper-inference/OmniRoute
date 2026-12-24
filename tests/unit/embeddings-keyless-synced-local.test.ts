import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// The API key of a self-hosted server is optional. A synced embeddings model must reach a
// server that has no key, instead of failing with a local 401 that is charged to the connection.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-embed-keyless-synced-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "embed-keyless-synced-test-secret";

const core = await import("../../src/lib/db/core.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const auth = await import("../../src/sse/services/auth.ts");
const { createEmbeddingResponse } = await import("../../src/lib/embeddings/service.ts");

const BASE_URL = "http://127.0.0.1:18990/v1";
let upstreamStatus = 200;
let calls: Array<{ url: string; authorization: string | null }> = [];
const originalFetch = globalThis.fetch;

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  calls = [];
  upstreamStatus = 200;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    calls.push({
      url: input instanceof Request ? input.url : String(input),
      authorization: new Headers(init?.headers).get("authorization"),
    });
    if (upstreamStatus !== 200) {
      return Response.json({ error: { message: "key required" } }, { status: upstreamStatus });
    }
    return Response.json({
      object: "list",
      data: [{ object: "embedding", index: 0, embedding: [0.1, 0.2] }],
      usage: { prompt_tokens: 1, total_tokens: 1 },
    });
  }) as typeof globalThis.fetch;
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function seedSynced(provider: string, extra: object = {}) {
  const connection = await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: "local",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl: BASE_URL },
    ...extra,
  });
  const id = String(connection.id);
  await modelsDb.replaceSyncedAvailableModelsForConnection(provider, id, [
    { id: "e", name: "e", source: "imported", supportedEndpoints: ["embeddings"] },
    { id: "chat-model", name: "chat-model", source: "imported", supportedEndpoints: ["chat"] },
  ]);
  return id;
}

for (const provider of ["llama-cpp", "ollama-local", "lm-studio", "vllm"]) {
  test(provider + ": a synced model reaches a server that has no key", async () => {
    const id = await seedSynced(provider);

    const response = await createEmbeddingResponse({ model: provider + "/e", input: "hello" });

    assert.equal(response.status, 200, await response.clone().text());
    assert.deepEqual(calls, [{ url: BASE_URL + "/embeddings", authorization: null }]);
    const chat = await auth.getProviderCredentials(provider, null, null, "chat-model");
    assert.equal((chat as { connectionId?: string } | null)?.connectionId, id);
  });

  test(provider + ": a synced model still sends the stored key", async () => {
    await seedSynced(provider, { apiKey: "local-key" });

    const response = await createEmbeddingResponse({ model: provider + "/e", input: "hello" });

    assert.equal(response.status, 200, await response.clone().text());
    assert.deepEqual(calls, [{ url: BASE_URL + "/embeddings", authorization: "Bearer local-key" }]);
  });
}

test("a server that does ask for a key answers with its own 401", async () => {
  await seedSynced("llama-cpp");
  upstreamStatus = 401;

  const response = await createEmbeddingResponse({ model: "llama-cpp/e", input: "hello" });

  assert.equal(response.status, 401);
  assert.match(await response.text(), /key required/);
  assert.deepEqual(calls, [{ url: BASE_URL + "/embeddings", authorization: null }]);
});

test("an expired connection does not turn into a request without a key", async () => {
  await seedSynced("llama-cpp", { testStatus: "expired" });

  const response = await createEmbeddingResponse({ model: "llama-cpp/e", input: "hello" });

  assert.equal(response.status, 401);
  assert.deepEqual(calls, []);
});

// Two connections of the same provider, on two servers. Only the second-choice one has the model.
const OTHER_BASE_URL = "http://127.0.0.1:18991/v1";

for (const provider of ["llama-cpp", "ollama-local", "lemonade"]) {
  for (const withKey of [false, true]) {
    for (const defaultModel of [undefined, "other-model"]) {
      const title = [
        withKey ? "with keys" : "without keys",
        defaultModel ? "preferred connection has another default model" : "no default model",
      ].join(", ");

      test(`${provider}: a synced model stays on the server that has it (${title})`, async () => {
        await seedSynced(provider, { priority: 2, ...(withKey ? { apiKey: "local-key" } : {}) });
        await providersDb.createProviderConnection({
          provider,
          authType: "apikey",
          name: "preferred",
          isActive: true,
          testStatus: "active",
          priority: 1,
          providerSpecificData: { baseUrl: OTHER_BASE_URL },
          ...(withKey ? { apiKey: "other-key" } : {}),
          ...(defaultModel ? { defaultModel } : {}),
        });

        const response = await createEmbeddingResponse({ model: provider + "/e", input: "hello" });

        assert.equal(response.status, 200, await response.clone().text());
        assert.deepEqual(calls, [
          { url: BASE_URL + "/embeddings", authorization: withKey ? "Bearer local-key" : null },
        ]);
      });
    }
  }
}
