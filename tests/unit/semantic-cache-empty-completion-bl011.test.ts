// BL-011: the semantic cache must not keep (or replay) a chat completion that has nothing to
// give back. A stream summary is assembled even when the stream ended empty, because the
// empty-content verdict arrives after the summary is recorded; and a CLOVA tool-call stream
// summarised `finish_reason: "tool_calls"` without the call. Either one, once stored, was
// served to every identical temperature-0 request until the entry expired.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-bl011-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const semanticCache = await import("../../src/lib/semanticCache.ts");
const { storeStreamingSemanticCacheResponse } =
  await import("../../open-sse/handlers/chatCore/streamingSemanticCacheStore.ts");
const { storeSemanticCacheResponse } =
  await import("../../open-sse/handlers/chatCore/semanticCacheStore.ts");
const { checkSemanticCache } = await import("../../open-sse/handlers/chatCore/semanticCache.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { initTranslators } = await import("../../open-sse/translator/index.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { createStreamController, pipeWithDisconnect } =
  await import("../../open-sse/utils/streamHandler.ts");

initTranslators();

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

type Json = Record<string, unknown>;

const isEmpty = (response: unknown): boolean =>
  (
    semanticCache as unknown as { isEmptyChatCompletion: (r: unknown) => boolean }
  ).isEmptyChatCompletion(response);

const chat = (message: Json, finishReason = "stop"): Json => ({
  choices: [{ index: 0, message: { role: "assistant", ...message }, finish_reason: finishReason }],
  usage: { prompt_tokens: 5, completion_tokens: 3 },
});

const EMPTY_STOP = chat({ content: null });
const EMPTY_STRING_STOP = chat({ content: "" });
const TOOL_CALLS_WITHOUT_CALL = chat({ content: null }, "tool_calls");
const WITH_TEXT = chat({ content: "Hello" });
const ONLY_REASONING = chat({ content: null, reasoning_content: "thinking it over" });
const WITH_TOOL_CALL = chat(
  {
    content: null,
    tool_calls: [{ id: "call_1", type: "function", function: { name: "f", arguments: "{}" } }],
  },
  "tool_calls"
);
const TEXT_WITH_TOOL_CALLS_WITHOUT_CALL = chat({ content: "Let me check." }, "tool_calls");
const CLAUDE_EMPTY_MESSAGE: Json = { type: "message", role: "assistant", content: [] };
const CLAUDE_EMPTY_TEXT_BLOCK: Json = {
  type: "message",
  role: "assistant",
  content: [{ type: "text", text: "" }],
};
const RESPONSES_EMPTY_OUTPUT: Json = { object: "response", status: "completed", output: [] };

// ─── the helper ─────────────────────────────────────────────────────────────────

test("an assistant turn with no text, reasoning or tool call is empty", () => {
  assert.equal(isEmpty(EMPTY_STOP), true, "content null + stop");
  assert.equal(isEmpty(EMPTY_STRING_STOP), true, 'content "" is the same as null');
  assert.equal(isEmpty(TOOL_CALLS_WITHOUT_CALL), true, '"tool_calls" finish without the call');
});

test("text, reasoning and a real tool call are not empty", () => {
  assert.equal(isEmpty(WITH_TEXT), false);
  assert.equal(isEmpty(ONLY_REASONING), false);
  assert.equal(isEmpty(WITH_TOOL_CALL), false);
});

test("Claude and Responses bodies have no choices and are never taken for empty", () => {
  assert.equal(isEmpty(CLAUDE_EMPTY_MESSAGE), false);
  assert.equal(isEmpty(CLAUDE_EMPTY_TEXT_BLOCK), false);
  assert.equal(isEmpty(RESPONSES_EMPTY_OUTPUT), false);
  assert.equal(isEmpty({ choices: [] }), false, "no choice at all is left as it is");
  assert.equal(isEmpty(null), false);
});

const isUnreplayable = (response: unknown): boolean =>
  (
    semanticCache as unknown as { isUnreplayableChatCompletion: (r: unknown) => boolean }
  ).isUnreplayableChatCompletion(response);

test("a turn that finished on a tool call without the call is not replayable, even with text", () => {
  assert.equal(
    isUnreplayable(TEXT_WITH_TOOL_CALLS_WITHOUT_CALL),
    true,
    "text + tool_calls, no call"
  );
  assert.equal(isUnreplayable(TOOL_CALLS_WITHOUT_CALL), true);
  assert.equal(isUnreplayable(EMPTY_STOP), true, "an empty turn stays unreplayable");
  assert.equal(isUnreplayable(WITH_TOOL_CALL), false, "the call is there");
  assert.equal(isUnreplayable(WITH_TEXT), false);
  assert.equal(isUnreplayable(ONLY_REASONING), false);
  assert.equal(isUnreplayable(CLAUDE_EMPTY_MESSAGE), false);
});

// ─── the streaming store ───────────────────────────────────────────────────────────

function spyDeps() {
  const stored: Json[] = [];
  const deps = {
    isCacheableForWrite: () => true,
    isSmallEnoughForSemanticCache: () => true,
    generateSignature: () => "sig-bl011",
    setCachedResponse: (_sig: unknown, _model: string, body: Json) => stored.push(body),
  } as unknown as Parameters<typeof storeStreamingSemanticCacheResponse>[1];
  return { deps, stored };
}

function storeStreamed(streamResponseBody: Json): Json[] {
  const { deps, stored } = spyDeps();
  storeStreamingSemanticCacheResponse(
    {
      enabled: true,
      streamStatus: 200,
      streamResponseBody: { ...streamResponseBody, _streamed: true },
      body: { messages: [{ role: "user", content: "hi" }], temperature: 0 },
      headers: undefined,
      model: "m",
    },
    deps
  );
  return stored;
}

test("the streaming store skips an empty summary", () => {
  assert.equal(storeStreamed(EMPTY_STOP).length, 0, "content null + stop");
  assert.equal(storeStreamed(EMPTY_STRING_STOP).length, 0, 'content ""');
  assert.equal(storeStreamed(TOOL_CALLS_WITHOUT_CALL).length, 0, "tool_calls without the call");
  assert.equal(
    storeStreamed(TEXT_WITH_TOOL_CALLS_WITHOUT_CALL).length,
    0,
    "text + tool_calls without the call"
  );
});

test("the streaming store still keeps an answer with text or only reasoning", () => {
  assert.equal(storeStreamed(WITH_TEXT).length, 1);
  assert.equal(storeStreamed(ONLY_REASONING).length, 1);
});

test("the non-streaming store is unchanged: it still writes an empty body", () => {
  const stored: unknown[] = [];
  storeSemanticCacheResponse(
    {
      enabled: true,
      body: { messages: [{ role: "user", content: "hi" }], temperature: 0 },
      headers: undefined,
      translatedResponse: EMPTY_STOP,
      model: "m",
    },
    {
      isCacheableForWrite: () => true,
      isSmallEnoughForSemanticCache: () => true,
      generateSignature: () => "sig-bl011-json",
      setCachedResponse: (_s: unknown, _m: string, body: unknown) => stored.push(body),
    } as unknown as Parameters<typeof storeSemanticCacheResponse>[1]
  );
  assert.equal(stored.length, 1);
});

// ─── the read side ───────────────────────────────────────────────────────────────

async function lookup(body: Json, stream = false): Promise<unknown> {
  return checkSemanticCache({
    semanticCacheEnabled: true,
    body: { ...body, stream },
    clientRawRequest: { headers: {}, endpoint: "/v1/chat/completions" },
    model: body.model as string,
    provider: "openai",
    stream,
    reqLogger: { logConvertedResponse() {} },
    effectiveServiceTier: undefined,
    pendingScope: { id: null, model: body.model, provider: "openai", connectionId: null },
    startTime: Date.now(),
    log: { debug() {} },
    persistAttemptLogs() {},
    apiKeyId: null,
  } as unknown as Parameters<typeof checkSemanticCache>[0]);
}

function seedThroughJsonStore(body: Json, response: Json): void {
  // The non-streaming store still writes an empty body, so an empty entry can already be in
  // the cache, written before this change or by that path.
  storeSemanticCacheResponse({
    enabled: true,
    body: body as Parameters<typeof storeSemanticCacheResponse>[0]["body"],
    headers: {},
    translatedResponse: response,
    model: body.model as string,
    provider: "openai",
  });
}

test("unfinished background Responses snapshots are miss-on-read and not cached", () => {
  const body = {
    model: "gpt-6.3-astra",
    input: "background work",
    background: true,
    temperature: 0,
  };
  const snapshot = {
    id: "resp_bg_unfinished",
    object: "response",
    status: "in_progress",
    output: [],
  };
  const stored: unknown[] = [];
  storeSemanticCacheResponse(
    {
      enabled: true,
      body,
      headers: undefined,
      translatedResponse: snapshot,
      model: "gpt-6.3-astra",
      provider: "openai",
    },
    {
      isCacheableForWrite: () => true,
      isSmallEnoughForSemanticCache: () => true,
      generateSignature: () => "sig-bl011-unfinished",
      setCachedResponse: (_sig: unknown, _model: string, response: unknown) =>
        stored.push(response),
    } as unknown as Parameters<typeof storeSemanticCacheResponse>[1]
  );
  assert.equal(stored.length, 0);
  const helper = semanticCache as unknown as {
    isUnfinishedBackgroundResponse: (response: unknown) => boolean;
  };
  assert.equal(helper.isUnfinishedBackgroundResponse(snapshot), true);
  assert.equal(helper.isUnfinishedBackgroundResponse({ ...snapshot, status: "queued" }), true);
  assert.equal(helper.isUnfinishedBackgroundResponse({ ...snapshot, status: "completed" }), false);
});

test("an empty entry already in the cache is not served, in JSON or in SSE", async () => {
  const body = {
    model: "gpt-4o",
    messages: [{ role: "user", content: "bl011 empty" }],
    temperature: 0,
  };
  seedThroughJsonStore(body, { id: "x", object: "chat.completion", ...EMPTY_STOP });
  assert.equal(await lookup(body), null, "JSON request: miss");
  assert.equal(await lookup(body, true), null, "SSE request: miss");
});

test("an entry that lost its tool call is not served, even with text", async () => {
  const body = {
    model: "gpt-4o",
    messages: [{ role: "user", content: "bl011 text then lost call" }],
    temperature: 0,
  };
  seedThroughJsonStore(body, {
    id: "x",
    object: "chat.completion",
    ...TEXT_WITH_TOOL_CALLS_WITHOUT_CALL,
  });
  assert.equal(await lookup(body), null, "JSON request: miss");
  assert.equal(await lookup(body, true), null, "SSE request: miss");
});

test("the legacy lookup counts an empty entry as a miss: no hit, no tokens saved, no promotion", async () => {
  // The manager layer is off by default, so the legacy lookup serves every default install.
  const body = {
    model: "gpt-4o",
    messages: [{ role: "user", content: "bl011 legacy accounting" }],
    temperature: 0,
  };
  seedThroughJsonStore(body, { id: "bl011-legacy", object: "chat.completion", ...EMPTY_STOP });
  const hitCount = () =>
    (
      core
        .getDbInstance()
        .prepare("SELECT hit_count FROM semantic_cache WHERE response LIKE '%bl011-legacy%'")
        .get() as { hit_count: number }
    ).hit_count;

  const fromMemory = semanticCache.getCacheStats();
  assert.equal(await lookup(body), null);
  const afterMemory = semanticCache.getCacheStats();
  assert.equal(afterMemory.hits, fromMemory.hits, "memory tier: no hit");
  assert.equal(afterMemory.tokensSaved, fromMemory.tokensSaved, "memory tier: no tokens saved");
  assert.equal(afterMemory.misses, fromMemory.misses + 1, "memory tier: one miss");

  semanticCache.clearMemoryCache();
  const fromDb = semanticCache.getCacheStats();
  assert.equal(await lookup(body), null);
  const afterDb = semanticCache.getCacheStats();
  assert.equal(afterDb.hits, fromDb.hits, "SQLite tier: no hit");
  assert.equal(afterDb.tokensSaved, fromDb.tokensSaved, "SQLite tier: no tokens saved");
  assert.equal(afterDb.misses, fromDb.misses + 1, "SQLite tier: one miss");
  assert.equal(afterDb.memoryEntries, fromDb.memoryEntries, "not promoted to memory");
  assert.equal(hitCount(), 0, "the entry's hit_count does not move");
});

test("a non-empty entry is still served", async () => {
  const body = {
    model: "gpt-4o",
    messages: [{ role: "user", content: "bl011 text" }],
    temperature: 0,
  };
  seedThroughJsonStore(body, { id: "y", object: "chat.completion", ...WITH_TEXT });
  assert.notEqual(await lookup(body), null);
});

// ─── end to end: a CLOVA stream through the summary and the cache ──────────────────────────────

const encoder = new TextEncoder();
const clovaFrame = (event: string, payload: Json) =>
  `id: x\nevent: ${event}\ndata: ${JSON.stringify(payload)}\n\n`;

async function clovaSummary(frames: string[], reqBody: Json): Promise<Json> {
  let summary: Json | undefined;
  const upstream = new Response(
    new ReadableStream({
      start(controller) {
        for (const frame of frames) controller.enqueue(encoder.encode(frame));
        controller.close();
      },
    }),
    { status: 200, headers: { "content-type": "text/event-stream" } }
  );
  const transform = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.CLOVA,
    sourceFormat: FORMATS.OPENAI,
    clientResponseFormat: FORMATS.OPENAI,
    provider: "clova-studio",
    model: "HCX-005",
    connectionId: "c",
    body: reqBody,
    onComplete: (s: Json) => {
      summary = s;
    },
  } as unknown as Parameters<typeof createSSEStream>[0]);
  const controller = createStreamController({
    provider: "clova-studio",
    model: "HCX-005",
    clientResponseFormat: FORMATS.OPENAI,
  } as unknown as Parameters<typeof createStreamController>[0]);
  await new Response(pipeWithDisconnect(upstream, transform, controller)).text();
  assert.ok(summary, "the stream recorded a summary");
  return summary as Json;
}

async function storeAndLookup(summary: Json, reqBody: Json): Promise<unknown> {
  storeStreamingSemanticCacheResponse({
    enabled: true,
    streamStatus: summary.status as number,
    streamResponseBody: summary.responseBody as Json,
    body: reqBody as Parameters<typeof storeStreamingSemanticCacheResponse>[0]["body"],
    headers: {},
    model: "HCX-005",
    provider: "clova-studio",
    streamUsage: summary.usage as Json,
  });
  await new Promise((resolve) => setTimeout(resolve, 50));
  return checkSemanticCache({
    semanticCacheEnabled: true,
    body: { ...reqBody, stream: false },
    clientRawRequest: { headers: {}, endpoint: "/v1/chat/completions" },
    model: "HCX-005",
    provider: "clova-studio",
    stream: false,
    reqLogger: { logConvertedResponse() {} },
    effectiveServiceTier: undefined,
    pendingScope: { id: null, model: "HCX-005", provider: "clova-studio", connectionId: null },
    startTime: Date.now(),
    log: { debug() {} },
    persistAttemptLogs() {},
    apiKeyId: null,
  } as unknown as Parameters<typeof checkSemanticCache>[0]);
}

test("a CLOVA tool-call stream does not leave a cached turn without the call", async () => {
  const tools = [
    {
      type: "function",
      function: { name: "get_weather", parameters: { type: "object", properties: {} } },
    },
  ];
  const reqBody = {
    model: "HCX-005",
    messages: [{ role: "user", content: "bl011 weather in Seoul?" }],
    temperature: 0,
    tools,
    stream: true,
  };
  const call = { id: "call_abc", type: "function", function: { name: "get_weather" } };
  const summary = await clovaSummary(
    [
      clovaFrame("token", {
        message: { role: "assistant", content: "", toolCalls: [call] },
        finishReason: null,
      }),
      clovaFrame("result", {
        message: {
          role: "assistant",
          content: "",
          toolCalls: [{ ...call, function: { name: "get_weather", arguments: { city: "Seoul" } } }],
        },
        finishReason: "tool_calls",
        usage: { promptTokens: 30, completionTokens: 12, totalTokens: 42 },
      }),
    ],
    reqBody
  );
  assert.equal(await storeAndLookup(summary, reqBody), null);
});

test("a CLOVA stream with text before its tool call does not leave a cached turn without the call", async () => {
  const tools = [
    {
      type: "function",
      function: { name: "get_weather", parameters: { type: "object", properties: {} } },
    },
  ];
  const reqBody = {
    model: "HCX-005",
    messages: [{ role: "user", content: "bl011 check the weather in Seoul first" }],
    temperature: 0,
    tools,
    stream: true,
  };
  const call = { id: "call_def", type: "function", function: { name: "get_weather" } };
  const summary = await clovaSummary(
    [
      clovaFrame("token", {
        message: { role: "assistant", content: "Let me check." },
        finishReason: null,
      }),
      clovaFrame("token", {
        message: { role: "assistant", content: "", toolCalls: [call] },
        finishReason: null,
      }),
      clovaFrame("result", {
        message: {
          role: "assistant",
          content: "Let me check.",
          toolCalls: [{ ...call, function: { name: "get_weather", arguments: { city: "Seoul" } } }],
        },
        finishReason: "tool_calls",
        usage: { promptTokens: 30, completionTokens: 12, totalTokens: 42 },
      }),
    ],
    reqBody
  );
  assert.equal(await storeAndLookup(summary, reqBody), null);
});

test("a CLOVA stream that ended empty does not leave an empty cached turn", async () => {
  const reqBody = {
    model: "HCX-005",
    messages: [{ role: "user", content: "bl011 say nothing" }],
    temperature: 0,
    stream: true,
  };
  const summary = await clovaSummary(
    [
      clovaFrame("result", {
        message: { role: "assistant", content: "" },
        finishReason: "stop",
        usage: { promptTokens: 5, completionTokens: 0, totalTokens: 5 },
      }),
    ],
    reqBody
  );
  assert.equal(await storeAndLookup(summary, reqBody), null);
});
