import test from "node:test";
import assert from "node:assert/strict";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import {
  stampNativeResponsesPassthroughBody,
  connectionPreservesAgentMessageItems,
} from "../../open-sse/handlers/chatCore/passthroughHelpers.ts";

// Importing DefaultExecutor reaches reasoningCache.ts via BaseExecutor/schemaCoercion, whose
// module-level cleanup opens the SQLite singleton even though these tests only transform
// requests. Close the handle so Node's native runner does not hang on a leaked connection.
const dbCore = await import("../../src/lib/db/core.ts");

test.after(() => {
  dbCore.resetDbInstance();
});

// Codex CLI multi-agent (parent <-> sub-agent) messages travel as `agent_message` input items
// whose real text sits in an `encrypted_content` part only the issuing backend can decrypt.
// Forwarding the item verbatim is opt-in per connection: a connection whose upstream accepts
// the type sets `providerSpecificData.preserveAgentMessageItems`, which chatCore turns into the
// `_nativeOpenAICompatiblePreserveAgentMessageItems` body marker. With the marker the item reaches the upstream
// untouched (so sub-agents receive their task); without it the item is converted to a user
// message, which every Responses upstream accepts (Muse Spark / opencode-go reject the raw type).

const PROVIDER = "openai-compatible-responses-61b2ed20-test";

const agentMessageItem = () => ({
  type: "agent_message",
  id: "amsg_test_1",
  author: "/root/worker",
  recipient: "/root",
  content: [
    { type: "input_text", text: "visible preamble" },
    { type: "encrypted_content", encrypted_content: "gAAAAB-opaque-ciphertext" },
  ],
});

const bodyWith = (extra: Record<string, unknown>) => ({
  model: "gpt-test",
  input: [{ type: "message", role: "user", content: "hi" }, agentMessageItem()],
  ...extra,
});

const transformedInput = (body: Record<string, unknown>) => {
  const executor = new DefaultExecutor(PROVIDER);
  const out = executor.transformRequest("gpt-test", body, true, {}) as Record<string, unknown>;
  return out.input as Array<Record<string, unknown>>;
};

test("opted-in passthrough keeps agent_message items and their encrypted_content intact", () => {
  // Flag on: the connection opted in, so chatCore stamped `_nativeOpenAICompatiblePreserveAgentMessageItems`.
  const input = transformedInput(
    bodyWith({
      _nativeOpenAICompatibleResponsesPassthrough: true,
      _nativeOpenAICompatiblePreserveAgentMessageItems: true,
    })
  );

  assert.equal(input.length, 2);
  // Item ids are stripped on every non-stored Responses path (the native Codex path too);
  // everything else, including the encrypted_content part, must reach upstream as sent.
  const { id: _id, ...expected } = agentMessageItem();
  assert.deepEqual(input[1], expected);
  assert.match(JSON.stringify(input[1]), /gAAAAB-opaque-ciphertext/);
});

test("passthrough without the opt-in flag still converts agent_message to a user message", () => {
  // Flag off: native passthrough is active but the connection did not opt in, so the item is
  // converted to a user message the upstream accepts rather than forwarded as a raw type.
  const input = transformedInput(bodyWith({ _nativeOpenAICompatibleResponsesPassthrough: true }));

  assert.equal(input.length, 2);
  const item = input[1];
  assert.equal(item.type, "message");
  assert.equal(item.role, "user");
  assert.doesNotMatch(JSON.stringify(item), /gAAAAB-opaque-ciphertext/);
});

test("connection opt-in flag drives the stamped marker", () => {
  // off by default
  assert.equal(connectionPreservesAgentMessageItems(undefined), false);
  assert.equal(connectionPreservesAgentMessageItems({}), false);
  assert.equal(connectionPreservesAgentMessageItems({ apiType: "responses" }), false);
  // explicit opt-in
  assert.equal(connectionPreservesAgentMessageItems({ preserveAgentMessageItems: true }), true);

  // stamp only sets `_nativeOpenAICompatiblePreserveAgentMessageItems` when opted in
  const off = stampNativeResponsesPassthroughBody({ model: "x" }, "openai-compatible");
  assert.equal(off._nativeOpenAICompatibleResponsesPassthrough, true);
  assert.equal(off._nativeOpenAICompatiblePreserveAgentMessageItems, undefined);

  const on = stampNativeResponsesPassthroughBody({ model: "x" }, "openai-compatible", {
    preserveAgentMessageItems: true,
  });
  assert.equal(on._nativeOpenAICompatibleResponsesPassthrough, true);
  assert.equal(on._nativeOpenAICompatiblePreserveAgentMessageItems, true);
});

test("the opt-in marker is ignored outside the native openai-compatible passthrough", () => {
  const input = transformedInput(
    bodyWith({ _nativeOpenAICompatiblePreserveAgentMessageItems: true })
  );

  assert.equal(input.length, 2);
  assert.equal(input[1].type, "message");
  assert.equal(input[1].role, "user");
  assert.doesNotMatch(JSON.stringify(input[1]), /gAAAAB-opaque-ciphertext/);
});
