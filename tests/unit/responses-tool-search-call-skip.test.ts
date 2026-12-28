import { test } from "node:test";
import assert from "node:assert/strict";
import { translateRequest } from "../../open-sse/translator/index.js";

function translateMessages(
  body: { model: string; input: unknown[]; stream: boolean },
  failure?: string
) {
  let result: unknown;
  assert.doesNotThrow(() => {
    result = translateRequest("openai-responses", "openai", body.model, body, body.stream);
  }, failure);
  assert.ok(result && typeof result === "object" && "messages" in result);
  assert.ok(Array.isArray(result.messages));
  const messages: unknown[] = result.messages;
  return messages.map((message) => {
    assert.ok(message && typeof message === "object" && "role" in message);
    assert.ok(typeof message.role === "string");
    return { role: message.role, content: "content" in message ? message.content : undefined };
  });
}

/**
 * Responses API emit `tool_search_call` (and later `tool_search_result`) items
 * when the model uses Codex's dynamic tool-search optimization. They are
 * metadata-only — there is no Chat Completions representation. Without an
 * explicit skip in the Responses→Chat translator, the input loop throws
 * `Unsupported Responses API feature: input item type 'tool_search_call' ...`
 * and breaks the whole server. See logs: when Codex leaves
 * `input:[{type:"tool_search_call", ...}]` in a follow-up round, every
 * subsequent /v1/responses returns 400 until the user manually clears history.
 */
test("tool_search_call input item is silently skipped (not 400)", () => {
  const body = {
    model: "test-model",
    input: [
      { type: "message", role: "user", content: [{ type: "input_text", text: "hi" }] },
      { type: "tool_search_call", tool_search_query: "ctx tools", count: 3 },
    ],
    stream: false,
  };
  const messages = translateMessages(body, "tool_search_call must not throw");
  assert.equal(messages.length, 1, "only the user message should remain");
  assert.equal(messages[0].role, "user");
});

test("tool_search_result input item is silently skipped", () => {
  const body = {
    model: "test-model",
    input: [
      { type: "message", role: "user", content: [{ type: "input_text", text: "yo" }] },
      {
        type: "tool_search_result",
        tool_search_query: "ctx tools",
        matched: ["ctx_search", "ctx_insight"],
      },
    ],
    stream: false,
  };
  const messages = translateMessages(body, "tool_search_result must not throw");
  assert.equal(messages.length, 1);
  assert.equal(messages[0].role, "user");
});

test("web_search_call replay is skipped while its function result is preserved", () => {
  const body = {
    model: "test-model",
    input: [
      { type: "message", role: "user", content: [{ type: "input_text", text: "Find docs" }] },
      {
        type: "function_call",
        call_id: "call_search",
        name: "omniroute_web_search",
        arguments: '{"query":"OmniRoute docs"}',
      },
      {
        type: "function_call_output",
        call_id: "call_search",
        output: '{"success":true,"results":[{"url":"https://example.com","title":"Example"}]}',
      },
      {
        type: "web_search_call",
        id: "ws_call_search",
        status: "completed",
        action: {
          type: "web_search",
          query: "OmniRoute docs",
          sources: [{ title: "Example", url: "https://example.com", caption: "Result" }],
        },
      },
    ],
    stream: false,
  };
  const messages = translateMessages(body, "web_search_call replay must not throw");
  assert.equal(messages.length, 3, "web_search_call metadata must not create a duplicate message");
  assert.deepEqual(
    messages.map((message) => message.role),
    ["user", "assistant", "tool"]
  );
  assert.equal(messages[2].content, body.input[2].output);
});

test("multiple tool_search_call items interspersed with messages are skipped in order", () => {
  const body = {
    model: "test-model",
    input: [
      { type: "tool_search_call", q: "first" },
      { type: "message", role: "user", content: [{ type: "input_text", text: "a" }] },
      { type: "tool_search_call", q: "mid" },
      { type: "tool_search_call", q: "second mid" },
      { type: "message", role: "assistant", content: [{ type: "output_text", text: "b" }] },
    ],
    stream: false,
  };
  const messages = translateMessages(body);
  assert.equal(messages.length, 2, "only the two real messages survive");
  assert.deepEqual(
    messages.map((m) => m.role),
    ["user", "assistant"]
  );
});
