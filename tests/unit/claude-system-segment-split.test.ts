import assert from "node:assert/strict";
import test from "node:test";
import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";
import { openaiToClaudeRequest } from "../../open-sse/translator/request/openai-to-claude.ts";
import { prepareClaudeRequest } from "../../open-sse/translator/helpers/claudeHelper.ts";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";

// CLAUDE_SYSTEM_SEGMENT_SPLIT_CACHE (opt-in): a system block that starts with <memories> or
// <project-context> is a volatile segment (recall, working-directory context). The system cache
// marker goes on the last stable block instead of the last block, and a translator that joins
// system messages keeps the volatile tail as its own unmarked block. A changed recall then does
// not rewrite the cached system entry.

const FLAG = "CLAUDE_SYSTEM_SEGMENT_SPLIT_CACHE";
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

const RULES = "You are a careful coding agent. Stable rules.";
const TOOLS_DOC = "Tool usage notes.";
const recall = (text: string) => `<memories>\nRecalled: ${text}\n</memories>`;
const project = (cwd: string) => `<project-context>\ncwd: ${cwd}\n</project-context>`;

const conversation = (systems: string[], extraTurn = false): Json => {
  const messages: Json[] = [
    ...systems.map((content) => ({ role: "system", content })),
    { role: "user", content: "first question" },
  ];
  if (extraTurn) {
    messages.push(
      {
        role: "assistant",
        content: null,
        tool_calls: [{ id: "c1", type: "function", function: { name: "lookup", arguments: "{}" } }],
      },
      { role: "tool", tool_call_id: "c1", content: "found" }
    );
  }
  return { model: "claude-sonnet-4-6", stream: false, max_tokens: 64, messages, tools: [tool] };
};

async function upstreamBody(
  context: import("node:test").TestContext,
  body: Json,
  credentials: Json = { apiKey: "fixture-key", providerSpecificData: {} },
  provider = "anthropic"
): Promise<Json> {
  const calls: Json[] = [];
  context.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit = {}) => {
    calls.push(JSON.parse(String(init.body)));
    return Response.json(reply);
  });
  const result = await handleChatCore({
    body: structuredClone(body),
    credentials,
    modelInfo: { provider, model: "claude-sonnet-4-6", extendedContext: false },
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

const system = (body: Json) => body.system as Array<{ text: string; cache_control?: unknown }>;
const markedSystem = (body: Json) =>
  system(body)
    .map((block, index) => (block.cache_control ? index : -1))
    .filter((index) => index >= 0);
const markerCount = (body: Json) => JSON.stringify(body).split('"cache_control"').length - 1;
const bareJson = (value: unknown) =>
  JSON.stringify(value, (key, v) => (key === "cache_control" ? undefined : v));
// What the system cache entry covers: the tools and the system blocks up to the marked one.
const cachedSystemPrefix = (body: Json) =>
  bareJson([body.tools, system(body).slice(0, Math.max(...markedSystem(body)) + 1)]);

test("the flag is registered, boolean and off by default", () => {
  const def = FEATURE_FLAG_DEFINITIONS.find((flag) => flag.key === FLAG);
  assert.ok(def, `${FLAG} is in the flag catalog`);
  assert.equal(def.type, "boolean");
  assert.equal(def.defaultValue, "false");
});

test("flag off: the marker sits on the last system block, the volatile one, as before", async (context) => {
  const sent = await upstreamBody(context, conversation([RULES, TOOLS_DOC, recall("A")]));
  assert.deepEqual(
    system(sent).map((block) => block.text),
    [RULES, TOOLS_DOC, recall("A")]
  );
  assert.deepEqual(markedSystem(sent), [2]);
});

test("flag on: the marker moves to the last stable block, the <memories> tail stays unmarked", async (context) => {
  process.env[FLAG] = "true";
  const sent = await upstreamBody(context, conversation([RULES, TOOLS_DOC, recall("A")]));
  assert.deepEqual(
    system(sent).map((block) => block.text),
    [RULES, TOOLS_DOC, recall("A")]
  );
  assert.deepEqual(markedSystem(sent), [1]);
});

test("flag on: the first volatile block ends the cached prefix, whatever follows it", async (context) => {
  process.env[FLAG] = "true";
  const sent = await upstreamBody(
    context,
    conversation([RULES, recall("A"), project("/repo"), "late rules"])
  );
  assert.equal(system(sent).length, 4);
  assert.deepEqual(markedSystem(sent), [0]);
});

test("flag on: a changed recall leaves the cached system prefix byte-identical; flag off rewrites it", async (context) => {
  process.env[FLAG] = "true";
  const withA = await upstreamBody(context, conversation([RULES, recall("A")]));
  const withB = await upstreamBody(
    context,
    conversation([RULES, recall("B, a different session")])
  );
  assert.equal(cachedSystemPrefix(withB), cachedSystemPrefix(withA));
  assert.notEqual(JSON.stringify(system(withB)[1]), JSON.stringify(system(withA)[1]));

  delete process.env[FLAG];
  const offA = await upstreamBody(context, conversation([RULES, recall("A")]));
  const offB = await upstreamBody(context, conversation([RULES, recall("B, a different session")]));
  assert.notEqual(cachedSystemPrefix(offB), cachedSystemPrefix(offA));
});

test("flag on, two calls: call N+1 keeps the whole system and tools of call N", async (context) => {
  process.env[FLAG] = "true";
  const systems = [RULES, recall("A"), project("/repo")];
  const first = await upstreamBody(context, conversation(systems));
  const second = await upstreamBody(context, conversation(systems, true));
  assert.equal(system(first).length, 3);
  assert.deepEqual(markedSystem(first), [0]);
  assert.equal(JSON.stringify(second.system), JSON.stringify(first.system));
  assert.equal(JSON.stringify(second.tools), JSON.stringify(first.tools));
  const firstMessages = first.messages as Json[];
  const bare = (value: unknown) =>
    JSON.stringify(value, (key, v) => (key === "cache_control" ? undefined : v));
  assert.equal(
    bare((second.messages as Json[]).slice(0, firstMessages.length)),
    bare(firstMessages)
  );
});

test("flag on: a request with no volatile segment, or with the volatile segment first, is byte-identical to flag off", async (context) => {
  for (const systems of [[RULES, TOOLS_DOC], [recall("A"), RULES], [recall("A")]]) {
    delete process.env[FLAG];
    const off = await upstreamBody(context, conversation(systems));
    process.env[FLAG] = "true";
    const on = await upstreamBody(context, conversation(systems));
    assert.equal(JSON.stringify(on), JSON.stringify(off), JSON.stringify(systems));
  }
});

test("flag on: the marker budget is not larger than with the flag off", async (context) => {
  const systems = [RULES, recall("A")];
  const off = await upstreamBody(context, conversation(systems, true));
  process.env[FLAG] = "true";
  const on = await upstreamBody(context, conversation(systems, true));
  assert.equal(markerCount(on), markerCount(off));
  assert.ok(markerCount(on) <= 4);
});

test("flag on: the split also holds for the Claude OAuth transport (billing line and sentinel in front)", async (context) => {
  process.env[FLAG] = "true";
  const sent = await upstreamBody(
    context,
    conversation([RULES, recall("A")]),
    { accessToken: "fixture-token", providerSpecificData: {} },
    "claude"
  );
  const texts = system(sent).map((block) => block.text);
  assert.equal(texts.at(-1), recall("A"));
  assert.equal(texts.at(-2), RULES);
  assert.equal(system(sent).at(-1)?.cache_control, undefined);
  assert.ok(system(sent).at(-2)?.cache_control, "the last stable block carries the marker");
});

test("translator joins system messages: the flag keeps the volatile tail as its own block", () => {
  const body = {
    messages: [
      { role: "system", content: RULES },
      { role: "system", content: recall("A") },
      { role: "user", content: "hi" },
    ],
  };
  const off = openaiToClaudeRequest("claude-sonnet-4-5", structuredClone(body), false) as Json;
  assert.equal(system(off).length, 1);
  assert.equal(system(off)[0].text, `${RULES}\n${recall("A")}`);
  process.env[FLAG] = "true";
  const on = openaiToClaudeRequest("claude-sonnet-4-5", structuredClone(body), false) as Json;
  assert.deepEqual(
    system(on).map((block) => block.text),
    [RULES, recall("A")]
  );
  assert.deepEqual(markedSystem(on), [0]);
  // The helper keeps that marker on the stable block with the flag on, and moves it without.
  const prepared = prepareClaudeRequest(structuredClone(on) as never, "anthropic", false) as Json;
  assert.deepEqual(markedSystem(prepared), [0]);
  delete process.env[FLAG];
  const preparedOff = prepareClaudeRequest(
    structuredClone(on) as never,
    "anthropic",
    false
  ) as Json;
  assert.deepEqual(markedSystem(preparedOff), [1]);
});
