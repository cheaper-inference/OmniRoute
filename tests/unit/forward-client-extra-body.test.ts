import assert from "node:assert/strict";
import test from "node:test";
import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";
import { openaiToClaudeRequest } from "../../open-sse/translator/request/openai-to-claude.ts";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";

// FORWARD_CLIENT_EXTRA_BODY (opt-in): the keys of an OpenAI-format `extra_body` object travel to a
// Claude target as top-level fields of the upstream body, the way the OpenAI and Anthropic SDKs
// merge `extra_body`. The Claude body is rebuilt from known fields, so they were dropped.

const FLAG = "FORWARD_CLIENT_EXTRA_BODY";
const RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");
const store = globalThis as unknown as Record<symbol, unknown>;
let savedEnv: string | undefined;
let savedResolver: unknown;

test.beforeEach(() => {
  savedEnv = process.env[FLAG];
  savedResolver = store[RESOLVER_KEY];
  // The flag comes from the environment only, never from a resolver another suite left behind.
  delete store[RESOLVER_KEY];
  delete process.env[FLAG];
});

test.afterEach(() => {
  if (savedEnv === undefined) delete process.env[FLAG];
  else process.env[FLAG] = savedEnv;
  if (savedResolver === undefined) delete store[RESOLVER_KEY];
  else store[RESOLVER_KEY] = savedResolver;
});

test.after(async () => {
  await waitForCallLogSaves(2_000);
  resetDbInstance();
});

type Json = Record<string, unknown>;
const schema = { type: "object", properties: { q: { type: "string" } } };
const tool = {
  type: "function",
  function: { name: "lookup", description: "d", parameters: schema },
};
const reply = {
  id: "msg_fixture",
  type: "message",
  model: "claude-sonnet-4-6",
  role: "assistant",
  content: [{ type: "text", text: "ok" }],
  stop_reason: "end_turn",
  usage: { input_tokens: 4, output_tokens: 1 },
};

const callN = (extra: unknown): Json => ({
  model: "claude-sonnet-4-6",
  stream: false,
  max_tokens: 64,
  temperature: 0.2,
  messages: [
    { role: "system", content: "Stable rules." },
    { role: "user", content: "first question" },
  ],
  tools: [tool],
  ...(extra === undefined ? {} : { extra_body: extra }),
});
const callN1 = (extra: unknown): Json => {
  const body = callN(extra);
  (body.messages as Json[]).push(
    {
      role: "assistant",
      content: null,
      tool_calls: [{ id: "c1", type: "function", function: { name: "lookup", arguments: "{}" } }],
    },
    { role: "tool", tool_call_id: "c1", content: "found" }
  );
  return body;
};

async function upstreamBody(context: import("node:test").TestContext, body: Json): Promise<Json> {
  const calls: Json[] = [];
  context.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit = {}) => {
    calls.push(JSON.parse(String(init.body)));
    return Response.json(reply);
  });
  const result = await handleChatCore({
    body: structuredClone(body),
    credentials: { apiKey: "fixture-key", providerSpecificData: {} },
    modelInfo: { provider: "anthropic", model: "claude-sonnet-4-6", extendedContext: false },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      headers: new Headers({ "content-type": "application/json" }),
      body: structuredClone(body),
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
  } as Parameters<typeof handleChatCore>[0]);
  context.mock.restoreAll();
  assert.equal(result.success, true);
  assert.equal(calls.length, 1);
  return calls[0];
}

test("the flag is registered, boolean and off by default", () => {
  const def = FEATURE_FLAG_DEFINITIONS.find((flag) => flag.key === FLAG);
  assert.ok(def, `${FLAG} is in the flag catalog`);
  assert.equal(def.type, "boolean");
  assert.equal(def.defaultValue, "false");
});

test("flag off: extra_body keys are dropped, as before", async (context) => {
  const sent = await upstreamBody(context, callN({ foo: 1, nested: { a: [1, 2] } }));
  assert.equal("foo" in sent, false);
  assert.equal("nested" in sent, false);
  assert.equal("extra_body" in sent, false);
});

test("flag on: extra_body keys reach the Claude upstream body as top-level fields", async (context) => {
  process.env[FLAG] = "true";
  const sent = await upstreamBody(context, callN({ foo: 1, nested: { a: [1, 2] } }));
  assert.equal(sent.foo, 1);
  assert.deepEqual(sent.nested, { a: [1, 2] });
  assert.equal("extra_body" in sent, false);
});

test("flag on: a request without extra_body is byte-identical to the flag-off request", async (context) => {
  const off = await upstreamBody(context, callN(undefined));
  process.env[FLAG] = "true";
  const on = await upstreamBody(context, callN(undefined));
  assert.equal(JSON.stringify(on), JSON.stringify(off));
});

test("flag on: the translator's own fields win and structural keys are never taken", async (context) => {
  process.env[FLAG] = "true";
  const plain = await upstreamBody(context, callN(undefined));
  const sent = await upstreamBody(
    context,
    callN({
      temperature: 0.9,
      max_tokens: 1,
      model: "other",
      stream: true,
      messages: [{ role: "user", content: "injected" }],
      system: "injected",
      tools: [],
      tool_choice: { type: "none" },
      _internal: true,
      keep: "yes",
    })
  );
  assert.equal(sent.keep, "yes");
  assert.equal("_internal" in sent, false);
  for (const key of [
    "temperature",
    "max_tokens",
    "model",
    "stream",
    "messages",
    "system",
    "tools",
  ]) {
    assert.deepEqual(sent[key], plain[key], key);
  }
  assert.equal("tool_choice" in sent, "tool_choice" in plain);
});

test("flag on: an extra_body that is not a plain object is ignored", async (context) => {
  process.env[FLAG] = "true";
  const plain = await upstreamBody(context, callN(undefined));
  for (const extra of [[{ foo: 1 }], "foo", 7, null, true]) {
    const sent = await upstreamBody(context, callN(extra));
    assert.equal(JSON.stringify(sent), JSON.stringify(plain), JSON.stringify(extra));
  }
});

test("translator: reads the flag per call", () => {
  const body = { messages: [{ role: "user", content: "hi" }], extra_body: { foo: 1 } };
  const off = openaiToClaudeRequest("claude-sonnet-4-5", structuredClone(body), false) as Json;
  process.env[FLAG] = "true";
  const on = openaiToClaudeRequest("claude-sonnet-4-5", structuredClone(body), false) as Json;
  assert.equal("foo" in off, false);
  assert.equal(on.foo, 1);
});

test("two calls: call N+1 keeps tools, system and the earlier messages, and the same extra field", async (context) => {
  process.env[FLAG] = "true";
  const extra = { foo: 1, nested: { a: [1, 2] } };
  const first = await upstreamBody(context, callN(extra));
  const second = await upstreamBody(context, callN1(extra));
  assert.equal(JSON.stringify(second.tools), JSON.stringify(first.tools));
  assert.equal(JSON.stringify(second.system), JSON.stringify(first.system));
  const bare = (value: unknown) =>
    JSON.stringify(value, (key, v) => (key === "cache_control" ? undefined : v));
  const firstMessages = first.messages as Json[];
  assert.equal(
    bare((second.messages as Json[]).slice(0, firstMessages.length)),
    bare(firstMessages)
  );
  assert.equal(first.foo, 1);
  assert.equal(second.foo, 1);
  assert.equal(JSON.stringify(second.nested), JSON.stringify(first.nested));
  // Every top-level field other than the conversation is identical between the two calls.
  const { messages: _a, ...restFirst } = first;
  const { messages: _b, ...restSecond } = second;
  assert.equal(JSON.stringify(restSecond), JSON.stringify(restFirst));
});
