import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-sem-cache-hit-"));
process.env.DATA_DIR = DIR;

const { checkSemanticCache } = await import("../../open-sse/handlers/chatCore/semanticCache.ts");
const { storeSemanticCacheResponse } =
  await import("../../open-sse/handlers/chatCore/semanticCacheStore.ts");
const { sanitizeChatRequestBody } =
  await import("../../open-sse/handlers/chatCore/sanitization.ts");
const { echoModelInObject } = await import("../../open-sse/services/responseModelEcho.ts");
const { snapshotBodyForCacheWrite } =
  await import("../../open-sse/handlers/chatCore/semanticCacheStore.ts");
const sem = await import("../../src/lib/semanticCache.ts");
const { flushSemanticCacheMetrics } = await import("../../src/lib/semanticCacheMetrics.ts");
const core = await import("../../src/lib/db/core.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const chatResponse = (content: string, model = "gpt-4o") => ({
  id: "x",
  object: "chat.completion",
  model,
  choices: [{ index: 0, message: { role: "assistant", content }, finish_reason: "stop" }],
  usage: { prompt_tokens: 60, completion_tokens: 40 },
});

const lookup = (body: Record<string, unknown>) =>
  checkSemanticCache({
    semanticCacheEnabled: true,
    body,
    clientRawRequest: { headers: {} },
    model: "gpt-4o",
    provider: "openai",
    stream: false,
    reqLogger: { logConvertedResponse: () => {} },
    effectiveServiceTier: undefined,
    pendingScope: { id: null, model: "gpt-4o", provider: "openai", connectionId: null },
    startTime: Date.now(),
    log: null,
    persistAttemptLogs: () => {},
    apiKeyId: "k1",
  } as unknown as Parameters<typeof checkSemanticCache>[0]);

const store = (body: Record<string, unknown>, translatedResponse: unknown) =>
  storeSemanticCacheResponse({
    enabled: true,
    body,
    headers: {},
    model: "gpt-4o",
    provider: "openai",
    apiKeyId: "k1",
    translatedResponse,
    usage: { prompt_tokens: 60, completion_tokens: 40 },
  });

test("one legacy cache hit counts one hit and the tokens once", async () => {
  sem.clearCache();
  const body = { messages: [{ role: "user", content: "count me" }], temperature: 0 };
  store(body, chatResponse("ok"));
  assert.ok(await lookup(body), "expected a hit");
  const stats = sem.getCacheStats();
  assert.equal(stats.hits, 1);
  assert.equal(stats.tokensSaved, 100);
});

test("a legacy memory hit still increments the stored row's hit_count once", async () => {
  sem.clearCache();
  const body = { messages: [{ role: "user", content: "row counter" }], temperature: 0 };
  store(body, chatResponse("ok"));
  const hitCounts = () =>
    (
      core.getDbInstance().prepare("SELECT hit_count FROM semantic_cache").all() as Array<{
        hit_count: number;
      }>
    ).map((row) => row.hit_count);
  assert.deepEqual(hitCounts(), [0]);
  assert.ok(await lookup(body), "first hit (served from the memory tier)");
  assert.ok(await lookup(body), "second hit (served from the memory tier)");
  flushSemanticCacheMetrics();
  assert.deepEqual(hitCounts(), [2]);
  const stats = sem.getCacheStats();
  assert.equal(stats.hits, 2);
  assert.equal(stats.tokensSaved, 200);
});

test("the cache write key equals the read key after the body is sanitized in place", async () => {
  sem.clearCache();
  const body: Record<string, unknown> = {
    messages: [{ role: "user", content: "hi", name: "" }],
    temperature: 0,
    tools: [
      {
        type: "function",
        function: { name: "ping", parameters: { type: "object", properties: {} } },
      },
    ],
  };
  const forWrite = snapshotBodyForCacheWrite(body);
  sanitizeChatRequestBody(body, "openai", "openai");
  store(forWrite, chatResponse("cached"));
  // The next request arrives with the original, unsanitized shape and must hit.
  const next = {
    messages: [{ role: "user", content: "hi", name: "" }],
    temperature: 0,
    tools: [
      {
        type: "function",
        function: { name: "ping", parameters: { type: "object", properties: {} } },
      },
    ],
  };
  assert.ok(await lookup(next), "the stored entry is found by the read-side key");
});

test("echoing the model into the answer does not change the cached copy", async () => {
  sem.clearCache();
  const body = { messages: [{ role: "user", content: "echo probe" }], temperature: 0 };
  const response = chatResponse("hi", "upstream-model");
  store(body, response);
  echoModelInObject(response, "alias-requested-by-caller-A");
  const hit = await lookup(body);
  // The hit is served with this request's own rewrite (the resolved model, as a miss gets it),
  // never with the alias another caller had echoed into its copy.
  const served = (await hit!.response.json()) as { model: string };
  assert.equal(served.model, "gpt-4o");
  // The stored entry keeps the upstream model.
  const signature = sem.generateSignature(
    "gpt-4o",
    body.messages,
    undefined,
    undefined,
    "k1",
    sem.outputContractOf(body),
    { provider: "openai", cacheByProvider: true }
  );
  const stored = sem.getCachedResponseEntry(signature)?.response as { model: string } | undefined;
  assert.equal(stored?.model, "upstream-model");
});

test("echoing the model into the answer does not change the manager's cached copy", async () => {
  const { SemanticCacheManager, resetSemanticCacheManager } =
    await import("../../open-sse/services/cache/semanticCacheManager.ts");
  const { MemoryVectorStore } = await import("../../open-sse/services/cache/memoryVectorStore.ts");
  const manager = new SemanticCacheManager(
    { enabled: true, backend: "memory", requireZeroTemperature: false },
    new MemoryVectorStore({ maxEntries: 10 })
  );
  resetSemanticCacheManager(manager);
  try {
    sem.clearCache();
    const body = { messages: [{ role: "user", content: "manager echo probe" }], temperature: 0 };
    const response = chatResponse("hi", "upstream-model");
    store(body, response);
    await new Promise((resolve) => setImmediate(resolve));
    echoModelInObject(response, "alias-requested-by-caller-A");
    const result = await manager.lookup({
      body,
      model: "gpt-4o",
      provider: "openai",
      apiKeyId: "k1",
    });
    assert.equal(result.hit, true, "expected a manager hit");
    assert.equal((result.entry!.response as { model: string }).model, "upstream-model");
  } finally {
    resetSemanticCacheManager(null);
  }
});

// Wiring: handleChatCore must key the cache write on the snapshot. A no-arg tool schema is
// rewritten in place by sanitize (an empty parameters object gains a placeholder property), so
// the second identical request only hits when the write used the original shape.
test("chat pipeline: a request with a no-arg tool is a cache HIT the second time", async () => {
  const { createChatPipelineHarness } = await import("../integration/_chatPipelineHarness.ts");
  const h = await createChatPipelineHarness("sem-cache-wiring");
  try {
    await h.resetStorage();
    await h.seedConnection("openai", { apiKey: ["test", "wiring", "key"].join("-") });
    let upstreamCalls = 0;
    globalThis.fetch = async () => {
      upstreamCalls++;
      return new Response(JSON.stringify(chatResponse("wired")), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    };
    const body = {
      model: "openai/gpt-4o",
      stream: false,
      temperature: 0,
      messages: [{ role: "user", content: `wiring ${crypto.randomUUID()}` }],
      tools: [
        {
          type: "function",
          function: { name: "ping", parameters: { type: "object", properties: {} } },
        },
      ],
    };
    const first = await h.handleChat(h.buildRequest({ body }));
    await first.text();
    const second = await h.handleChat(h.buildRequest({ body }));
    await second.text();
    assert.equal(first.headers.get("X-OmniRoute-Cache"), "MISS");
    assert.equal(second.headers.get("X-OmniRoute-Cache"), "HIT");
    assert.equal(upstreamCalls, 1);
  } finally {
    await h.cleanup();
  }
});

test("a memory hit counts the stored row through the hit-count batch, and the lib has no UPDATE semantic_cache", () => {
  const source = fs.readFileSync(
    new URL("../../src/lib/semanticCache.ts", import.meta.url),
    "utf8"
  );
  assert.doesNotMatch(source, /UPDATE\s+semantic_cache/);
  const memoryBranch = source.slice(
    source.indexOf("export function getCachedResponseEntry"),
    source.indexOf("// 2. Check SQLite")
  );
  assert.match(memoryBranch, /bufferCacheHitCount\(signature\)/);
});

test("the write snapshot is a top-level copy: nested values are not walked", () => {
  let nestedReads = 0;
  const body: Record<string, unknown> = {
    messages: [
      {
        role: "user",
        get content() {
          nestedReads++;
          return "hello";
        },
      },
    ],
    temperature: 0,
    max_output_tokens: 50,
  };
  const snapshot = snapshotBodyForCacheWrite(body);
  assert.notEqual(snapshot, body);
  assert.equal(nestedReads, 0, "a request that may not be cached must not pay for a deep copy");
  sanitizeChatRequestBody(body, "openai", "openai");
  assert.equal(snapshot.max_output_tokens, 50, "the snapshot keeps the field sanitize renamed");
  assert.equal(snapshot.max_tokens, undefined);
});

test("a body with a value that cannot be structured-cloned still gets its own snapshot", () => {
  const body: Record<string, unknown> = {
    messages: [{ role: "user", content: "hi" }],
    temperature: 0,
    max_output_tokens: 50,
    metadata: { notify() {} },
  };
  const snapshot = snapshotBodyForCacheWrite(body);
  assert.notEqual(snapshot, body);
  sanitizeChatRequestBody(body, "openai", "openai");
  assert.equal(snapshot.max_output_tokens, 50);
});

test("a model echoed into a nested response does not change the manager's cached copy", async () => {
  const { SemanticCacheManager, resetSemanticCacheManager } =
    await import("../../open-sse/services/cache/semanticCacheManager.ts");
  const { MemoryVectorStore } = await import("../../open-sse/services/cache/memoryVectorStore.ts");
  const manager = new SemanticCacheManager(
    { enabled: true, backend: "memory", requireZeroTemperature: false },
    new MemoryVectorStore({ maxEntries: 10 })
  );
  resetSemanticCacheManager(manager);
  try {
    sem.clearCache();
    const body = { messages: [{ role: "user", content: "nested echo probe" }], temperature: 0 };
    const answer = { id: "r1", response: { model: "upstream-model", output: [] } };
    store(body, answer);
    await new Promise((resolve) => setImmediate(resolve));
    echoModelInObject(answer, "alias-requested-by-caller-A");
    const result = await manager.lookup({
      body,
      model: "gpt-4o",
      provider: "openai",
      apiKeyId: "k1",
    });
    assert.equal(result.hit, true, "expected a manager hit");
    const cached = result.entry!.response as { response: { model: string } };
    assert.equal(cached.response.model, "upstream-model");
  } finally {
    resetSemanticCacheManager(null);
  }
});
