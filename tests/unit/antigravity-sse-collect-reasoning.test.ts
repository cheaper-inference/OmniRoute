/**
 * A non-stream chat request to Antigravity (or any Gemini-family SSE upstream that is buffered into one
 * JSON answer) dropped every `thought: true` part, so the answer had no `reasoning_content`, while the same
 * upstream answer streamed to a stream client (gemini-to-openai) or returned as plain JSON
 * (responseTranslator) carries it. Two buffering sites: the Antigravity executor (sseCollect.ts) and
 * parseSSEToGeminiResponse (sseParser/geminiResponse.ts). Thought fragments arrive in separate SSE events,
 * so they are joined as they came, like the streamed deltas.
 */
import assert from "node:assert/strict";
import test from "node:test";

import {
  processAntigravitySSEPayload,
  type AntigravityCollectedStream,
} from "../../open-sse/executors/antigravity/sseCollect.ts";
import { AntigravityExecutor } from "../../open-sse/executors/antigravity.ts";
import { parseSSEToGeminiResponse } from "../../open-sse/handlers/sseParser/geminiResponse.ts";

// The chat handler starts background reads that can outlive a test. This fetch stays in place for
// the whole file: the helpers below and the harness put it back, never the real one.
globalThis.fetch = (async () => Response.json({})) as typeof fetch;

type Part = Record<string, unknown>;
const event = (parts: Part[], finishReason?: string, usageMetadata?: Record<string, unknown>) =>
  `data: ${JSON.stringify({
    response: {
      candidates: [
        { content: { role: "model", parts }, ...(finishReason ? { finishReason } : {}) },
      ],
      ...(usageMetadata ? { usageMetadata } : {}),
    },
  })}\n\n`;

const USAGE = {
  promptTokenCount: 5,
  candidatesTokenCount: 2,
  thoughtsTokenCount: 4,
  totalTokenCount: 11,
};
const SSE =
  event([{ text: "thinking ", thought: true }]) +
  event([{ text: "about it", thought: true }]) +
  event([{ text: "Answer" }], "STOP", USAGE);

function emptyCollected(): AntigravityCollectedStream {
  return { textContent: "", finishReason: "", toolCalls: [], usage: null, remainingCredits: null };
}

test("sseCollect: thought parts are collected as reasoning, not as content", () => {
  const collected = emptyCollected();
  for (const block of SSE.split("\n\n").filter(Boolean)) {
    processAntigravitySSEPayload(block.slice("data: ".length), collected);
  }
  assert.equal(collected.reasoningContent, "thinking about it");
  assert.equal(collected.textContent, "Answer");
});

test("sseCollect: a thought before a native tool call keeps both", () => {
  const collected = emptyCollected();
  processAntigravitySSEPayload(
    JSON.stringify({
      response: {
        candidates: [
          {
            content: {
              parts: [
                { text: "plan the call", thought: true },
                { functionCall: { name: "lookup", args: { q: "x" } } },
              ],
            },
          },
        ],
      },
    }),
    collected
  );
  assert.equal(collected.reasoningContent, "plan the call");
  assert.equal(collected.toolCalls.length, 1);
  assert.equal(collected.textContent, "");
});

test("sseCollect: a stream without thought parts has no reasoning", () => {
  const collected = emptyCollected();
  processAntigravitySSEPayload(
    JSON.stringify({ response: { candidates: [{ content: { parts: [{ text: "Hi" }] } }] } }),
    collected
  );
  assert.ok(!collected.reasoningContent);
  assert.equal(collected.textContent, "Hi");
});

async function runExecutor(sse: string, stream: boolean) {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response(sse, {
      status: 200,
      headers: { "content-type": "text/event-stream" },
    })) as typeof fetch;
  try {
    const result = await new AntigravityExecutor().execute({
      model: "gemini-3.8-flash",
      body: {
        model: "gemini-3.8-flash",
        request: { contents: [{ role: "user", parts: [{ text: "hi" }] }] },
      },
      stream,
      credentials: {
        accessToken: "token",
        projectId: "p",
        providerSpecificData: { projectId: "p" },
      },
      log: { debug() {}, info() {}, warn() {}, error() {} },
    } as never);
    return result.response;
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("AntigravityExecutor stream:false returns reasoning_content, content and reasoning usage", async () => {
  const response = await runExecutor(SSE, false);
  assert.match(response.headers.get("content-type") ?? "", /application\/json/);
  const body = (await response.json()) as {
    choices: Array<{ message: Record<string, unknown> }>;
    usage?: { completion_tokens_details?: { reasoning_tokens?: number } };
  };
  const message = body.choices[0].message;
  assert.equal(message.content, "Answer");
  assert.equal(message.reasoning_content, "thinking about it");
  assert.equal(body.usage?.completion_tokens_details?.reasoning_tokens, 4);
});

test("AntigravityExecutor stream:false without thought parts has no reasoning_content", async () => {
  const response = await runExecutor(event([{ text: "Hi" }], "STOP"), false);
  const body = (await response.json()) as { choices: Array<{ message: Record<string, unknown> }> };
  assert.equal(body.choices[0].message.content, "Hi");
  assert.ok(!("reasoning_content" in body.choices[0].message));
});

test("AntigravityExecutor stream:false keeps a reply with only thoughts empty", async () => {
  const thought = [{ text: "still thinking", thought: true }];
  for (const [name, sse] of [
    ["cut while thinking", event(thought)],
    ["STOP", event(thought, "STOP", USAGE)],
    ["MAX_TOKENS", event(thought, "MAX_TOKENS", USAGE)],
  ]) {
    const response = await runExecutor(sse, false);
    const body = (await response.json()) as {
      choices: Array<{ message: Record<string, unknown> }>;
    };
    assert.equal(body.choices[0].message.content, "", name);
    assert.ok(!("reasoning_content" in body.choices[0].message), name);
  }
});

test("parseSSEToGeminiResponse returns reasoning_content for thought parts", () => {
  const parsed = parseSSEToGeminiResponse(SSE, "gemini-3.8-flash") as {
    choices: Array<{ message: Record<string, unknown> }>;
  };
  assert.equal(parsed.choices[0].message.content, "Answer");
  assert.equal(parsed.choices[0].message.reasoning_content, "thinking about it");
});

test("parseSSEToGeminiResponse without thought parts has no reasoning_content", () => {
  const parsed = parseSSEToGeminiResponse(event([{ text: "Hi" }], "STOP"), "m") as {
    choices: Array<{ message: Record<string, unknown> }>;
  };
  assert.equal(parsed.choices[0].message.content, "Hi");
  assert.ok(!("reasoning_content" in parsed.choices[0].message));
});

test("a non-stream chat request through the chat handler carries reasoning_content", async () => {
  const { createChatPipelineHarness } = await import("../integration/_chatPipelineHarness.ts");
  const harness = await createChatPipelineHarness("antigravity-buffered-thoughts");
  const providersDb = await import("../../src/lib/db/providers.ts");
  // The egress address probe does not use fetch.
  const { _setEgressProbeForTests } = await import("../../src/lib/proxyEgress.ts");
  _setEgressProbeForTests(async () => ({ ip: "192.0.2.1", latencyMs: 0 }));
  const antigravityVersion = await import("../../open-sse/services/antigravityVersion.ts");
  antigravityVersion.seedAntigravityIdeVersionCache("2026.04.17-buffered-thoughts");
  antigravityVersion.seedAntigravityCliVersionCache("2026.04.17-buffered-thoughts");
  try {
    await providersDb.createProviderConnection({
      provider: "antigravity",
      authType: "oauth",
      name: "antigravity-buffered-thoughts",
      email: "thoughts@example.test",
      accessToken: "test-access-token",
      refreshToken: "test-refresh-token",
      expiresAt: new Date(Date.now() + 3600_000).toISOString(),
      providerSpecificData: { projectId: "p" },
      projectId: "p",
      isActive: true,
      testStatus: "active",
    });
    globalThis.fetch = async () =>
      new Response(SSE, { status: 200, headers: { "content-type": "text/event-stream" } });

    const response = await harness.handleChat(
      harness.buildRequest({
        body: {
          model: "antigravity/gemini-3.8-flash",
          stream: false,
          messages: [{ role: "user", content: "hi" }],
        },
      })
    );
    const body = await response.json();

    assert.equal(response.status, 200, JSON.stringify(body));
    assert.equal(body.choices[0].message.content, "Answer");
    assert.equal(body.choices[0].message.reasoning_content, "thinking about it");

    // A stream that ends while the model still thinks is not a finished answer.
    globalThis.fetch = async () =>
      new Response(event([{ text: "still thinking", thought: true }]), {
        status: 200,
        headers: { "content-type": "text/event-stream" },
      });
    const cut = await harness.handleChat(
      harness.buildRequest({
        body: {
          model: "antigravity/gemini-3.8-flash",
          stream: false,
          messages: [{ role: "user", content: "hi again" }],
        },
      })
    );
    assert.equal(cut.status, 502, await cut.clone().text());
  } finally {
    await harness.cleanup();
  }
});
