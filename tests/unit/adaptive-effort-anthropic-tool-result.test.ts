// An Anthropic-format client (Claude Code) carries tool results in a `user` message whose content
// is only `tool_result` parts. That message is part of the current turn, not a new user turn, so
// every request of one turn must resolve one effort level, and earlier tool results must count.
import assert from "node:assert/strict";
import test from "node:test";

import { wireAdaptiveEffort } from "../../open-sse/handlers/chatCore/adaptiveEffortWiring.ts";
import { resolveAdaptiveEffort } from "../../open-sse/services/adaptiveEffort.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

type Message = { role: string; content: unknown };

const bigAsk: Message = { role: "user", content: "x".repeat(5000) };
const shortAsk = (text: string): Message => ({ role: "user", content: text });
const toolUse = (id: string): Message => ({
  role: "assistant",
  content: [{ type: "tool_use", id, name: "read", input: {} }],
});
const toolResult = (id: string): Message => ({
  role: "user",
  content: [{ type: "tool_result", tool_use_id: id, content: "file contents" }],
});
const loop = (count: number): Message[] =>
  Array.from({ length: count }, (_, i) => [toolUse(`t${i}`), toolResult(`t${i}`)]).flat();

function effortOnWire(rawMessages: Message[]) {
  const body = wireAdaptiveEffort(
    { model: "m", messages: [{ role: "user", content: "translated" }] },
    {
      rawBody: { messages: rawMessages },
      headerEffort: "auto",
      targetFormat: FORMATS.OPENAI,
      provider: "openai",
      model: "m",
    }
  );
  return body.reasoning_effort;
}

test("one user turn resolves one effort level across the tool loop", () => {
  const first = effortOnWire([bigAsk]);
  assert.equal(first, "high");
  assert.equal(effortOnWire([bigAsk, ...loop(1)]), first);
  assert.equal(effortOnWire([bigAsk, ...loop(3)]), first);
});

test("resolveAdaptiveEffort ignores tool_result carriers when it finds the turn boundary", () => {
  const messages = [bigAsk, ...loop(2)];
  assert.equal(resolveAdaptiveEffort(messages), resolveAdaptiveEffort([bigAsk]));
});

test("tool_result parts of earlier turns count as tool results", () => {
  const history = [shortAsk("first job"), ...loop(6), shortAsk("next job")];
  assert.equal(resolveAdaptiveEffort(history), "high");
  const fewer = [shortAsk("first job"), ...loop(2), shortAsk("next job")];
  assert.notEqual(resolveAdaptiveEffort(fewer), "high");
});

test("a user message with text next to its tool_result is still a user turn", () => {
  const mixed: Message = {
    role: "user",
    content: [
      { type: "tool_result", tool_use_id: "t0", content: "interrupted" },
      { type: "text", text: "x".repeat(5000) },
    ],
  };
  assert.equal(resolveAdaptiveEffort([shortAsk("go"), toolUse("t0"), mixed]), "high");
});

test("OpenAI-format tool messages resolve as before", () => {
  const openAiLoop = Array.from({ length: 6 }, (_, i) => [
    { role: "assistant", content: null, tool_calls: [{ id: `t${i}` }] },
    { role: "tool", tool_call_id: `t${i}`, content: "out" },
  ]).flat();
  assert.equal(
    resolveAdaptiveEffort([shortAsk("first job"), ...openAiLoop, shortAsk("next")]),
    "high"
  );
});
