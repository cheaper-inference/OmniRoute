import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";

import "../_setup/isolateDataDir.ts";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("claude-buffered-server-tools");
const messagesRoute = await import("../../src/app/api/v1/messages/handler.ts");
const completionsRoute = await import("../../src/app/api/v1/chat/completions/handler.ts");
const model = "claude-sonnet-4.6";
const serverTool = { type: "server_tool_use", id: "srvtoolu_test", name: "web_search" };
const toolResult = { type: "web_search_tool_result", tool_use_id: serverTool.id, content: [] };

test.beforeEach(async () => {
  await harness.resetStorage();
  await harness.settingsDb.updateSettings({ requestRetry: 0 });
  await harness.seedConnection("claude");
});
test.after(harness.cleanup);

const event = (type: string, data: Record<string, unknown>) =>
  `event: ${type}\ndata: ${JSON.stringify({ type, ...data })}\n\n`;

function mockUpstream(t: TestContext, partialJson: string, withResult: boolean) {
  const transcript =
    event("message_start", {
      message: { id: "msg_tool", type: "message", role: "assistant", model, content: [] },
    }) +
    event("content_block_start", { index: 0, content_block: { ...serverTool, input: {} } }) +
    event("content_block_delta", {
      index: 0,
      delta: { type: "input_json_delta", partial_json: partialJson },
    }) +
    event("content_block_stop", { index: 0 }) +
    (withResult
      ? event("content_block_start", { index: 1, content_block: toolResult }) +
        event("content_block_stop", { index: 1 })
      : "") +
    event("message_delta", { delta: { stop_reason: "end_turn" }, usage: { output_tokens: 16 } }) +
    event("message_stop", {});
  const fetch = t.mock.method(globalThis, "fetch", async (input: URL | RequestInfo) => {
    if (new URL(String(input)).pathname.endsWith("/__omniroute_event")) {
      return new Response(null, { status: 204 });
    }
    assert.equal(new URL(String(input)).pathname, "/v1/messages");
    return new Response(transcript, { headers: { "content-type": "text/event-stream" } });
  });
  return () =>
    assert.ok(
      fetch.mock.calls.some(
        ({ arguments: [input] }) => new URL(String(input)).pathname === "/v1/messages"
      )
    );
}

const request = (path: string) =>
  harness.buildRequest({
    url: `http://localhost/v1/${path}`,
    headers: { "x-omniroute-no-cache": "true" },
    body: {
      model: `claude/${model}`,
      max_tokens: 64,
      stream: false,
      messages: [{ role: "user", content: "Find the weather" }],
    },
  });

test("buffered /v1/messages preserves a native server tool call and its result without text", async (t) => {
  const assertUpstreamCalled = mockUpstream(t, '{"query":"weather"}', true);
  const response = await messagesRoute.POST(request("messages"));
  const body = await response.json();

  assertUpstreamCalled();
  assert.equal(response.status, 200, JSON.stringify(body));
  assert.match(response.headers.get("content-type") ?? "", /application\/json/);
  assert.equal(body.type, "message");
  assert.equal(body.stop_reason, "end_turn");
  assert.deepEqual(body.content, [{ ...serverTool, input: { query: "weather" } }, toolResult]);
});

test("buffered /v1/messages rejects a terminal response with only invalid server tool input", async (t) => {
  const assertUpstreamCalled = mockUpstream(t, '{"query":"INVALID_TOOL_INPUT"', false);
  const response = await messagesRoute.POST(request("messages"));
  const body = await response.json();

  assertUpstreamCalled();
  assert.equal(response.status, 502, JSON.stringify(body));
  assert.ok(body.error);
  assert.doesNotMatch(JSON.stringify(body), /INVALID_TOOL_INPUT/);
});

test("buffered /v1/chat/completions rejects a Claude server-tool-only turn after translation", async (t) => {
  const assertUpstreamCalled = mockUpstream(t, '{"query":"weather"}', true);
  const response = await completionsRoute.POST(request("chat/completions"));
  const body = await response.json();

  assertUpstreamCalled();
  assert.equal(response.status, 502, JSON.stringify(body));
  assert.equal(body.error?.code, "upstream_empty_response");
  assert.equal(body.choices, undefined);
});
