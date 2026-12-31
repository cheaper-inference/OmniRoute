import assert from "node:assert/strict";
import test from "node:test";

import {
  canUseOllamaNativeChat,
  toOllamaNativeChat,
} from "../../open-sse/executors/ollamaCloudRequest.ts";

function call(id: string, name: string, args: string) {
  return { id, type: "function", function: { name, arguments: args } };
}

test("Ollama requires a JSON object for every replayed tool call", () => {
  for (const args of ["{", "null", "[]", "42", '"text"']) {
    const tool_calls = [call("a", "first", "{}"), call("b", "second", args)];
    assert.equal(
      canUseOllamaNativeChat({ messages: [{ role: "assistant", tool_calls }] }),
      false,
      args
    );
  }
});

test("Ollama resolves out-of-order results by call ID and falls back to a supplied name", () => {
  const body = {
    messages: [
      {
        role: "assistant",
        content: null,
        reasoning_content: "plan",
        tool_calls: [call("a", "first", "{}"), call("b", "second", '{"items":[1,2]}')],
      },
      { role: "tool", tool_call_id: "b", name: "stale", content: "B" },
      { role: "tool", tool_call_id: "a", content: "A" },
      { role: "tool", name: "standalone", content: null },
    ],
  };
  assert.equal(canUseOllamaNativeChat(body), true);
  assert.deepEqual(toOllamaNativeChat(body, "example", false).messages, [
    {
      role: "assistant",
      content: "",
      thinking: "plan",
      tool_calls: [
        { type: "function", function: { index: 0, name: "first", arguments: {} } },
        { type: "function", function: { index: 1, name: "second", arguments: { items: [1, 2] } } },
      ],
    },
    { role: "tool", tool_name: "second", content: "B" },
    { role: "tool", tool_name: "first", content: "A" },
    { role: "tool", tool_name: "standalone", content: "" },
  ]);
});

test("Ollama declines unresolved results and named user messages", () => {
  assert.equal(
    canUseOllamaNativeChat({ messages: [{ role: "tool", tool_call_id: "missing" }] }),
    false
  );
  assert.equal(
    canUseOllamaNativeChat({ messages: [{ role: "user", name: "speaker", content: "Hi" }] }),
    false
  );
});

test("Ollama prefers the completion limit and normalizes stop sequences", () => {
  const body = { messages: [], max_tokens: 32, max_completion_tokens: 16, stream: false };
  const chat = toOllamaNativeChat({ ...body, stop: "end" }, "fallback", true);
  assert.equal(chat.model, "fallback");
  assert.equal(chat.stream, true);
  assert.equal(chat.options.num_predict, 16);
  assert.deepEqual(chat.options.stop, ["end"]);
  const stop = ["one", "two"];
  assert.deepEqual(toOllamaNativeChat({ ...body, stop }, "fallback", false).options.stop, stop);
  assert.equal(
    toOllamaNativeChat({ ...body, stop: null }, "fallback", false).options.stop,
    undefined
  );
});
