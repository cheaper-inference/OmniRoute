import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";
import { GlmExecutor } from "../../open-sse/executors/glm.ts";
import { executeZcodeGateway } from "../../open-sse/executors/zcode/gateway.ts";
import { buildZcodeModelRequest } from "../../open-sse/executors/zcode.ts";

// The upstream must see one session id per conversation. A random id per request means the
// provider never sees two calls of the same conversation as one session.

type Json = Record<string, unknown>;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const SYSTEM = { role: "system", content: "You are a careful assistant." };
const FIRST = { role: "user", content: "Summarise the release notes." };
// Call N, and call N+1 = call N plus one more turn.
const turnN = (): Json[] => [SYSTEM, FIRST];
const turnN1 = (): Json[] => [
  ...turnN(),
  { role: "assistant", content: "Here is the summary." },
  { role: "user", content: "Shorter, please." },
];
const otherConversation = (): Json[] => [SYSTEM, { role: "user", content: "Write a haiku." }];

const anthropicReply = {
  id: "msg_fixture",
  type: "message",
  model: "glm-5.2",
  role: "assistant",
  content: [{ type: "text", text: "ok" }],
  stop_reason: "end_turn",
  usage: { input_tokens: 4, output_tokens: 1 },
};

async function glmCall(
  context: TestContext,
  messages: Json[],
  options: {
    headers?: Record<string, string>;
    connectionId?: string;
    apiKey?: string;
    extraApiKeys?: string[];
  } = {}
): Promise<Headers> {
  const seen: Headers[] = [];
  context.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit = {}) => {
    seen.push(new Headers(init.headers));
    return Response.json(anthropicReply);
  });
  const body = { model: "glm-5.2-high", stream: false, max_tokens: 64, messages };
  const result = await handleChatCore({
    body: structuredClone(body),
    credentials: {
      apiKey: options.apiKey ?? "fixture-glm-key",
      connectionId: options.connectionId,
      providerSpecificData: options.extraApiKeys ? { extraApiKeys: options.extraApiKeys } : {},
    },
    modelInfo: { provider: "glm", model: "glm-5.2-high", extendedContext: false },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      headers: new Headers({ "content-type": "application/json", ...options.headers }),
      body: structuredClone(body),
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
  } as Parameters<typeof handleChatCore>[0]);
  context.mock.restoreAll();
  assert.equal(result.success, true);
  assert.equal(seen.length, 1);
  return seen[0];
}

test.after(async () => {
  await waitForCallLogSaves(2_000);
  resetDbInstance();
});

test("GLM Anthropic transport: call N and call N+1 carry the same X-Claude-Code-Session-Id", async (context) => {
  const first = await glmCall(context, turnN());
  const second = await glmCall(context, turnN1());
  const id = first.get("x-claude-code-session-id");
  assert.match(String(id), UUID);
  assert.equal(second.get("x-claude-code-session-id"), id);
  // A request id is per request, not per conversation.
  assert.notEqual(second.get("x-client-request-id"), first.get("x-client-request-id"));
});

test("GLM Anthropic transport: another conversation or another connection gets its own session id", async (context) => {
  const base = (await glmCall(context, turnN(), { connectionId: "conn-a" })).get(
    "x-claude-code-session-id"
  );
  const other = await glmCall(context, otherConversation(), { connectionId: "conn-a" });
  const otherConnection = await glmCall(context, turnN(), { connectionId: "conn-b" });
  assert.notEqual(other.get("x-claude-code-session-id"), base);
  assert.notEqual(otherConnection.get("x-claude-code-session-id"), base);
});

test("GLM Anthropic transport: two keys on one connection never share a session id", async (context) => {
  const keys = ["fixture-glm-key-a", "fixture-glm-key-b"];
  const sent: Array<{ key: string; session: string }> = [];
  for (let i = 0; i < 4; i++) {
    const headers = await glmCall(context, turnN(), {
      connectionId: "conn-rotating",
      apiKey: keys[0],
      extraApiKeys: [keys[1]],
    });
    sent.push({
      key: String(headers.get("x-api-key")),
      session: String(headers.get("x-claude-code-session-id")),
    });
  }
  assert.deepEqual(new Set(sent.map((call) => call.key)), new Set(keys), "both keys were used");
  for (const a of sent) {
    for (const b of sent) {
      assert.equal(
        a.session === b.session,
        a.key === b.key,
        "one conversation has one session id per upstream account, never one per connection"
      );
    }
  }
});

test("GLM Anthropic transport: an explicit client session id joins calls and is not echoed upstream", async (context) => {
  const headers = { "x-claude-code-session-id": "11111111-2222-4333-8444-555555555555" };
  const first = await glmCall(context, turnN(), { headers });
  const second = await glmCall(context, otherConversation(), { headers });
  const id = first.get("x-claude-code-session-id");
  assert.match(String(id), UUID);
  assert.notEqual(id, headers["x-claude-code-session-id"]);
  assert.equal(second.get("x-claude-code-session-id"), id);
});

test("GLM Anthropic transport: a request with no conversation identity keeps a random session id", async (context) => {
  const calls: Headers[] = [];
  context.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit = {}) => {
    calls.push(new Headers(init.headers));
    return Response.json(anthropicReply);
  });
  const executor = new GlmExecutor("glm");
  for (let i = 0; i < 2; i++) {
    await executor.execute({
      model: "glm-5.2-high",
      body: { messages: [] },
      stream: false,
      credentials: { apiKey: "fixture-glm-key", providerSpecificData: {} },
    });
  }
  assert.equal(calls.length, 2);
  assert.match(String(calls[0].get("x-claude-code-session-id")), UUID);
  assert.notEqual(
    calls[0].get("x-claude-code-session-id"),
    calls[1].get("x-claude-code-session-id")
  );
});

const SOURCE = "https://api.z.ai/api/anthropic/v1/messages";
const TARGET = "https://zcode.z.ai/api/v1/ultra-zai/anthropic/v1/messages";
const sse = 'event: message_stop\ndata: {"type":"message_stop"}\n\n';

async function zcodeCall(context: TestContext, apiKey: string, messages: Json[]): Promise<string> {
  let session = "";
  context.mock.method(globalThis, "fetch", async (url: unknown, init: RequestInit = {}) => {
    if (String(url).endsWith("/api/v1/agent/configs")) {
      return Response.json({
        code: 0,
        data: { proxyEndpoint: { mapping: [{ from: SOURCE, to: TARGET }] } },
      });
    }
    assert.equal(url, TARGET);
    session = String(new Headers(init.headers).get("x-session-id"));
    return new Response(sse, { headers: { "content-type": "text/event-stream" } });
  });
  const body = { messages, max_tokens: 256 };
  const result = await executeZcodeGateway(
    {
      model: "glm-5.3-flash",
      body,
      stream: true,
      credentials: {},
    },
    buildZcodeModelRequest(body),
    { apiKey: apiKey }
  );
  context.mock.restoreAll();
  assert.ok(!(result instanceof Response));
  await result.response.text();
  return session;
}

test("ZCode native gateway: call N and call N+1 carry the same X-Session-Id", async (context) => {
  const key = "fixture-zcode-a.synthetic-secret-a";
  const first = await zcodeCall(context, key, turnN());
  const second = await zcodeCall(context, key, turnN1());
  assert.match(first, UUID);
  assert.equal(second, first);
});

test("ZCode native gateway: another conversation or another account gets its own X-Session-Id", async (context) => {
  const key = "fixture-zcode-b.synthetic-secret-b";
  const base = await zcodeCall(context, key, turnN());
  assert.notEqual(await zcodeCall(context, key, otherConversation()), base);
  assert.notEqual(await zcodeCall(context, "fixture-zcode-d.synthetic-secret-d", turnN()), base);
});

test("ZCode native gateway: a request with no conversation identity keeps a random X-Session-Id", async (context) => {
  const key = "fixture-zcode-c.synthetic-secret-c";
  // No system prompt and no user turn: nothing to fingerprint.
  const noIdentity = [{ role: "assistant", content: "hello" }];
  const first = await zcodeCall(context, key, noIdentity);
  const second = await zcodeCall(context, key, noIdentity);
  assert.match(first, UUID);
  assert.notEqual(second, first);
});
