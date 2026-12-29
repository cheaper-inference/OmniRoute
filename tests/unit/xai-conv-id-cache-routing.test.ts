import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";
import { XaiExecutor } from "../../open-sse/executors/xai.ts";

// xAI pins its prompt cache to one server per conversation key: the x-grok-conv-id header
// (or prompt_cache_key in the body) sends every call of a conversation to the same server.
// Call N and call N+1 (N plus one more turn) must therefore carry the same key.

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

const chatReply = (model: string) => ({
  id: "chatcmpl_fixture",
  object: "chat.completion",
  model,
  choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
  usage: { prompt_tokens: 4, completion_tokens: 1, total_tokens: 5 },
});

async function xaiCall(
  context: TestContext,
  messages: Json[],
  options: {
    provider?: string;
    model?: string;
    headers?: Record<string, string>;
    connectionId?: string;
    providerSpecificData?: Json;
  } = {}
): Promise<Seen> {
  const provider = options.provider ?? "xai";
  const model = options.model ?? "grok-4.3";
  const seen: Seen[] = [];
  context.mock.method(globalThis, "fetch", async (url: string, init: RequestInit = {}) => {
    seen.push({
      url: String(url),
      headers: new Headers(init.headers),
      body: JSON.parse(String(init.body)) as Json,
    });
    return Response.json(chatReply(model));
  });
  const body = { model, stream: false, max_tokens: 64, messages };
  await handleChatCore({
    body: structuredClone(body),
    credentials: {
      apiKey: "fixture-xai-key",
      connectionId: options.connectionId,
      providerSpecificData: options.providerSpecificData ?? {},
    },
    modelInfo: { provider, model, extendedContext: false },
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

test("xai chat: call N and call N+1 carry the same x-grok-conv-id", async (context) => {
  const first = await xaiCall(context, turnN());
  const second = await xaiCall(context, turnN1());
  const id = first.headers.get("x-grok-conv-id");
  assert.match(String(id), UUID);
  assert.equal(second.headers.get("x-grok-conv-id"), id);
});

test("xai Responses target: call N and call N+1 carry the same x-grok-conv-id", async (context) => {
  const options = { model: "grok-4.6" };
  const first = await xaiCall(context, turnN(), options);
  const second = await xaiCall(context, turnN1(), options);
  assert.ok(
    first.url.endsWith("/v1/responses"),
    `expected the Responses endpoint, got ${first.url}`
  );
  const id = first.headers.get("x-grok-conv-id");
  assert.match(String(id), UUID);
  assert.equal(second.headers.get("x-grok-conv-id"), id);
});

test("xai-oauth: call N and call N+1 carry the same x-grok-conv-id", async (context) => {
  const options = { provider: "xai-oauth" };
  const first = await xaiCall(context, turnN(), options);
  const second = await xaiCall(context, turnN1(), options);
  const id = first.headers.get("x-grok-conv-id");
  assert.match(String(id), UUID);
  assert.equal(second.headers.get("x-grok-conv-id"), id);
});

test("xai: another conversation, another connection and another provider id get their own key", async (context) => {
  const base = (await xaiCall(context, turnN(), { connectionId: "conn-a" })).headers.get(
    "x-grok-conv-id"
  );
  const other = await xaiCall(context, otherConversation(), { connectionId: "conn-a" });
  const otherConnection = await xaiCall(context, turnN(), { connectionId: "conn-b" });
  const oauth = await xaiCall(context, turnN(), { connectionId: "conn-a", provider: "xai-oauth" });
  assert.match(String(base), UUID);
  assert.notEqual(other.headers.get("x-grok-conv-id"), base);
  assert.notEqual(otherConnection.headers.get("x-grok-conv-id"), base);
  assert.notEqual(oauth.headers.get("x-grok-conv-id"), base);
});

test("xai: an explicit client session id joins calls and is not echoed upstream", async (context) => {
  const headers = { "x-session-affinity": "sess_client_value_1" };
  const first = await xaiCall(context, turnN(), { headers });
  const second = await xaiCall(context, otherConversation(), { headers });
  const id = first.headers.get("x-grok-conv-id");
  assert.match(String(id), UUID);
  assert.notEqual(id, headers["x-session-affinity"]);
  assert.equal(second.headers.get("x-grok-conv-id"), id);
});

test("xai: a request with no conversation identity sends no x-grok-conv-id", async () => {
  const executor = new XaiExecutor("xai");
  const credentials = { apiKey: "fixture-xai-key", providerSpecificData: {} };
  assert.equal(executor.buildHeaders(credentials, false).hasOwnProperty("x-grok-conv-id"), false);
  assert.equal(
    executor
      .buildHeaders(credentials, false, null, "grok-4.3", undefined, { messages: [] })
      .hasOwnProperty("x-grok-conv-id"),
    false
  );
});

test("xai: a connection that opts into prompt caching gets one prompt_cache_key per conversation", async (context) => {
  const providerSpecificData = { cache: { supportsPromptCaching: true } };
  const first = await xaiCall(context, turnN(), { providerSpecificData });
  const second = await xaiCall(context, turnN1(), { providerSpecificData });
  assert.match(String(first.body.prompt_cache_key), /^omni-[0-9a-f]{32}$/);
  assert.equal(second.body.prompt_cache_key, first.body.prompt_cache_key);
});

test("xai: a default connection injects no prompt_cache_key and keeps a client one", async (context) => {
  const plain = await xaiCall(context, turnN());
  assert.equal(plain.body.prompt_cache_key, undefined);
  const seen: Seen[] = [];
  context.mock.method(globalThis, "fetch", async (url: string, init: RequestInit = {}) => {
    seen.push({
      url: String(url),
      headers: new Headers(init.headers),
      body: JSON.parse(String(init.body)) as Json,
    });
    return Response.json(chatReply("grok-4.3"));
  });
  const body = {
    model: "grok-4.3",
    stream: false,
    messages: turnN(),
    prompt_cache_key: "client-key",
  };
  await handleChatCore({
    body: structuredClone(body),
    credentials: { apiKey: "fixture-xai-key", providerSpecificData: {} },
    modelInfo: { provider: "xai", model: "grok-4.3", extendedContext: false },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      headers: new Headers({ "content-type": "application/json" }),
      body: structuredClone(body),
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
  } as Parameters<typeof handleChatCore>[0]);
  context.mock.restoreAll();
  assert.equal(seen[0].body.prompt_cache_key, "client-key");
});
