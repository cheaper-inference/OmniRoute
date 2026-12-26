import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// An OpenAI-compatible chat provider with no /embeddings endpoint answers an
// embeddings request with 404. That must not take the connection out of chat
// routing: before the fix one such request cooled the whole connection for ~2
// minutes (local/LAN nodes were classified by their prefix, not their node id,
// so the per-model rules for compatible providers never applied) and, for any
// node, locked the model that chat uses (the lock key has no endpoint in it).

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-embed-404-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "embed-404-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const nodesDb = await import("../../src/lib/db/providers/nodes.ts");
const fallback = await import("../../open-sse/services/accountFallback.ts");
// Load the service before any test replaces globalThis.fetch: its first import installs the
// patched fetch, which would otherwise take the place of the mock and open a real connection.
await import("../../src/lib/embeddings/service.ts");

const MODEL = "mock-small";

function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

/** A custom OpenAI-compatible chat node plus one active connection on it. */
async function seedCompatibleNode(prefix: string, baseUrl: string, suffix = "0000") {
  const nodeId = `openai-compatible-chat-${prefix}-${suffix}`;
  await nodesDb.createProviderNode({
    id: nodeId,
    type: "openai-compatible",
    name: prefix,
    prefix,
    apiType: "chat",
    baseUrl,
  });
  const conn = (await providersDb.createProviderConnection({
    provider: nodeId,
    authType: "apikey",
    apiKey: `${prefix}-${suffix}-key`,
    name: `${prefix}-${suffix}`,
    isActive: true,
    testStatus: "active",
  })) as Record<string, unknown>;
  return { nodeId, connId: conn.id as string };
}

async function settle() {
  for (let i = 0; i < 4; i++) await new Promise((r) => setImmediate(r));
}

async function embedWithUpstream(status: number, body: unknown, model: string) {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response(JSON.stringify(body), {
      status,
      headers: { "Content-Type": "application/json" },
    })) as typeof globalThis.fetch;
  try {
    const { createEmbeddingResponse } = await import("../../src/lib/embeddings/service.ts");
    const res = await createEmbeddingResponse({ model, input: "hello" }, {});
    await settle();
    return res;
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("embeddings 404 on a local compatible node leaves the connection routable", async () => {
  resetStorage();
  const { nodeId, connId } = await seedCompatibleNode("localmock", "http://127.0.0.1:18999/v1");

  const res = await embedWithUpstream(
    404,
    { error: { message: "not found" } },
    `localmock/${MODEL}`
  );
  assert.equal(res.status, 404, "the upstream 404 is still returned to the caller");

  const conn = await providersDb.getProviderConnectionById(connId);
  assert.equal(conn.testStatus, "active", "connection must stay active");
  assert.equal(conn.rateLimitedUntil ?? null, null, "connection must not get a cooldown");
  assert.equal(
    fallback.isModelLocked(nodeId, connId, MODEL),
    false,
    "the chat model must not be locked out by an embeddings 404"
  );
});

test("embeddings 404 on a remote compatible node does not lock the chat model", async () => {
  resetStorage();
  const { nodeId, connId } = await seedCompatibleNode("remotemock", "https://api.example.test/v1");

  const res = await embedWithUpstream(
    404,
    { error: { message: "not found" } },
    `remotemock/${MODEL}`
  );
  assert.equal(res.status, 404);

  const conn = await providersDb.getProviderConnectionById(connId);
  assert.equal(conn.testStatus, "active");
  assert.equal(conn.rateLimitedUntil ?? null, null);
  assert.equal(fallback.isModelLocked(nodeId, connId, MODEL), false);
});

test("embeddings 500 on a local compatible node is classified by its node id", async () => {
  resetStorage();
  const { connId } = await seedCompatibleNode("localfive", "http://127.0.0.1:18998/v1");

  const res = await embedWithUpstream(500, { error: { message: "boom" } }, `localfive/${MODEL}`);
  assert.equal(res.status, 500);

  // Compatible providers use per-model rules: a bare 500 is request-scoped and
  // must not cool the whole connection (it did when the prefix was passed instead
  // of the node id, because the prefix is not recognised as a compatible provider).
  const conn = await providersDb.getProviderConnectionById(connId);
  assert.equal(conn.rateLimitedUntil ?? null, null, "no connection-wide cooldown for a bare 500");
});

test("a key scoped to the first of two local nodes sharing a prefix still reaches that node", async () => {
  resetStorage();
  // Nodes load in id order, so "0001" is the one that builds the provider config.
  const first = await seedCompatibleNode("dupe", "http://127.0.0.1:18997/v1", "0001");
  await seedCompatibleNode("dupe", "http://127.0.0.1:18996/v1", "0002");

  const calls: { url: string; authorization: string | null }[] = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    calls.push({
      url: input instanceof Request ? input.url : String(input),
      authorization: new Headers(init?.headers).get("authorization"),
    });
    return Response.json({
      object: "list",
      data: [{ object: "embedding", index: 0, embedding: [0.1, 0.2] }],
      model: MODEL,
      usage: { prompt_tokens: 1, total_tokens: 1 },
    });
  }) as typeof globalThis.fetch;
  try {
    const { createEmbeddingResponse } = await import("../../src/lib/embeddings/service.ts");
    const res = await createEmbeddingResponse(
      { model: `dupe/${MODEL}`, input: "hello" },
      { allowedConnections: [first.connId] }
    );
    await settle();
    assert.equal(res.status, 200, "the scoped key must not be rejected");
  } finally {
    globalThis.fetch = originalFetch;
  }

  assert.deepEqual(calls, [
    { url: "http://127.0.0.1:18997/v1/embeddings", authorization: "Bearer dupe-0001-key" },
  ]);
});
