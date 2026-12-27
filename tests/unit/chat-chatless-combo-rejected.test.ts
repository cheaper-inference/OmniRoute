/**
 * A combo with no chat models (an embeddings-only combo, #22406) does not serve the chat path.
 * getComboForModel() skips it as "no combo", so a chat request fell through to ordinary model
 * resolution: a combo named like a real model ("gpt-4.1") was answered by that provider model.
 * It must be rejected explicitly, like an inactive combo, and no provider may be called.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-chatless-combo-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "chatless-combo-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const combosRoute = await import("../../src/app/api/combos/route.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/handler.ts");
const { resolveChatCombo } =
  await import("../../src/sse/handlers/chat/reservedAutoComboRouting.ts");

const originalFetch = globalThis.fetch;
const upstreamCalls: string[] = [];
const embeddingsRoute = {
  embeddings: { models: ["openai/text-embedding-3-small"], strategy: "priority" },
};

async function createCombo(body: Record<string, unknown>) {
  const response = await combosRoute.POST(
    new Request("http://localhost/api/combos", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    })
  );
  assert.equal(response.status, 201, await response.clone().text());
  invalidateDbCache("combos");
}

function resolve(model: string) {
  return resolveChatCombo(
    new Request("http://localhost/v1/chat/completions", { method: "POST" }),
    null,
    { model, isAutoRouting: false, recognizedBuiltInAuto: false, response: null },
    { modelStr: model, reasoningDecision: null }
  );
}

test.before(async () => {
  await providers.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: "fixture-not-a-real-key",
    name: "openai-chatless-combo",
    isActive: true,
    testStatus: "active",
  });
  // The second name is also a real provider model id.
  for (const name of ["embeddings-only", "gpt-4.1"]) {
    await createCombo({ name, models: [], routes: embeddingsRoute });
  }
  await createCombo({
    name: "chat-and-embeddings",
    models: ["openai/gpt-4.1"],
    routes: embeddingsRoute,
  });
  globalThis.fetch = async (url) => {
    upstreamCalls.push(String(url));
    throw new Error("no upstream expected");
  };
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function postChat(model: string, stream: boolean) {
  const before = upstreamCalls.length;
  const response = await chatRoute.POST(
    new Request("http://localhost/api/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model, stream, messages: [{ role: "user", content: "hi" }] }),
    })
  );
  return { response, body: await response.json(), calls: upstreamCalls.slice(before) };
}

for (const [model, stream] of [
  ["embeddings-only", false],
  ["embeddings-only", true],
  ["gpt-4.1", false],
  ["gpt-4.1", true],
  ["combo/embeddings-only", false],
] as const) {
  test(`chat to a combo with no chat models is rejected: ${model}, stream=${stream}`, async () => {
    const { response, body, calls } = await postChat(model, stream);
    assert.equal(response.status, 400, JSON.stringify(body));
    assert.equal(body.error.message, "Routing combo has no chat models");
    assert.equal(body.error.type, "invalid_request_error");
    assert.equal(body.error.code, "bad_request");
    assert.deepEqual(calls, [], "no provider may be called");
  });
}

test("a combo with chat models and a capability route still resolves", async () => {
  const result = await resolve("chat-and-embeddings");
  assert.ok(!(result instanceof Response), "a combo with chat models must not be rejected");
  assert.equal((result as { combo: { name: string } }).combo.name, "chat-and-embeddings");
});

test("a model name with no stored combo is left to ordinary model resolution", async () => {
  const result = await resolve("openai/gpt-4o-mini");
  assert.ok(!(result instanceof Response));
  assert.equal((result as { combo: unknown }).combo, null);
});
