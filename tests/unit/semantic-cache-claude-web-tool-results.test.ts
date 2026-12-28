import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-claude-cache-"));
process.env.DATA_DIR = dataDir;

const { checkSemanticCache } = await import("../../open-sse/handlers/chatCore/semanticCache.ts");
const { storeSemanticCacheResponse } =
  await import("../../open-sse/handlers/chatCore/semanticCacheStore.ts");
const { getSemanticCacheManager, resetSemanticCacheManager } =
  await import("../../open-sse/services/cache/semanticCacheManager.ts");
const { resolveSemanticCacheConfig } = await import("../../open-sse/config/semanticCacheConfig.ts");
const { generateSignature, getCachedResponseEntry, outputContractOf, setCachedResponse } =
  await import("../../src/lib/semanticCache.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => {
  resetSemanticCacheManager();
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

const model = "claude-sonnet";
const provider = "claude";
const unavailable = {
  type: "web_search_tool_result",
  tool_use_id: "srvtoolu_fixture",
  content: { type: "web_search_tool_result_error", error_code: "unavailable" },
};
const fetchError = {
  type: "web_fetch_tool_result",
  tool_use_id: "srvtoolu_fetch_fixture",
  content: { type: "web_fetch_tool_result_error", error_code: "too_many_requests" },
};
const text = { type: "text", text: "Here is a usable answer." };
const searchCall = {
  type: "server_tool_use",
  id: unavailable.tool_use_id,
  name: "web_search",
  input: { query: "exercise the paired error fixture" },
};

function message(...content: unknown[]) {
  return {
    id: "msg_fixture",
    type: "message",
    role: "assistant",
    model,
    content,
    stop_reason: "end_turn",
    usage: { input_tokens: 1, output_tokens: 1 },
  };
}

function request(prompt: string) {
  return { messages: [{ role: "user", content: prompt }], temperature: 0, max_tokens: 30 };
}

function signature(body: ReturnType<typeof request>) {
  return generateSignature(model, body.messages, 0, undefined, undefined, outputContractOf(body), {
    provider,
    cacheByProvider: resolveSemanticCacheConfig().cacheByProvider,
  });
}

function lookup(body: ReturnType<typeof request>) {
  return checkSemanticCache({
    semanticCacheEnabled: true,
    body,
    clientRawRequest: { headers: {}, endpoint: "/v1/messages" },
    model,
    provider,
    stream: false,
    reqLogger: { logConvertedResponse: () => {} },
    effectiveServiceTier: undefined,
    pendingScope: { id: null, model, provider, connectionId: null },
    startTime: Date.now(),
    log: null,
    persistAttemptLogs: () => {},
  } as Parameters<typeof checkSemanticCache>[0]);
}

test("does not store error-only Claude web tool replies in either cache layer", (t) => {
  const write = t.mock.method(getSemanticCacheManager(), "store", async () => {});
  const body = request("store failure fixture");
  storeSemanticCacheResponse({
    enabled: true,
    body,
    headers: {},
    translatedResponse: message(unavailable, fetchError, { type: "text", text: "  " }),
    model,
    provider,
  });
  assert.equal(getCachedResponseEntry(signature(body)), null);
  const pairedBody = request("paired failure fixture");
  storeSemanticCacheResponse({
    enabled: true,
    body: pairedBody,
    headers: {},
    translatedResponse: message(searchCall, unavailable),
    model,
    provider,
  });
  assert.equal(getCachedResponseEntry(signature(pairedBody)), null);
  assert.equal(write.mock.callCount(), 0);
});

test("does not replay a previously stored error-only reply through the legacy cache", async () => {
  const body = request("stored failure fixture");
  const key = signature(body);
  setCachedResponse(key, model, message(unavailable, { type: "text", text: "(empty response)" }));
  assert.ok(getCachedResponseEntry(key), "the fixture must seed a legacy entry");
  assert.equal(await lookup(body), null);
});

test("error-only hits from the primary cache are not replayed", async (t) => {
  t.mock.method(getSemanticCacheManager(), "lookup", async () => ({
    hit: true,
    type: "exact",
    entry: { response: message(searchCall, unavailable) },
  }));
  assert.equal(await lookup(request("manager failure fixture")), null);
});

test("a meaningful mixed response and a valid empty search result remain cacheable", async (t) => {
  const write = t.mock.method(getSemanticCacheManager(), "store", async () => {});
  const samples = [
    message(searchCall, unavailable, text),
    message({ ...unavailable, content: [] }),
  ];
  for (const [index, translatedResponse] of samples.entries()) {
    const body = request(`valid cache fixture ${index}`);
    storeSemanticCacheResponse({
      enabled: true,
      body,
      headers: {},
      translatedResponse,
      model,
      provider,
    });
    const hit = await lookup(body);
    assert.ok(hit);
    assert.deepEqual(await hit.response.json(), translatedResponse);
  }
  assert.equal(write.mock.callCount(), samples.length);
});
