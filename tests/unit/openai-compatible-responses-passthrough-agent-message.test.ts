import test from "node:test";
import assert from "node:assert/strict";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";

// Importing DefaultExecutor reaches reasoningCache.ts via BaseExecutor/schemaCoercion, whose
// module-level cleanup opens the SQLite singleton even though these tests only transform
// requests. Close the handle so Node's native runner does not hang on a leaked connection.
const dbCore = await import("../../src/lib/db/core.ts");

test.after(() => {
  dbCore.resetDbInstance();
});

// Codex CLI multi-agent (parent <-> sub-agent) messages travel as `agent_message` input items
// whose real text sits in an `encrypted_content` part that only OpenAI can decrypt. On the
// native openai-compatible Responses passthrough (`_nativeOpenAICompatibleResponsesPassthrough`)
// the upstream is an OpenAI Responses endpoint, so the item must reach it untouched — like the
// native Codex path (`preserveAgentMessages: nativeCodexPassthrough`). Converting it to a user
// message replaced the ciphertext with a placeholder and sub-agents never received their task.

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

test("native openai-compatible Responses passthrough keeps agent_message items intact", () => {
  const input = transformedInput(bodyWith({ _nativeOpenAICompatibleResponsesPassthrough: true }));

  assert.equal(input.length, 2);
  // Item ids are stripped on every non-stored Responses path (the native Codex path too);
  // everything else, including the encrypted_content part, must reach upstream as sent.
  const { id: _id, ...expected } = agentMessageItem();
  assert.deepEqual(input[1], expected);
});

test("without the passthrough flag agent_message items are still converted to user messages", () => {
  const input = transformedInput(bodyWith({}));

  assert.equal(input.length, 2);
  const item = input[1];
  assert.equal(item.type, "message");
  assert.equal(item.role, "user");
  assert.doesNotMatch(JSON.stringify(item), /gAAAAB-opaque-ciphertext/);
});
