/**
 * Cerebras answers 400 `wrong_api_format` to replayed messages[].reasoning_content
 * (Qwen Code v0.29.4, issue 11045).
 */
import "../_setup/isolateDataDir.ts";
import assert from "node:assert/strict";
import test from "node:test";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";

type Msg = Record<string, unknown>;

const history = (): Msg[] => [
  { role: "user", content: "hi" },
  {
    role: "assistant",
    content: "answer",
    reasoning_content: "chain of thought",
    reasoning: "chain of thought",
  },
  { role: "user", content: "more" },
];

function transform(provider: string, model: string): Msg[] {
  const out = new DefaultExecutor(provider).transformRequest(
    model,
    { model, messages: history(), stream: false },
    false,
    { apiKey: "k" } as never
  ) as { messages: Msg[] };
  return out.messages;
}
const assistant = (messages: Msg[]) => messages.find((m) => m.role === "assistant") as Msg;

test("cerebras: messages[].reasoning_content is removed, the rest of the message stays", () => {
  const msg = assistant(transform("cerebras", "qwen-3-235b-a22b-thinking-2507"));
  assert.equal("reasoning_content" in msg, false);
  assert.equal(msg.content, "answer");
});

test("mistral still drops reasoning_content, deepseek and openai keep both fields", () => {
  assert.equal("reasoning_content" in assistant(transform("mistral", "mistral-large")), false);
  for (const provider of ["deepseek", "openai"]) {
    const msg = assistant(transform(provider, "m"));
    assert.equal(msg.reasoning_content, "chain of thought", provider);
    assert.equal(msg.reasoning, "chain of thought", provider);
  }
});
+test("the caller's messages are not edited", () => {
  const original = history();
  new DefaultExecutor("cerebras").transformRequest("m", { model: "m", messages: original }, false, {
    apiKey: "k",
  } as never);
  assert.equal(assistant(original).reasoning_content, "chain of thought");
});
