// @ts-nocheck
/**
 * Anthropic answers a bad replayed thinking block with four 400 wordings. Claude Code treats all
 * four as "drop the conversation's thinking blocks and send once more". OmniRoute recognised two
 * (an invalid signature, "cannot be modified"); a bad `redacted_thinking` payload and a thinking
 * block without its signature went to the client as a failed turn.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-thinking-wordings-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { isAnthropicThinkingSignatureError, isAnthropicThinkingModifiedError } =
  await import("../../open-sse/handlers/chatCore/passthroughHelpers.ts");

const originalFetch = globalThis.fetch;
const noopLog = { debug() {}, info() {}, warn() {}, error() {} };

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// The four wordings Anthropic uses (a message index prefix is added by the API).
const SIGNATURE_WORDINGS = [
  "messages.1.content.0: Invalid `signature` in `thinking` block",
  "messages.1.content.0: Invalid `data` in `redacted_thinking` block",
  "messages.1.content.0: Invalid `data` in redacted_thinking block",
  "messages.1.content.0.thinking.signature: Field required",
];
const MODIFIED_WORDING =
  "messages.5.content.23: `thinking` or `redacted_thinking` blocks in the latest assistant message cannot be modified.";

test("every thinking-block 400 wording is recognised on the Anthropic targets", () => {
  for (const provider of ["claude", "vertex", "anthropic-compatible-relay"]) {
    for (const message of SIGNATURE_WORDINGS) {
      assert.equal(
        isAnthropicThinkingSignatureError({ provider, status: 400, message }),
        true,
        `${provider}: ${message}`
      );
    }
  }
  assert.equal(
    isAnthropicThinkingModifiedError({
      provider: "claude",
      status: 400,
      message: MODIFIED_WORDING,
    }),
    true
  );
});

test("the new wordings are still scoped: other status, other provider, other 400s", () => {
  for (const message of SIGNATURE_WORDINGS.slice(1)) {
    assert.equal(
      isAnthropicThinkingSignatureError({ provider: "claude", status: 429, message }),
      false
    );
    assert.equal(
      isAnthropicThinkingSignatureError({ provider: "claude", status: 500, message }),
      false
    );
    assert.equal(
      isAnthropicThinkingSignatureError({ provider: "openrouter", status: 400, message }),
      false
    );
  }
  for (const message of [
    "messages.1.content.0: Invalid `data` in `image` block",
    "messages.1.content.0.text.text: Field required",
    "messages.1.content.0.tool_use.id: Field required",
    "max_tokens: Field required",
    "thinking.type: Field required",
    "Invalid `signature` in `tool_use` block",
  ]) {
    assert.equal(
      isAnthropicThinkingSignatureError({ provider: "claude", status: 400, message }),
      false,
      message
    );
  }
});

const history = () => ({
  model: "claude-opus-5",
  max_tokens: 64,
  stream: false,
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

// One client request on the claude route; the upstream refuses the first body with `message`.
async function send(message) {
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
        model: "claude-opus-5",
        content: [{ type: "text", text: "OK" }],
        stop_reason: "end_turn",
        usage: { input_tokens: 4, output_tokens: 1 },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  };
  try {
    const body = history();
    const result = await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: "claude", model: "claude-opus-5", extendedContext: false },
      credentials: { apiKey: "test-claude-key", providerSpecificData: {} },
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

for (const message of SIGNATURE_WORDINGS) {
  test(`one resend without the replayed thinking: ${message}`, async () => {
    const { result, bodies } = await send(message);
    assert.equal(result.success, true, JSON.stringify(result).slice(0, 300));
    assert.equal(bodies.length, 2, "exactly one resend");
    // first body: the replayed thinking block and the answer text; the resend: the answer text only
    assert.equal(bodies[0].messages[1].content.length, 2, "the first body carries the thinking");
    assert.equal(bodies[0].messages[1].content[0].signature, "SIG_FOREIGN_1");
    assert.equal(bodies[1].messages[1].content.length, 1, "the resend carries none");
    // the answer text stays; OmniRoute may add its own cache marker to it
    assert.deepEqual(
      bodies[1].messages[1].content.map((block) => [block.type, block.text]),
      [["text", "a1"]]
    );
  });
}

test("a thinking-block 400 that is not one of the wordings reaches the client with one request", async () => {
  const { result, bodies } = await send("messages.1.content.0.text.text: Field required");
  assert.equal(bodies.length, 1);
  assert.equal(result.success, false);
  assert.equal(result.status, 400);
});
