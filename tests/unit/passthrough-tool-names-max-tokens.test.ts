import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-max-tokens-tool-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { normalizeOpenAIToolFinishReasons } =
  await import("../../open-sse/handlers/chatCore/passthroughToolNames.ts");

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

const toolCall = {
  id: "call_1",
  type: "function",
  function: { name: "f", arguments: '{"a":' },
};
const chatBody = (finishReason: string) => ({
  choices: [
    {
      index: 0,
      finish_reason: finishReason,
      message: { role: "assistant", content: null, tool_calls: [toolCall] },
    },
  ],
});

test("normalizeOpenAIToolFinishReasons keeps a cut turn cut when the reason is max_tokens", () => {
  const body = chatBody("max_tokens");
  normalizeOpenAIToolFinishReasons(body);
  assert.notEqual(body.choices[0].finish_reason, "tool_calls");
});

test("normalizeOpenAIToolFinishReasons keeps length and upgrades stop", () => {
  const cut = chatBody("length");
  normalizeOpenAIToolFinishReasons(cut);
  assert.equal(cut.choices[0].finish_reason, "length");
  const done = chatBody("stop");
  normalizeOpenAIToolFinishReasons(done);
  assert.equal(done.choices[0].finish_reason, "tool_calls");
});

test("a non-streaming max_tokens reply with a half-written tool call reaches the client as length", async () => {
  globalThis.fetch = (async () =>
    Response.json({
      id: "c1",
      object: "chat.completion",
      created: 1,
      model: "m",
      choices: [
        {
          index: 0,
          finish_reason: "max_tokens",
          message: { role: "assistant", content: null, tool_calls: [toolCall] },
        },
      ],
      usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
    })) as typeof fetch;
  const body = {
    model: "openai/gpt-4.1",
    stream: false,
    messages: [{ role: "user", content: "hi" }],
    tools: [
      {
        type: "function",
        function: { name: "f", description: "d", parameters: { type: "object", properties: {} } },
      },
    ],
  };
  const result = (await handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider: "openai", model: "gpt-4.1", extendedContext: false },
    credentials: { apiKey: "test-key", providerSpecificData: {} },
    log: noopLog,
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      body: structuredClone(body),
      headers: new Headers({ accept: "application/json" }),
    },
    userAgent: "test-client/1.0",
  } as never)) as { response: Response };
  const json = await result.response.json();
  assert.equal(json.choices[0].finish_reason, "length");
});
