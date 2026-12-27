import { test } from "node:test";
import assert from "node:assert/strict";
import { translateRequest } from "../../open-sse/translator/index.js";

// OpenAI Responses clients for GPT-6 models (Codex CLI, AI SDK openai provider) change the
// reasoning effort in the middle of a conversation with a `configuration_update` input item,
// so the request-level `reasoning.effort` stays fixed and the prompt cache stays warm.
// Chat Completions has no per-message effort: the downgrade must accept the item and apply
// the effort of the latest update instead of failing the whole turn with a 400.
function translate(input: unknown[], extra: Record<string, unknown> = {}) {
  return translateRequest(
    "openai-responses",
    "openai",
    "test-model",
    { input, stream: false, ...extra },
    false
  ) as { messages?: Array<{ role?: string; content?: unknown }>; reasoning_effort?: string };
}

const user = (text: string) => ({
  type: "message",
  role: "user",
  content: [{ type: "input_text", text }],
});
const update = (effort?: string) => ({
  type: "configuration_update",
  ...(effort ? { reasoning: { effort } } : {}),
});

test("configuration_update item is accepted, not a 400, and sends no message", () => {
  const result = translate([user("one"), update("high"), user("two")]);
  assert.deepEqual(
    result.messages?.map((m) => m.role),
    ["user", "user"]
  );
  assert.equal(result.reasoning_effort, "high");
});

test("the update effort wins over the frozen request-level reasoning.effort", () => {
  const result = translate([user("one"), update("medium"), user("two")], {
    reasoning: { effort: "low" },
  });
  assert.equal(result.reasoning_effort, "medium");
});

test("the latest of several updates applies", () => {
  const result = translate([update("low"), user("one"), update("high"), user("two")]);
  assert.equal(result.reasoning_effort, "high");
});

test("max is mapped like a request-level max", () => {
  const result = translate([user("one"), update("max")]);
  assert.equal(result.reasoning_effort, "xhigh");
});

test("an update without an effort keeps the request-level effort", () => {
  const result = translate([user("one"), update(), user("two")], { reasoning: { effort: "low" } });
  assert.equal(result.reasoning_effort, "low");
});

test("the item itself never reaches the Chat request", () => {
  const result = translate([user("one"), update("high")]);
  assert.equal(JSON.stringify(result).includes("configuration_update"), false);
});

test("an input of only a configuration_update still sends one message", () => {
  const result = translate([update("high")]);
  assert.deepEqual(result.messages, [{ role: "user", content: "..." }]);
});
