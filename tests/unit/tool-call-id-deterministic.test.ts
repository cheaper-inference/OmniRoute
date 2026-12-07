import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";
import { ensureToolCallIds } from "../../open-sse/translator/helpers/toolCallHelper.ts";

// A client that sends tool calls without ids must get the same ids on every call of one
// conversation, or the upstream prompt cache misses from the first id-less turn onward.

// Loose JSON view of request and response bodies; the assertions read nested fields directly.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Json = Record<string, any>;

const openAiReply = {
  id: "chatcmpl-fixture",
  object: "chat.completion",
  created: 1_793_000_000,
  model: "fixture",
  choices: [{ index: 0, finish_reason: "stop", message: { role: "assistant", content: "ok" } }],
  usage: { prompt_tokens: 4, completion_tokens: 1, total_tokens: 5 },
};
const claudeReply = {
  id: "msg_fixture",
  type: "message",
  model: "claude-sonnet-4-6",
  role: "assistant",
  content: [{ type: "text", text: "ok" }],
  stop_reason: "end_turn",
  usage: { input_tokens: 4, output_tokens: 1 },
};

// Call N: two id-less calls in one assistant turn, answered by two id-less results.
function historyN(): Json[] {
  return [
    { role: "user", content: "look around" },
    {
      role: "assistant",
      content: null,
      tool_calls: [
        { id: "", type: "function", function: { name: "read_file", arguments: '{"path":"a.ts"}' } },
        { type: "function", function: { name: "grep", arguments: '{"q":"x"}' } },
      ],
    },
    { role: "tool", content: "file a" },
    { role: "tool", content: "grep x" },
  ];
}
// Call N+1: the same history plus one more turn.
function historyN1(): Json[] {
  return [
    ...historyN(),
    { role: "assistant", content: "done" },
    { role: "user", content: "and again" },
  ];
}

async function upstreamBody(
  context: TestContext,
  provider: string,
  model: string,
  endpoint: string,
  body: Json,
  reply: Json
): Promise<Json> {
  const calls: Json[] = [];
  context.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit = {}) => {
    calls.push(JSON.parse(String(init.body)));
    return Response.json(reply);
  });
  const result = await handleChatCore({
    body: structuredClone(body),
    credentials: { apiKey: "fixture-key", providerSpecificData: {} },
    modelInfo: { provider, model, extendedContext: false },
    clientRawRequest: {
      endpoint,
      headers: new Headers({ "content-type": "application/json" }),
      body: structuredClone(body),
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
  } as Parameters<typeof handleChatCore>[0]);
  assert.equal(result.success, true);
  assert.equal(calls.length, 1);
  return calls[0];
}

test.after(async () => {
  await waitForCallLogSaves(2_000);
  resetDbInstance();
});

test("OpenAI upstream: id-less tool calls keep the same ids and bytes on the next call", async (context) => {
  const send = (messages: Json[]) =>
    upstreamBody(
      context,
      "openai",
      "gpt-4o-mini",
      "/v1/chat/completions",
      { model: "gpt-4o-mini", stream: false, messages },
      openAiReply
    );
  const first = await send(historyN());
  context.mock.restoreAll();
  const second = await send(historyN1());

  const ids = first.messages[1].tool_calls.map((call: Json) => call.id);
  assert.equal(new Set(ids).size, 2);
  assert.deepEqual(
    first.messages.slice(2, 4).map((message: Json) => message.tool_call_id),
    ids
  );
  assert.deepEqual(second.messages.slice(0, first.messages.length), first.messages);
});

test("Mistral upstream: 9-character ids stay the same on the next call", async (context) => {
  const send = (messages: Json[]) =>
    upstreamBody(
      context,
      "mistral",
      "mistral-large-4",
      "/v1/chat/completions",
      { model: "mistral-large-4", stream: false, messages },
      openAiReply
    );
  const first = await send(historyN());
  context.mock.restoreAll();
  const second = await send(historyN1());

  const ids = first.messages[1].tool_calls.map((call: Json) => call.id);
  for (const id of ids) assert.match(id, /^[A-Za-z0-9]{9}$/);
  assert.equal(new Set(ids).size, 2);
  assert.deepEqual(
    first.messages.slice(2, 4).map((message: Json) => message.tool_call_id),
    ids
  );
  assert.deepEqual(second.messages.slice(0, first.messages.length), first.messages);
});

test("Mistral upstream: client-sent ids map to the same 9-character ids on every call", async (context) => {
  const withIds = (messages: Json[]) => {
    messages[1].tool_calls[0].id = "call_client_a";
    messages[1].tool_calls[1].id = "call_client_b";
    messages[2].tool_call_id = "call_client_a";
    messages[3].tool_call_id = "call_client_b";
    return messages;
  };
  const send = (messages: Json[]) =>
    upstreamBody(
      context,
      "mistral",
      "mistral-large-4",
      "/v1/chat/completions",
      { model: "mistral-large-4", stream: false, messages },
      openAiReply
    );
  const first = await send(withIds(historyN()));
  context.mock.restoreAll();
  const second = await send(withIds(historyN1()));

  for (const call of first.messages[1].tool_calls) assert.match(call.id, /^[A-Za-z0-9]{9}$/);
  assert.deepEqual(second.messages.slice(0, first.messages.length), first.messages);
});

test("Anthropic upstream: id-less tool calls keep the same tool_use and tool_result ids", async (context) => {
  const send = (messages: Json[]) =>
    upstreamBody(
      context,
      "anthropic",
      "claude-sonnet-4-6",
      "/v1/chat/completions",
      { model: "claude-sonnet-4-6", stream: false, max_tokens: 32, messages },
      claudeReply
    );
  const first = await send(historyN());
  context.mock.restoreAll();
  const second = await send(historyN1());

  const toolIds = (body: Json) =>
    body.messages
      .flatMap((message: Json) => (Array.isArray(message.content) ? message.content : []))
      .filter((block: Json) => block.type === "tool_use" || block.type === "tool_result")
      .map((block: Json) => block.id ?? block.tool_use_id);
  const firstIds = toolIds(first);
  assert.equal(firstIds.length, 4);
  assert.deepEqual(toolIds(second), firstIds);
  // The tail cache marker moves to the newest block; the turn itself must not change.
  const bare = (message: Json) =>
    JSON.parse(JSON.stringify(message), (key, value) =>
      key === "cache_control" ? undefined : value
    );
  assert.deepEqual(bare(second.messages[1]), bare(first.messages[1]));
});

test("the same id-less history translates to the same bytes twice (OpenAI, Claude, Responses targets)", () => {
  for (const [target, provider] of [
    [FORMATS.OPENAI, "openai"],
    [FORMATS.CLAUDE, "anthropic"],
    [FORMATS.OPENAI_RESPONSES, "openai"],
  ] as const) {
    const translate = () =>
      JSON.stringify(
        translateRequest(
          FORMATS.OPENAI,
          target,
          "fixture-model",
          { model: "fixture-model", messages: historyN() },
          false,
          null,
          provider
        )
      );
    assert.equal(translate(), translate(), `target ${target}`);
  }
});

test("Claude-shaped tool_use blocks without ids get stable ids", () => {
  const body = () => ({
    messages: [
      { role: "assistant", content: [{ type: "tool_use", name: "read_file", input: { p: 1 } }] },
      { role: "user", content: [{ type: "tool_result", content: "x" }] },
    ],
  });
  const first = ensureToolCallIds(body());
  const second = ensureToolCallIds(body());
  assert.ok((first.messages[0].content as Json[])[0].id);
  assert.deepEqual(second, first);
});

test("tool calls at different positions with the same name and arguments get different ids", () => {
  const call = () => ({ type: "function", function: { name: "read_file", arguments: "{}" } });
  const body = ensureToolCallIds({
    messages: [
      { role: "assistant", tool_calls: [call(), call()] },
      { role: "tool", content: "one" },
      { role: "tool", content: "two" },
      { role: "assistant", tool_calls: [call()] },
      { role: "tool", content: "three" },
    ],
  });
  const ids = [
    ...(body.messages[0].tool_calls ?? []).map((tc: Json) => tc.id),
    ...(body.messages[3].tool_calls ?? []).map((tc: Json) => tc.id),
  ];
  assert.equal(new Set(ids).size, 3);
});

test("Antigravity history without call ids gets the same ids on the next call", () => {
  const contents = (extra: Json[]) => [
    { role: "user", parts: [{ text: "look" }] },
    { role: "model", parts: [{ functionCall: { name: "f", args: { a: 1 } } }] },
    { role: "user", parts: [{ functionResponse: { name: "f", response: { ok: true } } }] },
    ...extra,
  ];
  const translate = (extra: Json[]) =>
    translateRequest(
      FORMATS.ANTIGRAVITY,
      FORMATS.OPENAI,
      "fixture-model",
      { request: { contents: contents(extra) } },
      false,
      null,
      "openai"
    ) as Json;
  const first = translate([]);
  const second = translate([
    { role: "model", parts: [{ text: "done" }] },
    { role: "user", parts: [{ text: "again" }] },
  ]);
  const callId = first.messages.find((m: Json) => m.tool_calls).tool_calls[0].id;
  assert.ok(callId);
  assert.deepEqual(second.messages.slice(0, first.messages.length), first.messages);
});
