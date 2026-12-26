/**
 * Fireworks accepts messages[].reasoning_content but answers 400 "Extra inputs are not permitted"
 * to the mirrored messages[].reasoning (issue 11657). Fireworks also breaks when a request carries both
 * reasoning_effort and thinking (Crush v0.105.0 coordinator.go, another open-source client's Fireworks rules).
 */
import "../_setup/isolateDataDir.ts";
import assert from "node:assert/strict";
import test from "node:test";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import { stripUnsupportedParams } from "../../open-sse/translator/paramSupport.ts";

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

test("fireworks: the mirrored messages[].reasoning is removed and reasoning_content is kept", () => {
  const msg = assistant(transform("fireworks", "accounts/fireworks/models/qwen3p6-plus"));
  assert.equal("reasoning" in msg, false);
  assert.equal(msg.reasoning_content, "chain of thought");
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
  new DefaultExecutor("fireworks").transformRequest(
    "m",
    { model: "m", messages: original },
    false,
    {
      apiKey: "k",
    } as never
  );
  assert.equal(assistant(original).reasoning, "chain of thought");
});

const model = "accounts/fireworks/models/kimi-k3";
test("fireworks: reasoning_effort and thinking together send only reasoning_effort", () => {
  const body: Record<string, unknown> = {
    model,
    reasoning_effort: "high",
    thinking: { type: "enabled" },
    messages: [],
  };
  stripUnsupportedParams("fireworks", model, body);
  assert.equal(body.reasoning_effort, "high");
  assert.equal("thinking" in body, false);
});

test("fireworks: thinking alone and reasoning_effort alone are untouched", () => {
  const thinkingOnly: Record<string, unknown> = { thinking: { type: "enabled" } };
  stripUnsupportedParams("fireworks", model, thinkingOnly);
  assert.deepEqual(thinkingOnly.thinking, { type: "enabled" });
  const effortOnly: Record<string, unknown> = { reasoning_effort: "low" };
  stripUnsupportedParams("fireworks", model, effortOnly);
  assert.equal(effortOnly.reasoning_effort, "low");
});

test("other providers keep reasoning_effort next to thinking", () => {
  for (const provider of ["openai", "deepseek", "zai"]) {
    const body: Record<string, unknown> = {
      reasoning_effort: "high",
      thinking: { type: "enabled" },
    };
    stripUnsupportedParams(provider, "m", body);
    assert.deepEqual(body.thinking, { type: "enabled" }, provider);
  }
});
