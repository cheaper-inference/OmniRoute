import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";
import { CALL_LOG_SETTLE_TIMEOUT_MS } from "../helpers/callLogSettle.ts";

const testRoot = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kea-10306-"));
const originalDataDir = process.env.DATA_DIR;
const originalPluginsDir = process.env.OMNIROUTE_PLUGINS_DIR;
process.env.DATA_DIR = testRoot;
process.env.OMNIROUTE_PLUGINS_DIR = path.join(testRoot, "plugins");
fs.mkdirSync(process.env.OMNIROUTE_PLUGINS_DIR);

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");

const MODEL = "claude-fable-5";
const CLIENT_BETA = "dangerous-tool-use-2026-09-03,afk-mode-2026-01-31";
const SAFEGUARDS = { classifier: "auto" };
const SAFEGUARD_RESULTS = [
  { type: "safeguard_result", name: "dangerous_tool_use", decision: "allow" },
];
const MESSAGE = {
  id: "msg_kea10306",
  type: "message",
  role: "assistant",
  model: MODEL,
  stop_reason: "end_turn",
  stop_sequence: null,
  usage: { input_tokens: 12, output_tokens: 1 },
};

test.after(async () => {
  try {
    await waitForCallLogSaves(CALL_LOG_SETTLE_TIMEOUT_MS);
  } finally {
    resetDbInstance();
    if (originalDataDir === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = originalDataDir;
    if (originalPluginsDir === undefined) delete process.env.OMNIROUTE_PLUGINS_DIR;
    else process.env.OMNIROUTE_PLUGINS_DIR = originalPluginsDir;
    fs.rmSync(testRoot, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

async function requestMessages(t: TestContext, stream: boolean, upstream: Response) {
  const fetch = t.mock.method(globalThis, "fetch", async () => upstream);
  const body = {
    model: `cinf/${MODEL}`,
    max_tokens: 16,
    stream,
    safeguards: SAFEGUARDS,
    messages: [{ role: "user", content: "Say hi." }],
  };
  const result = await handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider: "cheaperinference", model: MODEL, extendedContext: false },
    credentials: { apiKey: "cinf-test-key" },
    log: { debug() {}, info() {}, warn() {}, error() {} },
    clientRawRequest: {
      endpoint: "/v1/messages",
      body,
      headers: new Headers({
        "anthropic-beta": CLIENT_BETA,
        accept: stream ? "text/event-stream" : "application/json",
      }),
    },
    userAgent: "claude-cli/2.1.0 (external, cli)",
  } as Parameters<typeof handleChatCore>[0]);

  assert.equal(fetch.mock.callCount(), 1);
  const [url, options] = fetch.mock.calls[0].arguments;
  assert.equal(String(url), "https://api.cheaperinference.com/v1/messages");
  assert.equal(new Headers(options?.headers).get("anthropic-beta"), CLIENT_BETA);
  const sent: { stream?: boolean; safeguards?: unknown } = JSON.parse(String(options?.body));
  assert.equal(sent.stream, stream);
  assert.deepEqual(sent.safeguards, SAFEGUARDS);
  assert.ok(result.success, "handleChatCore should succeed");
  assert.equal(result.response.status, 200);
  return result.response;
}

test("native Cheaper Inference Messages SSE preserves message_delta.delta.safeguard_results", async (t) => {
  const events = [
    {
      type: "message_start",
      message: {
        ...MESSAGE,
        content: [],
        stop_reason: null,
        usage: { input_tokens: 12, output_tokens: 0 },
      },
    },
    { type: "content_block_start", index: 0, content_block: { type: "text", text: "" } },
    { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "Hi" } },
    { type: "content_block_stop", index: 0 },
    {
      type: "message_delta",
      delta: { stop_reason: "end_turn", stop_sequence: null, safeguard_results: SAFEGUARD_RESULTS },
      usage: { output_tokens: 1 },
    },
    { type: "message_stop" },
  ];
  const sse = events.map((event) => `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`);
  const response = await requestMessages(
    t,
    true,
    new Response(sse.join(""), { headers: { "content-type": "text/event-stream" } })
  );

  assert.match(response.headers.get("content-type") ?? "", /^text\/event-stream\b/);
  const messageDelta = (await response.text())
    .split(/\r?\n\r?\n/)
    .map((frame) => frame.split(/\r?\n/))
    .find((lines) => lines.includes("event: message_delta"));
  assert.ok(messageDelta, "client should receive an SSE message_delta event");
  const data = messageDelta.filter((line) => line.startsWith("data:")).map((line) => line.slice(5));
  const event: { type?: string; delta?: { safeguard_results?: unknown } } = JSON.parse(
    data.join("\n")
  );
  assert.equal(event.type, "message_delta");
  assert.deepEqual(event.delta?.safeguard_results, SAFEGUARD_RESULTS);
});

test("native Cheaper Inference Messages JSON preserves top-level safeguard_results", async (t) => {
  const response = await requestMessages(
    t,
    false,
    Response.json({
      ...MESSAGE,
      content: [{ type: "text", text: "Hi" }],
      safeguard_results: SAFEGUARD_RESULTS,
    })
  );

  assert.match(response.headers.get("content-type") ?? "", /^application\/json\b/);
  const message: { type?: string; safeguard_results?: unknown } = await response.json();
  assert.equal(message.type, "message");
  assert.deepEqual(message.safeguard_results, SAFEGUARD_RESULTS);
});
