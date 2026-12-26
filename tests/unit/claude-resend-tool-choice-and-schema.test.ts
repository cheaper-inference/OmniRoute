// @ts-nocheck
/**
 * A one-shot Claude resend removes a tool or a schema; what the request still says about tools
 * must stay true:
 *   - a forced tool or the last tool that a resend removes must not leave a tool_choice behind;
 *   - a schema that only has `patternProperties` is not an empty schema.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-resend-choice-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");

const originalFetch = globalThis.fetch;
test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const err = (status, message) => ({
  status,
  body: JSON.stringify({ type: "error", error: { type: "invalid_request_error", message } }),
});
const OK = { status: 200, body: JSON.stringify({ id: "msg_ok", type: "message", content: [] }) };
const schema = { type: "object", properties: { q: { type: "string" } } };
const relay = {
  apiKey: "synthetic-key",
  providerSpecificData: { baseUrl: "https://relay.example/v1" },
};

async function send(body, replies) {
  const sent = [];
  globalThis.fetch = async (_url, init = {}) => {
    sent.push(JSON.parse(String(init.body)));
    const reply = replies[Math.min(sent.length - 1, replies.length - 1)];
    return new Response(reply.body, {
      status: reply.status,
      headers: { "content-type": "application/json" },
    });
  };
  try {
    const { response } = await new DefaultExecutor("anthropic-compatible-relay").execute({
      model: "claude-sonnet-4-5",
      body: structuredClone(body),
      stream: false,
      credentials: relay,
    });
    return { sent, status: response.status };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

const user = (text) => ({ role: "user", content: [{ type: "text", text }] });
const TOOL_REF_400 = err(400, "Input tag 'tool_reference' found using 'type' does not match");
const ADVISOR_400 = err(400, "tools.0: Input tag 'advisor_20260301' found using 'type'");
const advisorTools = () => [
  { type: "advisor_20260301", name: "advisor", model: "claude-opus-5-5" },
  { name: "plain", description: "plain", input_schema: schema },
];

test("a tool_choice that names the removed advisor tool is not resent", async () => {
  const body = {
    model: "claude-sonnet-4-5",
    max_tokens: 64,
    messages: [user("go")],
    tools: advisorTools(),
    tool_choice: { type: "tool", name: "advisor" },
  };
  const { sent, status } = await send(body, [ADVISOR_400, OK]);
  assert.equal(status, 200);
  assert.equal(sent.length, 2);
  assert.equal(sent[0].tool_choice.name, "advisor");
  assert.deepEqual(
    sent[1].tools.map((tool) => tool.name),
    ["plain"]
  );
  assert.equal(Object.hasOwn(sent[1], "tool_choice"), false);
});

test("a tool_choice for a tool that stays is kept", async () => {
  const body = {
    model: "claude-sonnet-4-5",
    max_tokens: 64,
    messages: [user("go")],
    tools: advisorTools(),
    tool_choice: { type: "tool", name: "plain" },
  };
  const { sent } = await send(body, [ADVISOR_400, OK]);
  assert.deepEqual(sent[1].tool_choice, { type: "tool", name: "plain" });
});

test("when the last tool goes, the tool_choice goes with it", async () => {
  const body = {
    model: "claude-sonnet-4-5",
    max_tokens: 64,
    messages: [user("go")],
    tools: [{ type: "tool_search_tool_regex_20251119", name: "tool_search_tool_regex" }],
    tool_choice: { type: "any", disable_parallel_tool_use: true },
  };
  const { sent, status } = await send(body, [TOOL_REF_400, OK]);
  assert.equal(status, 200);
  assert.equal(sent.length, 2);
  assert.equal(Object.hasOwn(sent[1], "tool_choice"), false);
  assert.ok(!sent[1].tools?.length);
});

test("a schema with only patternProperties is not an empty schema", async () => {
  const patterned = { type: "object", patternProperties: { "^x-": { type: "string" } } };
  const body = {
    model: "claude-sonnet-4-5",
    max_tokens: 64,
    messages: [user("go")],
    tools: [
      { name: "a", description: "a", input_schema: schema },
      { name: "b", description: "b", input_schema: patterned },
    ],
  };
  const { sent, status } = await send(body, [
    err(400, "tools.1.custom.input_schema: regex pattern is not supported"),
    OK,
  ]);
  assert.equal(status, 200);
  assert.equal(sent.length, 2, "the patterned schema is resent without parameters");
  assert.deepEqual(sent[1].tools[1].input_schema, { type: "object", properties: {} });
});

test("a schema that is really empty is still not resent", async () => {
  const body = {
    model: "claude-sonnet-4-5",
    max_tokens: 64,
    messages: [user("go")],
    tools: [{ name: "a", description: "a", input_schema: { type: "object", properties: {} } }],
  };
  const { sent } = await send(body, [err(400, "tools.0.input_schema: bad"), OK]);
  assert.equal(sent.length, 1);
});
