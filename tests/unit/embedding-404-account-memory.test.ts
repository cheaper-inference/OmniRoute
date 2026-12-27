import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// An embeddings 404 must not cool the account down for chat (#22691), but the next embeddings
// request has to be able to reach another account that serves the model.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-embed-404-memory-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "embed-404-memory-test-secret";

const core = await import("../../src/lib/db/core.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const nodesDb = await import("../../src/lib/db/providers/nodes.ts");
const auth = await import("../../src/sse/services/auth.ts");
const fallback = await import("../../open-sse/services/accountFallback.ts");
const { createEmbeddingResponse } = await import("../../src/lib/embeddings/service.ts");

const MODEL = "text-embedding-3-large";
const TWO_MINUTES = 2 * 60_000;

type Call = { url: string; authorization: string | null };
type EmbeddingOptions = Parameters<typeof createEmbeddingResponse>[1];

let calls: Call[] = [];
let serves: (call: Call) => boolean = () => false;
let failure = { status: 404, message: "404 page not found" };
const originalFetch = globalThis.fetch;

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  calls = [];
  serves = () => false;
  failure = { status: 404, message: "404 page not found" };
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const call = {
      url: input instanceof Request ? input.url : String(input),
      authorization: new Headers(init?.headers).get("authorization"),
    };
    calls.push(call);
    if (!serves(call)) {
      return Response.json({ error: { message: failure.message } }, { status: failure.status });
    }
    return Response.json({
      object: "list",
      data: [{ object: "embedding", index: 0, embedding: [0.1, 0.2] }],
      model: MODEL,
      usage: { prompt_tokens: 1, total_tokens: 1 },
    });
  }) as typeof globalThis.fetch;
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function seedConnection(provider: string, name: string, extra: object = {}) {
  const connection = await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    apiKey: `${name}-key`,
    name,
    isActive: true,
    testStatus: "active",
    ...extra,
  });
  return String(connection.id);
}

async function seedNode(id: string, prefix: string, baseUrl: string) {
  await nodesDb.createProviderNode({
    id,
    type: "openai-compatible",
    name: id,
    prefix,
    apiType: "chat",
    baseUrl,
  });
}

/** Sends one request and returns its status, after the background writes settle. */
async function embed(model: string, options: EmbeddingOptions = {}) {
  const response = await createEmbeddingResponse({ model, input: "hello" }, options);
  for (let i = 0; i < 5; i++) await new Promise((resolve) => setImmediate(resolve));
  return response.status;
}

const keysUsed = () => calls.map((call) => call.authorization?.replace("Bearer ", "") ?? null);

test("the second account serves the model for two minutes after the first one 404s", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  await seedConnection("openai", "first", { priority: 1 });
  await seedConnection("openai", "second", { priority: 2 });
  serves = (call) => call.authorization === "Bearer second-key";

  const statuses = [await embed(`openai/${MODEL}`), await embed(`openai/${MODEL}`)];
  t.mock.timers.tick(TWO_MINUTES - 1);
  statuses.push(await embed(`openai/${MODEL}`));
  t.mock.timers.tick(1);
  statuses.push(await embed(`openai/${MODEL}`), await embed(`openai/${MODEL}`));

  assert.deepEqual(statuses, [404, 200, 200, 404, 200]);
  assert.deepEqual(keysUsed(), [
    "first-key",
    "second-key",
    "second-key",
    "first-key",
    "second-key",
  ]);
});

test("the caller always gets the real 404 when no account has the model", async () => {
  await seedConnection("openai", "first", { priority: 1 });
  await seedConnection("openai", "second", { priority: 2 });

  const statuses: number[] = [];
  for (let i = 0; i < 3; i++) statuses.push(await embed(`openai/${MODEL}`));

  assert.deepEqual(statuses, [404, 404, 404]);
  assert.deepEqual(keysUsed(), ["first-key", "second-key", "first-key"]);
});

test("a single account keeps answering with the real 404", async () => {
  await seedConnection("openai", "only");

  assert.deepEqual([await embed(`openai/${MODEL}`), await embed(`openai/${MODEL}`)], [404, 404]);
  assert.deepEqual(keysUsed(), ["only-key", "only-key"]);
});

test("the 404 is remembered for that model only, and not for chat", async () => {
  const firstId = await seedConnection("openai", "first", { priority: 1 });
  await seedConnection("openai", "second", { priority: 2 });

  assert.equal(await embed(`openai/${MODEL}`), 404);
  assert.equal(await embed("openai/text-embedding-3-small"), 404);
  assert.deepEqual(keysUsed(), ["first-key", "first-key"], "another model starts over");

  const first = await providersDb.getProviderConnectionById(firstId);
  assert.equal(first?.testStatus, "active");
  assert.equal(first?.rateLimitedUntil ?? null, null);
  assert.equal(fallback.isModelLocked("openai", firstId, MODEL), false);
  for (const chatModel of ["gpt-4o", MODEL]) {
    const chat = await auth.getProviderCredentials("openai", null, null, chatModel);
    assert.equal((chat as { connectionId?: string } | null)?.connectionId, firstId);
  }
});

test("a success makes the account eligible again", async () => {
  const firstId = await seedConnection("openai", "first", { priority: 1 });
  await seedConnection("openai", "second", { priority: 2 });

  assert.equal(await embed(`openai/${MODEL}`), 404);
  serves = () => true;
  // A key scoped to the first account still reaches it while the 404 is remembered.
  assert.equal(await embed(`openai/${MODEL}`, { allowedConnections: [firstId] }), 200);
  assert.equal(await embed(`openai/${MODEL}`), 200);
  assert.deepEqual(keysUsed(), ["first-key", "first-key", "first-key"]);
});

for (const [where, baseUrl] of [
  ["local", "http://127.0.0.1:18999/v1"],
  ["remote", "https://api.example.test/v1"],
]) {
  test(`a ${where} compatible node moves on to its second account`, async () => {
    const nodeId = `openai-compatible-chat-${where}`;
    await seedNode(nodeId, "my-node", baseUrl);
    await seedConnection(nodeId, "first", { priority: 1 });
    await seedConnection(nodeId, "second", { priority: 2 });
    serves = (call) => call.authorization === "Bearer second-key";

    assert.deepEqual([await embed("my-node/e"), await embed("my-node/e")], [404, 200]);
    assert.deepEqual(keysUsed(), ["first-key", "second-key"]);
  });
}

for (const withKeylessSibling of [false, true]) {
  const accounts = withKeylessSibling ? "one key and one keyless connection" : "one key";
  test(`a local node with ${accounts} keeps sending the key after a 404`, async () => {
    const nodeId = "openai-compatible-chat-keyed";
    await seedNode(nodeId, "keyed", "http://127.0.0.1:18998/v1");
    await seedConnection(nodeId, "node", { priority: 1 });
    if (withKeylessSibling) {
      await seedConnection(nodeId, "keyless", { priority: 2, apiKey: undefined });
    }

    assert.deepEqual([await embed("keyed/e"), await embed("keyed/e")], [404, 404]);
    assert.deepEqual(keysUsed(), ["node-key", "node-key"]);
  });
}

// "lm-studio" is the id the dashboard stores; the embedding registry calls it "lmstudio".
for (const provider of ["ollama-local", "lm-studio", "llama-cpp", "lemonade", "vllm"]) {
  test(`${provider} does not move to another connection`, async () => {
    for (const [index, name] of ["first", "second"].entries()) {
      const id = await seedConnection(provider, name, {
        priority: index + 1,
        providerSpecificData: { baseUrl: `http://${name}.local:8080/v1` },
      });
      await modelsDb.replaceSyncedAvailableModelsForConnection(provider, id, [
        { id: "e", name: "e", source: "imported", supportedEndpoints: ["embeddings"] },
      ]);
    }

    assert.deepEqual([await embed(`${provider}/e`), await embed(`${provider}/e`)], [404, 404]);
    assert.deepEqual(
      calls.map((call) => call.url),
      ["http://first.local:8080/v1/embeddings", "http://first.local:8080/v1/embeddings"]
    );
  });
}

test("no self-hosted provider is remembered, under either LM Studio id", async () => {
  const { SELF_HOSTED_CHAT_PROVIDER_IDS } = await import("../../src/shared/constants/providers.ts");
  const memory = await import("../../src/lib/embeddings/accountNotFoundMemory.ts");
  const remembered = [...SELF_HOSTED_CHAT_PROVIDER_IDS, "lmstudio"].filter((provider) => {
    memory.noteEmbeddingNotFound(provider, "e", "c1");
    return memory.connectionsWithoutEmbeddingModel(provider, "e").length > 0;
  });

  assert.deepEqual(remembered, []);
});

async function seedLlama(name: string, priority: number, advertises: boolean, extra = {}) {
  const id = await seedConnection("llama-cpp", name, {
    priority,
    providerSpecificData: { baseUrl: `http://${name}.local:8080/v1` },
    ...extra,
  });
  if (!advertises) return;
  await modelsDb.replaceSyncedAvailableModelsForConnection("llama-cpp", id, [
    { id: "e", name: "e", source: "imported", supportedEndpoints: ["embeddings"] },
  ]);
}

async function assertLlamaServedBy(name: string) {
  serves = () => true;
  assert.equal(await embed("llama-cpp/e"), 200);
  assert.deepEqual(calls, [
    { url: `http://${name}.local:8080/v1/embeddings`, authorization: `Bearer ${name}-key` },
  ]);
}

test("a synced llama-cpp model stays on the connection that advertises it", async () => {
  await seedLlama("other", 1, false);
  await seedLlama("advertiser", 2, true);
  await assertLlamaServedBy("advertiser");
});

test("a synced llama-cpp model skips a connection whose default model is another one", async () => {
  await seedLlama("mismatch", 1, true, { defaultModel: "other-model" });
  await seedLlama("match", 2, true);
  await assertLlamaServedBy("match");
});

test("the only connection that advertises the model serves it despite its default model", async () => {
  await seedLlama("other", 1, false);
  await seedLlama("advertiser", 2, true, { defaultModel: "other-model" });
  await assertLlamaServedBy("advertiser");
});

test("a synced llama-cpp model is not sent to a node that has the same prefix", async () => {
  const nodeId = "openai-compatible-chat-llama";
  await seedNode(nodeId, "llama-cpp", "http://127.0.0.1:18994/v1");
  await seedConnection(nodeId, "node");
  const connectionId = await seedConnection("llama-cpp", "llama", {
    providerSpecificData: { baseUrl: "http://127.0.0.1:18993/v1" },
  });
  await modelsDb.replaceSyncedAvailableModelsForConnection("llama-cpp", connectionId, [
    { id: "e", name: "e", source: "imported", supportedEndpoints: ["embeddings"] },
  ]);
  serves = () => true;

  assert.equal(await embed("llama-cpp/e"), 200);
  assert.deepEqual(calls, [
    { url: "http://127.0.0.1:18993/v1/embeddings", authorization: "Bearer llama-key" },
  ]);
});

test("a synced-endpoint failure is recorded on the provider that served it", async () => {
  const nodeId = "openai-compatible-chat-same-prefix";
  await seedNode(nodeId, "lm-studio", "http://127.0.0.1:18994/v1");
  const connectionId = await seedConnection("lm-studio", "studio", {
    providerSpecificData: { baseUrl: "http://127.0.0.1:18993/v1" },
  });
  await modelsDb.replaceSyncedAvailableModelsForConnection("lm-studio", connectionId, [
    { id: "e", name: "e", source: "imported", supportedEndpoints: ["embeddings"] },
  ]);
  failure = { status: 429, message: "Too many requests" };

  assert.equal(await embed("lm-studio/e"), 429);
  assert.deepEqual(
    calls.map((call) => call.url),
    ["http://127.0.0.1:18993/v1/embeddings"]
  );
  assert.ok(fallback.getModelLockoutInfo("lm-studio", connectionId, "e"));
  assert.equal(fallback.getModelLockoutInfo(nodeId, connectionId, "e"), null);
});

test("the memory keeps at most 1000 entries and drops the oldest", async () => {
  const memory = await import("../../src/lib/embeddings/accountNotFoundMemory.ts");
  for (let i = 0; i <= 1000; i++) memory.noteEmbeddingNotFound("openai", "size", `c${i}`);

  const ids = memory.connectionsWithoutEmbeddingModel("openai", "size");
  assert.equal(ids.length, 1000);
  assert.equal(ids[0], "c1");
  assert.equal(ids.at(-1), "c1000");
});
