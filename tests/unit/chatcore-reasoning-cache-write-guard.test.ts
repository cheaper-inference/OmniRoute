// Integration guard for the reasoning-cache write gate.
// The predicate is tested in isolation in chatCore-reasoning-cache-guard.test.ts; this
// file proves handleChatCore's ACTUAL call sites are wired to it, for both the
// non-streaming and streaming response paths, via the cache's own observable side
// effect (no spying on cacheReasoningFromAssistantMessage — same convention as
// tests/unit/chatcore-sanitization.test.ts and
// tests/unit/combo-context-overflow-compression-probe.test.ts: mock fetch, call the
// real handleChatCore, assert real behavior).
//
// Deepseek is also a replay provider (proven by the predicate test), but its wire
// format is openai-responses — a plain openai chat.completion mock would hit
// MALFORMED-200 and never reach the cache write. xiaomi-mimo serves the same
// predicate (REASONING_REPLAY_PROVIDERS member) while staying on the openai wire
// format, so both the non-streaming JSON mock and the streaming chat.completion.chunk
// SSE mock exercise the passthrough path with minimal translation noise.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { cleanupTempDataDir } from "../_setup/tempDataDir.ts";

const TEST_DATA_DIR = fs.mkdtempSync(
  path.join(os.tmpdir(), "omniroute-chatcore-reasoning-cache-write-guard-")
);
process.env.DATA_DIR = TEST_DATA_DIR;

const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { buildReasoningCacheScope, buildToolCallCacheKey, lookupReasoning, clearReasoningCacheAll } =
  await import("../../open-sse/services/reasoningCache.ts");
// These requests carry no API key or session, so entries belong to the local scope.
const lookupLocal = (id: string, provider: string, model: string) =>
  lookupReasoning(
    buildToolCallCacheKey(buildReasoningCacheScope(undefined, null), id, provider, model),
    provider,
    model
  );
const core = await import("../../src/lib/db/core.ts");

function noopLog() {
  return { debug() {}, info() {}, warn() {}, error() {} };
}

function nonStreamingUpstreamResponse(toolCallId: string, model: string) {
  return new Response(
    JSON.stringify({
      id: "chatcmpl-reasoning-cache-guard",
      object: "chat.completion",
      model,
      choices: [
        {
          index: 0,
          message: {
            role: "assistant",
            content: null,
            reasoning_content: "because the guard test says so",
            tool_calls: [
              { id: toolCallId, type: "function", function: { name: "noop", arguments: "{}" } },
            ],
          },
          finish_reason: "tool_calls",
        },
      ],
      usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
    }),
    { status: 200, headers: { "content-type": "application/json" } }
  );
}

function streamingUpstreamResponse(toolCallId: string) {
  const firstChunk = {
    id: "chatcmpl-reasoning-cache-stream-guard",
    object: "chat.completion.chunk",
    model: "probe",
    choices: [
      {
        index: 0,
        delta: {
          role: "assistant",
          reasoning_content: "because the guard test says so",
          tool_calls: [
            {
              index: 0,
              id: toolCallId,
              type: "function",
              function: { name: "noop", arguments: "{}" },
            },
          ],
        },
        finish_reason: null,
      },
    ],
  };
  const secondChunk = {
    id: "chatcmpl-reasoning-cache-stream-guard",
    object: "chat.completion.chunk",
    model: "probe",
    choices: [{ index: 0, delta: {}, finish_reason: "tool_calls" }],
  };
  const sseBody =
    `data: ${JSON.stringify(firstChunk)}\n\n` +
    `data: ${JSON.stringify(secondChunk)}\n\n` +
    "data: [DONE]\n\n";
  return new Response(sseBody, {
    status: 200,
    headers: { "content-type": "text/event-stream" },
  });
}

async function invokeChatCoreNonStreaming(provider: string, model: string, toolCallId: string) {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => nonStreamingUpstreamResponse(toolCallId, model);
  try {
    const body = { model, messages: [{ role: "user", content: "call the tool" }], stream: false };
    await handleChatCore({
      body,
      modelInfo: { provider, model, extendedContext: false },
      credentials: { apiKey: "sk-test", providerSpecificData: {} },
      log: noopLog(),
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body,
        headers: new Headers({ accept: "application/json" }),
      },
      userAgent: "unit-test",
    } as never);
  } finally {
    globalThis.fetch = originalFetch;
  }
}

async function invokeChatCoreStreaming(provider: string, model: string, toolCallId: string) {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => streamingUpstreamResponse(toolCallId);
  try {
    const body = { model, messages: [{ role: "user", content: "call the tool" }], stream: true };
    const result = await handleChatCore({
      body,
      modelInfo: { provider, model, extendedContext: false },
      credentials: { apiKey: "sk-test", providerSpecificData: {} },
      log: noopLog(),
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body,
        headers: new Headers({ accept: "text/event-stream" }),
      },
      userAgent: "unit-test",
    } as never);
    // Drain the streaming response to trigger onStreamComplete (the cache write callback fires on flush/close)
    if (result.success && result.response?.body) {
      const reader = result.response.body.getReader();
      const decoder = new TextDecoder();
      let text = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) text += decoder.decode(value as Uint8Array, { stream: true });
      }
      await new Promise((resolve) => setImmediate(resolve));
      void text;
    } else if (result.success) {
      try {
        await result.response.text();
        await new Promise((resolve) => setImmediate(resolve));
      } catch {}
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
}

async function invokeTwoTurnNonStreamingToolReplay(input: {
  provider: string;
  model: string;
  toolCallId: string;
  reasoning: string;
  providerSpecificData?: Record<string, unknown>;
  expectedUpstreamModel?: string;
}): Promise<Array<Record<string, unknown>>> {
  const originalFetch = globalThis.fetch;
  const upstreamBodies: Array<Record<string, unknown>> = [];
  let callIndex = 0;
  globalThis.fetch = async (_requestUrl, init = {}) => {
    upstreamBodies.push(JSON.parse(String(init.body ?? "{}")) as Record<string, unknown>);
    callIndex += 1;
    const message =
      callIndex === 1
        ? {
            role: "assistant",
            content: null,
            reasoning_content: input.reasoning,
            tool_calls: [
              {
                id: input.toolCallId,
                type: "function",
                function: { name: "ls", arguments: "{}" },
              },
            ],
          }
        : { role: "assistant", content: "done" };
    return new Response(
      JSON.stringify({
        id: `chatcmpl-two-turn-${callIndex}`,
        object: "chat.completion",
        created: 0,
        model: input.model,
        choices: [
          {
            index: 0,
            message,
            finish_reason: callIndex === 1 ? "tool_calls" : "stop",
          },
        ],
        usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  };
  try {
    const tools = [
      {
        type: "function",
        function: { name: "ls", parameters: { type: "object", properties: {} } },
      },
    ];
    const turnOneBody = {
      model: input.model,
      stream: false,
      max_tokens: 64,
      tools,
      messages: [{ role: "user", content: "list files" }],
    };
    const first = await handleChatCore({
      body: structuredClone(turnOneBody),
      modelInfo: {
        provider: input.provider,
        model: input.model,
        extendedContext: false,
        targetFormat: "openai",
      },
      credentials: {
        apiKey: "sk-test",
        providerSpecificData: input.providerSpecificData ?? {},
      },
      log: noopLog(),
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body: structuredClone(turnOneBody),
        headers: new Headers({ "content-type": "application/json" }),
      },
      userAgent: "unit-test",
    } as never);
    assert.equal(first.success, true, "turn 1 must dispatch");
    await first.response?.body?.cancel?.().catch(() => {});

    if (input.expectedUpstreamModel) {
      assert.equal(
        upstreamBodies[0]?.model,
        input.expectedUpstreamModel,
        "the request must exercise the effective upstream model"
      );
    }

    const turnTwoBody = {
      model: input.model,
      stream: false,
      max_tokens: 64,
      tools,
      messages: [
        { role: "user", content: "list files" },
        {
          role: "assistant",
          content: null,
          tool_calls: [
            {
              id: input.toolCallId,
              type: "function",
              function: { name: "ls", arguments: "{}" },
            },
          ],
        },
        { role: "tool", tool_call_id: input.toolCallId, content: "ok" },
      ],
    };
    const second = await handleChatCore({
      body: structuredClone(turnTwoBody),
      modelInfo: {
        provider: input.provider,
        model: input.model,
        extendedContext: false,
        targetFormat: "openai",
      },
      credentials: {
        apiKey: "sk-test",
        providerSpecificData: input.providerSpecificData ?? {},
      },
      log: noopLog(),
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body: structuredClone(turnTwoBody),
        headers: new Headers({ "content-type": "application/json" }),
      },
      userAgent: "unit-test",
    } as never);
    assert.equal(second.success, true, "turn 2 must dispatch");
    await second.response?.body?.cancel?.().catch(() => {});
  } finally {
    globalThis.fetch = originalFetch;
  }
  return upstreamBodies;
}

function assistantFromUpstreamBody(body: Record<string, unknown> | undefined) {
  const messages = Array.isArray(body?.messages)
    ? (body!.messages as Array<Record<string, unknown>>)
    : [];
  return messages.find((message) => message.role === "assistant");
}

test.after(async () => {
  try {
    core.resetDbInstance();
  } catch {}
  try {
    clearReasoningCacheAll();
  } catch {}
  await cleanupTempDataDir(TEST_DATA_DIR);
});

test("non-streaming: a replay provider (xiaomi-mimo) populates the reasoning cache", async () => {
  const id = "tc-reasoning-cache-nonstream-mimo";
  assert.equal(lookupLocal(id, "xiaomi-mimo", "mimo-v1"), null);
  await invokeChatCoreNonStreaming("xiaomi-mimo", "mimo-v1", id);
  assert.equal(lookupLocal(id, "xiaomi-mimo", "mimo-v1"), "because the guard test says so");
});

test("non-streaming: a non-replay provider (openai) does NOT populate the reasoning cache", async () => {
  const id = "tc-reasoning-cache-nonstream-openai";
  assert.equal(lookupLocal(id, "openai", "gpt-5.1"), null);
  await invokeChatCoreNonStreaming("openai", "gpt-5.1", id);
  assert.equal(lookupLocal(id, "openai", "gpt-5.1"), null);
});

test("streaming: a replay provider (xiaomi-mimo) populates the reasoning cache", async () => {
  const id = "tc-reasoning-cache-stream-mimo";
  assert.equal(lookupLocal(id, "xiaomi-mimo", "mimo-v1"), null);
  await invokeChatCoreStreaming("xiaomi-mimo", "mimo-v1", id);
  assert.equal(lookupLocal(id, "xiaomi-mimo", "mimo-v1"), "because the guard test says so");
});

test("streaming: a non-replay provider (openai) does NOT populate the reasoning cache", async () => {
  const id = "tc-reasoning-cache-stream-openai";
  assert.equal(lookupLocal(id, "openai", "gpt-5.1"), null);
  await invokeChatCoreStreaming("openai", "gpt-5.1", id);
  assert.equal(lookupLocal(id, "openai", "gpt-5.1"), null);
});

test("non-streaming: an effort-variant model replays reasoning captured under the requested model", async () => {
  clearReasoningCacheAll();
  const provider = "kimi-coding-apikey";
  const model = "kimi-k3-high";
  const toolCallId = "call_effort_variant_replay";
  const reasoning = "reasoning captured before the effort suffix is normalized";
  const upstreamBodies = await invokeTwoTurnNonStreamingToolReplay({
    provider,
    model,
    toolCallId,
    reasoning,
    providerSpecificData: { _omnirouteKimiTargetFormat: "openai" },
    expectedUpstreamModel: "k3",
  });

  assert.equal(lookupLocal(toolCallId, provider, model), reasoning);
  assert.equal(lookupLocal(toolCallId, provider, "k3"), null);
  assert.equal(
    assistantFromUpstreamBody(upstreamBodies[1])?.reasoning_content,
    reasoning,
    "turn 2 must replay the reasoning captured on turn 1"
  );
});

test("non-streaming: a lifecycle alias replays reasoning captured under the requested alias", async () => {
  clearReasoningCacheAll();
  const provider = "moonshot";
  const model = "kimi-k2";
  const toolCallId = "call_lifecycle_alias_replay";
  const reasoning = "reasoning captured before the lifecycle alias is resolved";
  const upstreamModel = "moonshotai/Kimi-K" + "2";
  const upstreamBodies = await invokeTwoTurnNonStreamingToolReplay({
    provider,
    model,
    toolCallId,
    reasoning,
    expectedUpstreamModel: upstreamModel,
  });

  assert.equal(lookupLocal(toolCallId, provider, model), reasoning);
  assert.equal(lookupLocal(toolCallId, provider, upstreamModel), null);
  assert.equal(
    assistantFromUpstreamBody(upstreamBodies[1])?.reasoning_content,
    reasoning,
    "turn 2 must replay the reasoning captured on turn 1"
  );
});
