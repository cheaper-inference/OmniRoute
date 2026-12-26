// @ts-nocheck
/**
 * The API-key `anthropic` provider answers a replayed thinking block it cannot accept with the same
 * 400 as the `claude` route, including the Claude 5 "bound to a different conversation" wording
 * (the signed block no longer matches the system, tools or messages above it). That 400 must take
 * the same one-shot resend without the historical thinking.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-anthropic-thinking-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { isAnthropicThinkingSignatureError } =
  await import("../../open-sse/handlers/chatCore/passthroughHelpers.ts");

const originalFetch = globalThis.fetch;
const noopLog = { debug() {}, info() {}, warn() {}, error() {} };

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const BINDING_WORDING =
  "messages.1.content.0: Invalid `signature` in `thinking` block. The block is bound to a different conversation. " +
  'Remove the block, or set `thinking.block_binding.prefix_mismatch_behavior` to "drop_block". ' +
  "The `system` prompt differs from the one this block was created with.";

test("the binding 400 wording is recognised on the anthropic API-key provider", () => {
  assert.equal(
    isAnthropicThinkingSignatureError({
      provider: "anthropic",
      model: "claude-fable-5-1",
      status: 400,
      message: BINDING_WORDING,
    }),
    true
  );
});

test("the anthropic scope is unchanged for other status codes and other providers", () => {
  for (const status of [401, 429, 500]) {
    assert.equal(
      isAnthropicThinkingSignatureError({
        provider: "anthropic",
        status,
        message: BINDING_WORDING,
      }),
      false
    );
  }
  assert.equal(
    isAnthropicThinkingSignatureError({
      provider: "openrouter",
      status: 400,
      message: BINDING_WORDING,
    }),
    false
  );
  assert.equal(
    isAnthropicThinkingSignatureError({
      provider: "anthropic",
      status: 400,
      message: "messages.1.content.0.text.text: Field required",
    }),
    false
  );
});

const history = (model) => ({
  model,
  max_tokens: 64,
  stream: false,
  thinking: { type: "adaptive" },
  messages: [
    { role: "user", content: "q1" },
    {
      role: "assistant",
      content: [
        { type: "thinking", thinking: "private chain 1", signature: "SIG_FOREIGN_1" },
        { type: "text", text: "a1" },
      ],
    },
    { role: "user", content: "q2" },
  ],
});

// One client request on the anthropic route; the upstream refuses the first body with `message`.
async function send(provider, model, message) {
  const bodies = [];
  globalThis.fetch = async (_url, init = {}) => {
    bodies.push(JSON.parse(String(init.body || "{}")));
    if (bodies.length === 1) {
      return new Response(
        JSON.stringify({ type: "error", error: { type: "invalid_request_error", message } }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
    return new Response(
      JSON.stringify({
        id: "msg_ok",
        type: "message",
        role: "assistant",
        model,
        content: [{ type: "text", text: "OK" }],
        stop_reason: "end_turn",
        usage: { input_tokens: 4, output_tokens: 1 },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  };
  try {
    const body = history(model);
    const result = await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider, model, extendedContext: false },
      credentials: { apiKey: "test-anthropic-key", providerSpecificData: {} },
      log: noopLog,
      clientRawRequest: {
        endpoint: "/v1/messages",
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json", "content-type": "application/json" }),
      },
    });
    return { result, bodies };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

for (const model of ["claude-fable-5-1", "claude-sonnet-5-5"]) {
  test(`anthropic ${model}: the binding 400 gets one resend without the replayed thinking`, async () => {
    const { result, bodies } = await send("anthropic", model, BINDING_WORDING);
    assert.equal(result.success, true, JSON.stringify(result).slice(0, 300));
    assert.equal(bodies.length, 2, "exactly one resend");
    assert.equal(bodies[0].messages[1].content[0].signature, "SIG_FOREIGN_1");
    assert.deepEqual(
      bodies[1].messages[1].content.map((block) => [block.type, block.text]),
      [["text", "a1"]]
    );
  });
}

test("an anthropic 400 that is not a thinking-block wording reaches the client after one request", async () => {
  const { result, bodies } = await send(
    "anthropic",
    "claude-fable-5-1",
    "messages.1.content.0.text.text: Field required"
  );
  assert.equal(bodies.length, 1);
  assert.equal(result.success, false);
  assert.equal(result.status, 400);
});
