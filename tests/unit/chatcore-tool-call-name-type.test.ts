import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-tool-call-name-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");

const originalFetch = globalThis.fetch;
const noopLog = { debug() {}, info() {}, warn() {}, error() {} };

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const claudeOk = () =>
  Response.json({
    id: "m1",
    type: "message",
    role: "assistant",
    model: "c",
    content: [{ type: "text", text: "ok" }],
    stop_reason: "end_turn",
    usage: { input_tokens: 1, output_tokens: 1 },
  });

type Handled = { success?: boolean; status?: number; error?: string };

async function send(toolCall: unknown) {
  let upstreamCalls = 0;
  globalThis.fetch = (async () => {
    upstreamCalls += 1;
    return claudeOk();
  }) as typeof fetch;
  const body = {
    model: "anthropic/claude-sonnet-4-5",
    max_tokens: 20,
    messages: [
      { role: "user", content: "start" },
      { role: "assistant", content: null, tool_calls: [toolCall] },
      { role: "tool", tool_call_id: "call_1", content: "x" },
      { role: "user", content: "next" },
    ],
  };
  const result = (await handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider: "anthropic", model: "claude-sonnet-4-5", extendedContext: false },
    credentials: { apiKey: "test-key", providerSpecificData: {} },
    log: noopLog,
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      body: structuredClone(body),
      headers: new Headers({ accept: "application/json" }),
    },
    userAgent: "test-client/1.0",
  } as never)) as Handled;
  return { result, upstreamCalls };
}

for (const name of [7, { text: "x" }, true]) {
  test(`a tool_call whose function.name is ${JSON.stringify(name)} is a 400, not a 500`, async () => {
    const { result, upstreamCalls } = await send({
      id: "call_1",
      type: "function",
      function: { name, arguments: "{}" },
    });
    assert.equal(result.success, false);
    assert.equal(result.status, 400);
    assert.match(result.error ?? "", /messages\[1\]\.tool_calls\[0\]\.function\.name/);
    assert.equal(upstreamCalls, 0, "a malformed request must not reach the provider");
  });
}

test("a tool_call with a string function.name still reaches the provider", async () => {
  const { result, upstreamCalls } = await send({
    id: "call_1",
    type: "function",
    function: { name: "lookup", arguments: "{}" },
  });
  assert.equal(result.success, true);
  assert.equal(upstreamCalls, 1);
});

test("a tool_call with no function.name keeps its old behaviour (skipped, not rejected)", async () => {
  const { result, upstreamCalls } = await send({
    id: "call_1",
    type: "function",
    function: { arguments: "{}" },
  });
  assert.equal(result.success, true);
  assert.equal(upstreamCalls, 1);
});
