// @ts-nocheck
/**
 * After a Claude resend the result reports the body the last attempt sent, and a re-run of the
 * same request (the claude-usage-limit retry, or a fallback URL) keeps what an earlier refusal
 * removed, also when the tool names are normalised for Claude Code (read -> Read).
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-resend-final-body-"));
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
const schema = { type: "object", properties: { q: { type: "string", pattern: "(?<=a)b" } } };

async function run(provider, body, replies, credentials, clientHeaders) {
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
    const result = await new DefaultExecutor(provider).execute({
      model: "claude-sonnet-4-5",
      body: structuredClone(body),
      stream: false,
      clientHeaders,
      credentials,
    });
    return { sent, result };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

const relay = {
  apiKey: "synthetic-key",
  providerSpecificData: { baseUrl: "https://relay.example/v1" },
};

test("a feature resend: result.transformedBody is the body of the last attempt", async () => {
  const body = {
    model: "claude-sonnet-4-5",
    max_tokens: 64,
    messages: [{ role: "user", content: [{ type: "text", text: "go" }] }],
    tools: [
      { name: "a", description: "a", input_schema: schema },
      { name: "b", description: "b", input_schema: schema },
    ],
  };
  const { sent, result } = await run(
    "anthropic-compatible-relay",
    body,
    [err(400, "tools.1.custom.input_schema: regex pattern is not supported"), OK],
    relay
  );
  assert.equal(sent.length, 2);
  assert.deepEqual(sent[1].tools[1].input_schema, { type: "object", properties: {} });
  assert.deepEqual(result.transformedBody.tools[1].input_schema, {
    type: "object",
    properties: {},
  });
  assert.equal(JSON.stringify(result.transformedBody), JSON.stringify(sent[1]));
});

test("a history resend: result.transformedBody is the body of the last attempt", async () => {
  const image = (n) => ({
    type: "image",
    source: { type: "base64", media_type: "image/png", data: `AAAA${n}` },
  });
  const body = {
    model: "claude-sonnet-4-5",
    max_tokens: 64,
    messages: [
      { role: "user", content: [{ type: "text", text: "one" }, image(1)] },
      { role: "assistant", content: [{ type: "text", text: "ok" }] },
      { role: "user", content: [{ type: "text", text: "two" }, image(2)] },
    ],
  };
  const { sent, result } = await run(
    "anthropic-compatible-relay",
    body,
    [err(400, "Too many images"), OK],
    relay
  );
  assert.equal(sent.length, 2);
  assert.equal(JSON.stringify(result.transformedBody), JSON.stringify(sent[1]));
  assert.ok(!JSON.stringify(result.transformedBody).includes("AAAA1"));
});

test("a re-run keeps a schema removal for a Claude Code tool whose name is normalised", async () => {
  // `read` is sent as `Read` on the Claude OAuth path. The refusal names the index of the sent
  // tool; the 429 after the resend makes the executor run the same request again, and that run
  // builds a fresh body whose tool is `read` until the names are normalised.
  const body = {
    model: "claude-sonnet-4-5",
    max_tokens: 64,
    messages: [{ role: "user", content: [{ type: "text", text: "go" }] }],
    tools: [
      { name: "read", description: "read", input_schema: schema },
      { name: "plain", description: "plain", input_schema: schema },
    ],
  };
  const { sent } = await run(
    "claude",
    body,
    [
      err(400, "tools.0.custom.input_schema: regex pattern is not supported"),
      { status: 429, body: JSON.stringify({ type: "error", error: { type: "rate_limit_error" } }) },
      OK,
    ],
    { accessToken: "sk-ant-oat01-synthetic", connectionId: "conn-resend-final" },
    { "x-app": "cli", "user-agent": "claude-cli/2.1.0 (external, cli)" }
  );
  assert.equal(sent.length, 3, "refusal, resend, and the run after the 429");
  const names = sent[0].tools.map((tool) => tool.name);
  assert.ok(names.includes("Read"), `tool names are normalised: ${names}`);
  const read = names.indexOf("Read");
  const empty = { type: "object", properties: {} };
  assert.deepEqual(sent[1].tools[read].input_schema, empty, "the resend drops the schema");
  assert.deepEqual(sent[2].tools[read].input_schema, empty, "the next run drops it too");
  assert.deepEqual(sent[2].tools[1 - read].input_schema, schema, "the other tool keeps its schema");
});

test("a resend on a Claude Code request keeps the tool-name map on the reported body", async () => {
  const body = {
    model: "claude-sonnet-4-5",
    max_tokens: 64,
    messages: [{ role: "user", content: [{ type: "text", text: "go" }] }],
    tools: [
      { name: "read", description: "read", input_schema: schema },
      { name: "plain", description: "plain", input_schema: schema },
    ],
  };
  const { sent, result } = await run(
    "claude",
    body,
    [err(400, "tools.1.custom.input_schema: regex pattern is not supported"), OK],
    { accessToken: "sk-ant-oat01-synthetic", connectionId: "conn-resend-map" },
    { "x-app": "cli", "user-agent": "claude-cli/2.1.0 (external, cli)" }
  );
  assert.equal(sent.length, 2);
  const reported = result.transformedBody;
  assert.equal(JSON.stringify(reported), JSON.stringify(sent[1]), "the last attempt's body");
  const map = reported._toolNameMap;
  assert.ok(map instanceof Map && map.get("Read") === "read", "Read maps back to read");
  assert.equal(Object.keys(reported).includes("_toolNameMap"), false, "the map is not enumerable");
});
