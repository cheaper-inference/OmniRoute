/**
 * Rebuild a Claude message from SSE while preserving opaque content and valid
 * native server tools and results.
 */

import test from "node:test";
import assert from "node:assert/strict";

import { parseSSEToClaudeResponse } from "../../open-sse/handlers/sseParser.ts";
import { detectMalformedNonStream } from "../../open-sse/utils/diagnostics.ts";

const event = (type: string, data: Record<string, unknown>) =>
  `event: ${type}\ndata: ${JSON.stringify({ type, ...data })}\n\n`;

const start = event("message_start", {
  message: { id: "msg_1", type: "message", role: "assistant", model: "claude-x", content: [] },
});
const end =
  event("message_delta", { delta: { stop_reason: "end_turn" }, usage: { output_tokens: 20 } }) +
  event("message_stop", {});

const searchResult = [
  {
    type: "web_search_result",
    url: "https://example.com",
    title: "Example",
    encrypted_content: "abc",
  },
];

test("a web search turn keeps its redacted thinking, server tool call and result", () => {
  const sse =
    start +
    event("content_block_start", {
      index: 0,
      content_block: { type: "redacted_thinking", data: "EmwKAhgBEgy3va3pzix" },
    }) +
    event("content_block_stop", { index: 0 }) +
    event("content_block_start", {
      index: 1,
      content_block: { type: "server_tool_use", id: "srvtoolu_01", name: "web_search", input: {} },
    }) +
    event("content_block_delta", {
      index: 1,
      delta: { type: "input_json_delta", partial_json: '{"query":' },
    }) +
    event("content_block_delta", {
      index: 1,
      delta: { type: "input_json_delta", partial_json: '"weather"}' },
    }) +
    event("content_block_stop", { index: 1 }) +
    event("content_block_start", {
      index: 2,
      content_block: {
        type: "web_search_tool_result",
        tool_use_id: "srvtoolu_01",
        content: searchResult,
      },
    }) +
    event("content_block_stop", { index: 2 }) +
    event("content_block_start", { index: 3, content_block: { type: "text", text: "" } }) +
    event("content_block_delta", {
      index: 3,
      delta: { type: "text_delta", text: "It is sunny." },
    }) +
    event("content_block_stop", { index: 3 }) +
    end;

  const parsed = parseSSEToClaudeResponse(sse, "claude-x");

  assert.deepEqual(parsed?.content, [
    { type: "redacted_thinking", data: "EmwKAhgBEgy3va3pzix" },
    { type: "server_tool_use", id: "srvtoolu_01", name: "web_search", input: { query: "weather" } },
    { type: "web_search_tool_result", tool_use_id: "srvtoolu_01", content: searchResult },
    { type: "text", text: "It is sunny." },
  ]);
  assert.equal(parsed?.stop_reason, "end_turn");
});

test("a server tool call with no input deltas keeps the input from its start event", () => {
  const sse =
    start +
    event("content_block_start", {
      index: 0,
      content_block: {
        type: "server_tool_use",
        id: "srvtoolu_02",
        name: "web_search",
        input: { query: "news" },
      },
    }) +
    event("content_block_stop", { index: 0 }) +
    end;

  assert.deepEqual(parseSSEToClaudeResponse(sse, "claude-x")?.content, [
    { type: "server_tool_use", id: "srvtoolu_02", name: "web_search", input: { query: "news" } },
  ]);
});

test("text, thinking and tool_use blocks are rebuilt as before", () => {
  const sse =
    start +
    event("content_block_start", { index: 0, content_block: { type: "thinking", thinking: "" } }) +
    event("content_block_delta", { index: 0, delta: { type: "thinking_delta", thinking: "hm" } }) +
    event("content_block_delta", {
      index: 0,
      delta: { type: "signature_delta", signature: "sig" },
    }) +
    event("content_block_stop", { index: 0 }) +
    event("content_block_start", { index: 1, content_block: { type: "text", text: "" } }) +
    event("content_block_delta", { index: 1, delta: { type: "text_delta", text: "ok" } }) +
    event("content_block_stop", { index: 1 }) +
    event("content_block_start", {
      index: 2,
      content_block: { type: "tool_use", id: "toolu_1", name: "read", input: {} },
    }) +
    event("content_block_delta", {
      index: 2,
      delta: { type: "input_json_delta", partial_json: '{"path":"a.txt"}' },
    }) +
    event("content_block_stop", { index: 2 }) +
    event("message_delta", { delta: { stop_reason: "tool_use" } }) +
    event("message_stop", {});

  assert.deepEqual(parseSSEToClaudeResponse(sse, "claude-x")?.content, [
    { type: "thinking", thinking: "hm", signature: "sig" },
    { type: "text", text: "ok" },
    { type: "tool_use", id: "toolu_1", name: "read", input: { path: "a.txt" } },
  ]);
});

const firstSearch =
  event("content_block_start", {
    index: 0,
    content_block: { type: "server_tool_use", id: "srvtoolu_01", name: "web_search", input: {} },
  }) +
  event("content_block_delta", {
    index: 0,
    delta: { type: "input_json_delta", partial_json: '{"query":"weather"}' },
  }) +
  event("content_block_stop", { index: 0 }) +
  event("content_block_start", {
    index: 1,
    content_block: {
      type: "web_search_tool_result",
      tool_use_id: "srvtoolu_01",
      content: searchResult,
    },
  }) +
  event("content_block_stop", { index: 1 });

const firstSearchContent = [
  { type: "server_tool_use", id: "srvtoolu_01", name: "web_search", input: { query: "weather" } },
  { type: "web_search_tool_result", tool_use_id: "srvtoolu_01", content: searchResult },
];

test("a turn that holds only a server tool call and its result is valid output", () => {
  const parsed = parseSSEToClaudeResponse(start + firstSearch + end, "claude-x");

  assert.deepEqual(parsed?.content, firstSearchContent);
  assert.equal(detectMalformedNonStream(parsed), null);
});

test("a server tool call without an id is not output on its own", () => {
  const body = {
    type: "message",
    role: "assistant",
    content: [{ type: "server_tool_use", id: "", name: "web_search", input: {} }],
    stop_reason: "end_turn",
  };

  assert.equal(detectMalformedNonStream(body), "empty_choices");
});

test("a stream cut inside a server tool call's input withholds that call only", () => {
  const sse =
    start +
    firstSearch +
    event("content_block_start", {
      index: 2,
      content_block: { type: "server_tool_use", id: "srvtoolu_02", name: "web_search", input: {} },
    }) +
    event("content_block_delta", {
      index: 2,
      delta: { type: "input_json_delta", partial_json: '{"query":' },
    });

  const parsed = parseSSEToClaudeResponse(sse, "claude-x");

  assert.deepEqual(parsed?.content, firstSearchContent);
  assert.equal(parsed?.stop_reason, "max_tokens");
});

test("a stream cut right after a server tool call starts withholds that call", () => {
  const sse =
    start +
    event("content_block_start", { index: 0, content_block: { type: "text", text: "" } }) +
    event("content_block_delta", { index: 0, delta: { type: "text_delta", text: "Looking." } }) +
    event("content_block_stop", { index: 0 }) +
    event("content_block_start", {
      index: 1,
      content_block: { type: "server_tool_use", id: "srvtoolu_03", name: "web_search", input: {} },
    });

  const parsed = parseSSEToClaudeResponse(sse, "claude-x");

  assert.deepEqual(parsed?.content, [{ type: "text", text: "Looking." }]);
});

test("a finished stream keeps a server tool call whose input is an empty object", () => {
  const sse =
    start +
    event("content_block_start", {
      index: 0,
      content_block: { type: "server_tool_use", id: "srvtoolu_04", name: "web_search", input: {} },
    }) +
    event("content_block_stop", { index: 0 }) +
    end;

  assert.deepEqual(parseSSEToClaudeResponse(sse, "claude-x")?.content, [
    { type: "server_tool_use", id: "srvtoolu_04", name: "web_search", input: {} },
  ]);
});

const serverTool = { type: "server_tool_use", id: "srvtoolu_02", name: "web_search", input: {} };

for (const [label, fields, partialJson] of [
  ["missing id", { id: undefined }],
  ["non-string id", { id: 123 }],
  ["blank id", { id: " " }],
  ["missing name", { name: undefined }],
  ["non-string name", { name: 123 }],
  ["blank name", { name: " " }],
  ["missing initial input", { input: undefined }],
  ["array initial input", { input: [] }],
  ["invalid streamed JSON", {}, '{"query":'],
  ["whitespace-only streamed JSON", {}, " "],
  ["streamed JSON null", {}, "null"],
  ["streamed JSON array", {}, "[]"],
  ["streamed JSON string", {}, '"weather"'],
] as const) {
  test(`a terminal message drops a server tool call with ${label} and keeps earlier blocks`, () => {
    const sse =
      start +
      firstSearch +
      event("content_block_start", { index: 2, content_block: { ...serverTool, ...fields } }) +
      (partialJson === undefined
        ? ""
        : event("content_block_delta", {
            index: 2,
            delta: { type: "input_json_delta", partial_json: partialJson },
          })) +
      event("content_block_stop", { index: 2 }) +
      end;

    const parsed = parseSSEToClaudeResponse(sse, "claude-x");

    assert.deepEqual(parsed?.content, firstSearchContent);
    assert.equal(parsed?.stop_reason, "end_turn");
  });
}

test("a native server tool call with a blank name or non-object input is not usable output", () => {
  for (const fields of [{ name: " " }, { input: [] }, { input: null }, { input: "weather" }]) {
    assert.equal(
      detectMalformedNonStream({
        type: "message",
        role: "assistant",
        content: [{ ...serverTool, ...fields }],
        stop_reason: "end_turn",
      }),
      "empty_choices"
    );
  }
});
