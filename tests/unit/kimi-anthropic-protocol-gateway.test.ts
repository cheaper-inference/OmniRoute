// @ts-nocheck
/**
 * What the Kimi Code CLI sends over its Anthropic protocol (KIMI_ANTHROPIC_PROTOCOL launch option):
 * /v1/messages with its own ephemeral markers on the system block, the last tool and the last
 * message. The gateway must forward those markers as the client wrote them, and a second call
 * (the same conversation plus one turn) must reach the upstream with a byte-identical prefix.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kimi-anthropic-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { extractApiKey } = await import("../../src/sse/services/auth.ts");

const originalFetch = globalThis.fetch;
const log = { debug() {}, info() {}, warn() {}, error() {} };
const BETAS = ["interleaved-thinking-2025-05-14", "context-management-2025-06-27"];
const MARK = { type: "ephemeral" };

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});
test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

function turns(count) {
  const out = [];
  for (let i = 1; i <= count; i++) {
    out.push({ role: "user", content: [{ type: "text", text: `question ${i}` }] });
    if (i < count)
      out.push({ role: "assistant", content: [{ type: "text", text: `answer ${i}` }] });
  }
  return out;
}

/** The body Kimi lowers: system and last tool marked, only the final message block marked. */
function kimiBody(count) {
  const messages = turns(count);
  const last = messages[messages.length - 1];
  last.content[last.content.length - 1].cache_control = MARK;
  return {
    model: "claude-sonnet-4-6",
    max_tokens: 64000,
    stream: true,
    system: [{ type: "text", text: "You are Kimi.", cache_control: MARK }],
    tools: [
      { name: "read_file", description: "Read a file", input_schema: { type: "object" } },
      {
        name: "run_shell",
        description: "Run a command",
        input_schema: { type: "object" },
        cache_control: MARK,
      },
    ],
    messages,
  };
}

async function callUpstream(body, provider) {
  let upstream = null;
  globalThis.fetch = async (_url, init = {}) => {
    upstream = { body: JSON.parse(String(init.body || "{}")), headers: new Headers(init.headers) };
    return new Response(
      [
        `event: message_start\ndata: {"type":"message_start","message":{"id":"msg_x","model":"claude-sonnet-4-6"}}`,
        `event: content_block_start\ndata: {"type":"content_block_start","index":0,"content_block":{"type":"text","text":""}}`,
        `event: content_block_delta\ndata: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"ok"}}`,
        `event: content_block_stop\ndata: {"type":"content_block_stop","index":0}`,
        `event: message_delta\ndata: {"type":"message_delta","delta":{"stop_reason":"end_turn"}}`,
        `event: message_stop\ndata: {"type":"message_stop"}`,
      ].join("\n\n") + "\n\n",
      { status: 200, headers: { "Content-Type": "text/event-stream" } }
    );
  };
  await handleChatCore({
    body,
    modelInfo: { provider, model: "claude-sonnet-4-6", extendedContext: false },
    credentials: { apiKey: "test-key", providerSpecificData: {} },
    log,
    clientRawRequest: {
      endpoint: "/v1/messages",
      body: structuredClone(body),
      headers: new Headers({
        "content-type": "application/json",
        "anthropic-version": "2023-06-01",
        "anthropic-beta": BETAS.join(","),
      }),
    },
    userAgent: "Anthropic/JS 0.60.0",
  });
  assert.ok(upstream, "the upstream fetch was reached");
  return upstream;
}

for (const provider of ["anthropic", "claude"]) {
  test(`${provider}: two calls keep Kimi's own markers and an identical prefix`, async () => {
    const first = await callUpstream(kimiBody(3), provider);
    const second = await callUpstream(kimiBody(4), provider);

    for (const sent of [first.body, second.body]) {
      assert.deepEqual(sent.system.at(-1).cache_control, MARK, "system marker as written");
      assert.deepEqual(sent.tools.at(-1).cache_control, MARK, "last tool marker as written");
      assert.deepEqual(sent.messages.at(-1).content.at(-1).cache_control, MARK, "tail marker");
    }
    assert.equal(first.body.tools[0].cache_control, undefined, "no marker added to another tool");

    // Call N+1 is call N plus one turn: system, tools and the shared turns stay byte-equal.
    assert.equal(JSON.stringify(second.body.system), JSON.stringify(first.body.system));
    assert.equal(JSON.stringify(second.body.tools), JSON.stringify(first.body.tools));
    const shared = first.body.messages.length - 1;
    assert.equal(
      JSON.stringify(second.body.messages.slice(0, shared)),
      JSON.stringify(first.body.messages.slice(0, shared))
    );

    for (const beta of BETAS) {
      assert.ok(
        String(first.headers.get("anthropic-beta") || "").includes(beta),
        `${beta} reaches the upstream, got: ${first.headers.get("anthropic-beta")}`
      );
    }
  });
}

test("the launch token Kimi's Anthropic client sends in x-api-key is read as the API key", () => {
  const token = "olx_synthetic_launch_token";
  const request = new Request("http://127.0.0.1:20128/v1/messages", {
    method: "POST",
    headers: { "x-api-key": token, "anthropic-version": "2023-06-01" },
  });
  assert.equal(extractApiKey(request), token);
});
