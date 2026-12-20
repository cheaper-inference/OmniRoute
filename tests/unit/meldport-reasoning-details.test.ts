/**
 * Meldport answers 400 "Unsupported Chat Completions parameter" when an assistant message in the
 * history carries `reasoning_details` (echoed by clients after an OpenRouter turn in the same
 * combo). The same request with `reasoning_content`, or without the field, succeeds (#23258).
 */
import "../_setup/isolateDataDir.ts";
import assert from "node:assert/strict";
import test from "node:test";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";

type Msg = Record<string, unknown>;

/** Builds a chat history whose assistant turn carries the given `reasoning_details`. */
const history = (details: unknown[]): Msg[] => [
  { role: "user", content: "hi" },
  {
    role: "assistant",
    content: "answer",
    reasoning_content: "chain of thought",
    reasoning_details: details,
  },
  { role: "user", content: "more" },
];

/** Runs the provider's request transform and returns the outgoing messages. */
function transform(provider: string, messages: Msg[]): Msg[] {
  const out = new DefaultExecutor(provider).transformRequest(
    "gpt-6-luna:free",
    { model: "gpt-6-luna:free", messages, stream: false },
    false,
    { apiKey: "k" } as never
  ) as { messages: Msg[] };
  return out.messages;
}

/** Returns the assistant message of a transformed history. */
const assistant = (messages: Msg[]) => messages.find((m) => m.role === "assistant") as Msg;

test("meldport: assistant reasoning_details is removed, reasoning_content and content are kept", () => {
  const msg = assistant(
    transform("meldport", history([{ type: "reasoning.text", text: "x", index: 0 }]))
  );
  assert.equal("reasoning_details" in msg, false);
  assert.equal(msg.reasoning_content, "chain of thought");
  assert.equal(msg.content, "answer");
});

test("meldport: reasoning_details without text (only type and index) is removed too", () => {
  const msg = assistant(transform("meldport", history([{ type: "reasoning.text", index: 0 }])));
  assert.equal("reasoning_details" in msg, false);
});

test("meldport: the caller's messages are not edited", () => {
  const original = history([{ type: "reasoning.text", text: "x" }]);
  transform("meldport", original);
  assert.deepEqual(assistant(original).reasoning_details, [{ type: "reasoning.text", text: "x" }]);
});

test("openrouter keeps assistant reasoning_details", () => {
  const msg = assistant(transform("openrouter", history([{ type: "reasoning.text", text: "x" }])));
  assert.deepEqual(msg.reasoning_details, [{ type: "reasoning.text", text: "x" }]);
});
