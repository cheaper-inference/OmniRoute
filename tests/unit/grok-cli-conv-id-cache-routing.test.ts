import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";
import { GrokCliExecutor } from "../../open-sse/executors/grok-cli.ts";

// The Grok Build proxy (cli-chat-proxy) is spoken to over the Responses API. xAI sends a request
// to the server that holds the conversation's cached prefix when it carries `x-grok-conv-id`
// (header) or `prompt_cache_key` (body); the Grok Build client sends the session id as both.
// OmniRoute sent neither, so call N and call N+1 of one conversation could land on different
// servers. Both calls must now carry the same key.

type Json = Record<string, unknown>;
type Seen = { url: string; headers: Headers; body: Json };
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const SYSTEM = { role: "system", content: "You are a careful assistant." };
const FIRST = { role: "user", content: "Summarise the release notes." };
const turnN = (): Json[] => [SYSTEM, FIRST];
const turnN1 = (): Json[] => [
  ...turnN(),
  { role: "assistant", content: "Here is the summary." },
  { role: "user", content: "Shorter, please." },
];
const otherConversation = (): Json[] => [SYSTEM, { role: "user", content: "Write a haiku." }];

const responsesReply = (model: string) => ({
  id: "resp_fixture",
  object: "response",
  status: "completed",
  model,
  output: [
    {
      type: "message",
      id: "msg_fixture",
      role: "assistant",
      status: "completed",
      content: [{ type: "output_text", text: "ok", annotations: [] }],
    },
  ],
  usage: { input_tokens: 4, output_tokens: 1, total_tokens: 5 },
});

async function grokCall(
  context: TestContext,
  messages: Json[],
  options: {
    headers?: Record<string, string>;
    connectionId?: string;
    extraBody?: Json;
  } = {}
): Promise<Seen> {
  const model = "grok-4.6";
  const seen: Seen[] = [];
  context.mock.method(globalThis, "fetch", async (url: string, init: RequestInit = {}) => {
    seen.push({
      url: String(url),
      headers: new Headers(init.headers),
      body: JSON.parse(String(init.body)) as Json,
    });
    return Response.json(responsesReply(model));
  });
  const body = { model, stream: false, max_tokens: 64, messages, ...options.extraBody };
  await handleChatCore({
    body: structuredClone(body),
    credentials: {
      accessToken: "fixture-grok-token",
      connectionId: options.connectionId,
      providerSpecificData: {},
    },
    modelInfo: { provider: "grok-cli", model, extendedContext: false },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      headers: new Headers({ "content-type": "application/json", ...options.headers }),
      body: structuredClone(body),
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
  } as Parameters<typeof handleChatCore>[0]);
  context.mock.restoreAll();
  assert.equal(seen.length, 1);
  return seen[0];
}

test.after(async () => {
  await waitForCallLogSaves(2_000);
  resetDbInstance();
});

test("grok-cli: call N and call N+1 carry the same x-grok-conv-id and prompt_cache_key", async (context) => {
  const first = await grokCall(context, turnN());
  const second = await grokCall(context, turnN1());
  assert.ok(
    first.url.endsWith("/v1/responses"),
    `expected the Responses endpoint, got ${first.url}`
  );
  const id = first.headers.get("x-grok-conv-id");
  assert.match(String(id), UUID);
  assert.equal(second.headers.get("x-grok-conv-id"), id);
  // The Grok Build client sends the session id as both: header and body key are one value.
  assert.equal(first.body.prompt_cache_key, id);
  assert.equal(second.body.prompt_cache_key, id);
});

test("grok-cli: another conversation and another connection get their own key", async (context) => {
  const base = await grokCall(context, turnN(), { connectionId: "conn-a" });
  const other = await grokCall(context, otherConversation(), { connectionId: "conn-a" });
  const otherConnection = await grokCall(context, turnN(), { connectionId: "conn-b" });
  const id = base.headers.get("x-grok-conv-id");
  assert.match(String(id), UUID);
  assert.notEqual(other.headers.get("x-grok-conv-id"), id);
  assert.notEqual(otherConnection.headers.get("x-grok-conv-id"), id);
  assert.notEqual(otherConnection.body.prompt_cache_key, base.body.prompt_cache_key);
});

test("grok-cli: an explicit client session id joins calls and is not echoed upstream", async (context) => {
  const headers = { "x-session-affinity": "sess_client_value_1" };
  const first = await grokCall(context, turnN(), { headers });
  const second = await grokCall(context, otherConversation(), { headers });
  const id = first.headers.get("x-grok-conv-id");
  assert.match(String(id), UUID);
  assert.notEqual(id, headers["x-session-affinity"]);
  assert.equal(second.headers.get("x-grok-conv-id"), id);
  assert.equal(second.body.prompt_cache_key, id);
  assert.equal(JSON.stringify(first.body).includes(headers["x-session-affinity"]), false);
});

test("grok-cli: a prompt_cache_key the client sent is forwarded untouched", async (context) => {
  const out = await grokCall(context, turnN(), { extraBody: { prompt_cache_key: "client-key" } });
  assert.equal(out.body.prompt_cache_key, "client-key");
  assert.match(String(out.headers.get("x-grok-conv-id")), UUID);
});

test("grok-cli: the identity headers are unchanged and no other x-grok session header is added", async (context) => {
  const out = await grokCall(context, turnN());
  assert.equal(out.headers.get("x-grok-client-identifier"), "grok-shell");
  assert.equal(out.headers.get("x-grok-client-mode"), "headless");
  for (const name of ["x-grok-session-id", "x-grok-conv-group-id", "x-grok-turn-idx"]) {
    assert.equal(out.headers.has(name), false, name);
  }
});

test("grok-cli: a request with no conversation identity sends no x-grok-conv-id", () => {
  const executor = new GrokCliExecutor();
  const credentials = { accessToken: "fixture-grok-token", providerSpecificData: {} };
  assert.equal(executor.buildHeaders(credentials, false).hasOwnProperty("x-grok-conv-id"), false);
  assert.equal(
    executor
      .buildHeaders(credentials, false, null, "grok-4.6", undefined, { input: [] })
      .hasOwnProperty("x-grok-conv-id"),
    false
  );
});
