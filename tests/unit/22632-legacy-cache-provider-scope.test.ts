/**
 * #22632 -- with `cacheByProvider` on (the default), the dual-layer
 * SemanticCacheManager keys entries by provider, but the legacy signature store did
 * not: a temperature-0 response cached for provider A was served to provider B for the
 * same model id. Every response is written to both stores, so on a manager miss the
 * legacy lookup hit the other provider's entry.
 *
 * These tests pin the scoping at both ends:
 *  - a provider-scoped write is NOT readable by another provider;
 *  - the same provider still hits (write/read symmetry survives the fix);
 *  - with `OMNIROUTE_SEMANTIC_CACHE_BY_PROVIDER=false` the scoping collapses back to
 *    the shared "*" bucket, so cross-provider serving returns;
 *  - the streaming write path follows the same scoping.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-22632-cache-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "22632-cache-test-secret";

const ENV_FLAG = "OMNIROUTE_SEMANTIC_CACHE_BY_PROVIDER";

const core = await import("../../src/lib/db/core.ts");
const nonStreamingStore = await import("../../open-sse/handlers/chatCore/semanticCacheStore.ts");
const streamingStore =
  await import("../../open-sse/handlers/chatCore/streamingSemanticCacheStore.ts");
const cacheRead = await import("../../open-sse/handlers/chatCore/semanticCache.ts");

const BODY = {
  model: "gemma4:31b",
  temperature: 0,
  messages: [{ role: "user", content: "Summarize this document." }],
};

const RESPONSE = {
  id: "chatcmpl-22632",
  object: "chat.completion",
  choices: [
    { index: 0, finish_reason: "stop", message: { role: "assistant", content: "ANSWER-22632" } },
  ],
  usage: { prompt_tokens: 3, completion_tokens: 2, total_tokens: 5 },
};

async function writeNonStreaming(provider: string) {
  nonStreamingStore.storeSemanticCacheResponse({
    enabled: true,
    body: BODY,
    headers: null,
    translatedResponse: RESPONSE,
    model: BODY.model,
    provider,
    usage: RESPONSE.usage,
    originalCostUsd: 0,
  });
}

async function readFor(provider: string): Promise<{ success: boolean } | null> {
  return cacheRead.checkSemanticCache({
    semanticCacheEnabled: true,
    body: BODY,
    clientRawRequest: { headers: null, endpoint: null },
    model: BODY.model,
    provider,
    stream: false,
    reqLogger: { logConvertedResponse: () => {} },
    effectiveServiceTier: null,
    pendingScope: { id: null, model: BODY.model, provider, connectionId: null },
    startTime: Date.now(),
    log: null,
    persistAttemptLogs: () => {},
    apiKeyId: undefined,
    cacheDefaultMode: null,
    videoTranscriptSensitive: false,
  }) as unknown as { success: boolean } | null;
}

async function hitBodyText(provider: string): Promise<string> {
  const hit = await readFor(provider);
  assert.ok(hit, `expected a cache hit for ${provider}`);
  assert.equal(hit.success, true);
  return await hit.response.text();
}

test.beforeEach(() => {
  delete process.env[ENV_FLAG];
});

test.after(async () => {
  delete process.env[ENV_FLAG];
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a response cached for one provider is not served to another provider", async () => {
  await writeNonStreaming("provider-a");
  const hit = await readFor("provider-b");
  assert.equal(hit, null, "provider B must not receive provider A's cached temperature-0 body");
});

test("the same provider still hits the legacy store", async () => {
  await writeNonStreaming("provider-a-same");
  const body = await hitBodyText("provider-a-same");
  assert.equal(JSON.parse(body).choices[0].message.content, "ANSWER-22632");
});

test("with cacheByProvider disabled the shared bucket still serves across providers", async () => {
  process.env[ENV_FLAG] = "false";
  await writeNonStreaming("provider-c");
  const body = await hitBodyText("provider-d");
  assert.equal(JSON.parse(body).choices[0].message.content, "ANSWER-22632");
});

test("the streaming write path is provider-scoped too", async () => {
  streamingStore.storeStreamingSemanticCacheResponse({
    enabled: true,
    streamStatus: 200,
    streamResponseBody: RESPONSE,
    body: BODY,
    headers: null,
    model: BODY.model,
    provider: "provider-stream-a",
    apiKeyId: undefined,
    log: null,
  });

  const crossHit = await readFor("provider-stream-b");
  assert.equal(crossHit, null, "streamed entries must not leak across providers either");

  const body = await hitBodyText("provider-stream-a");
  assert.equal(JSON.parse(body).choices[0].message.content, "ANSWER-22632");
});
