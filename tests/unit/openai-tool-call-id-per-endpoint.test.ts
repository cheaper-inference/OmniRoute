import assert from "node:assert/strict";
import test from "node:test";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";

// OpenAI answers a longer tool-call id with a different limit per endpoint:
//   Chat Completions: `string too long. Expected a string with maximum length 40`
//   Responses:        a call_id longer than 64 characters is rejected
// So provider `openai` rewrites an id over 40 on Chat Completions and an id over 64 on Responses.

type ToolCall = { id: string; type: string; function: { name: string; arguments: string } };
type Message = {
  role: string;
  content?: string | null;
  tool_calls?: ToolCall[];
  tool_call_id?: string;
};
type ChatBody = { model: string; messages: Message[]; stream: boolean };

const VALID_ID = /^[A-Za-z0-9_-]+$/;
const CHAT_MODEL = "gpt-4o"; // no Responses target format: served on /chat/completions
const RESPONSES_MODEL = "gpt-5.6-luna"; // registry target format openai-responses
const ID_40 = `call_${"a".repeat(35)}`;
const ID_41 = `call_${"b".repeat(36)}`;
const ID_64 = `call_${"c".repeat(59)}`;
const ID_65 = `call_${"d".repeat(60)}`;
const ID_86 = `call_${"e".repeat(81)}`;

function toolCall(id: string, name = "lookup"): ToolCall {
  return { id, type: "function", function: { name, arguments: "{}" } };
}

function pair(id: string): Message[] {
  return [
    { role: "assistant", content: null, tool_calls: [toolCall(id)] },
    { role: "tool", tool_call_id: id, content: "result" },
  ];
}

function transform(model: string, messages: Message[], credentials: unknown = null): ChatBody {
  return new DefaultExecutor("openai").transformRequest(
    model,
    { model, messages, stream: false },
    false,
    credentials as never
  ) as ChatBody;
}

test("chat completions: ids of 41 and 64 characters are rewritten to 40 or fewer and stay paired", () => {
  for (const id of [ID_41, ID_64, ID_65, ID_86]) {
    const out = transform(CHAT_MODEL, pair(id));
    const callId = out.messages[0].tool_calls?.[0].id ?? "";
    assert.ok(callId.length <= 40, `${id.length} -> ${callId.length}`);
    assert.match(callId, VALID_ID);
    assert.notEqual(callId, id);
    assert.equal(out.messages[1].tool_call_id, callId);
  }
});

test("chat completions: an id of 40 characters or fewer is left untouched", () => {
  for (const id of [ID_40, "call_short_1"]) {
    const out = transform(CHAT_MODEL, pair(id));
    assert.equal(out.messages[0].tool_calls?.[0].id, id);
    assert.equal(out.messages[1].tool_call_id, id);
  }
});

test("chat completions: ids that share their first 40 characters stay distinct", () => {
  const shared = `call_${"z".repeat(50)}`;
  const first = `${shared}x`;
  const second = `${shared}y`;
  const out = transform(CHAT_MODEL, [
    { role: "assistant", content: null, tool_calls: [toolCall(first), toolCall(second)] },
    { role: "tool", tool_call_id: first, content: "first" },
    { role: "tool", tool_call_id: second, content: "second" },
  ]);
  const [a, b] = (out.messages[0].tool_calls ?? []).map(({ id }) => id);
  assert.notEqual(a, b);
  assert.equal(out.messages[1].tool_call_id, a);
  assert.equal(out.messages[2].tool_call_id, b);
});

test("chat completions: call N+1 (one turn appended) rewrites the earlier ids exactly as call N", () => {
  const turn1 = pair(ID_64);
  const turn2 = [...turn1, ...pair(ID_86), { role: "user", content: "next" }];
  const first = transform(CHAT_MODEL, turn1);
  const second = transform(CHAT_MODEL, turn2);
  assert.deepEqual(second.messages.slice(0, 2), first.messages);
  assert.equal(second.messages[3].tool_call_id, second.messages[2].tool_calls?.[0].id);
});

test("chat completions: the caller's message objects are not mutated", () => {
  const messages = pair(ID_64);
  const snapshot = structuredClone(messages);
  const out = transform(CHAT_MODEL, messages);
  assert.notEqual(out.messages[0].tool_calls?.[0].id, ID_64);
  assert.deepEqual(messages, snapshot);
});

test("responses: the 64-character limit stays (an id of 41 to 64 characters is not rewritten)", () => {
  for (const id of [ID_41, ID_64]) {
    const out = transform(RESPONSES_MODEL, pair(id));
    assert.equal(out.messages[0].tool_calls?.[0].id, id);
    assert.equal(out.messages[1].tool_call_id, id);
  }
  const long = transform(RESPONSES_MODEL, pair(ID_86));
  assert.equal(long.messages[0].tool_calls?.[0].id?.length, 64);
  assert.equal(long.messages[1].tool_call_id, long.messages[0].tool_calls?.[0].id);
});

test("responses: a request forced onto the Responses endpoint keeps the 64-character limit", () => {
  const credentials = { providerSpecificData: { _omnirouteForceResponsesUpstream: true } };
  const out = transform(CHAT_MODEL, pair(ID_64), credentials);
  assert.equal(out.messages[0].tool_calls?.[0].id, ID_64);
  assert.equal(
    transform(CHAT_MODEL, pair(ID_86), credentials).messages[0].tool_calls?.[0].id?.length,
    64
  );
});

test("responses: a base URL that ends in /responses keeps the 64-character limit for a chat model", () => {
  const credentials = {
    providerSpecificData: { baseUrl: "https://gateway.example.test/v1/responses" },
  };
  assert.equal(
    new DefaultExecutor("openai").buildUrl(CHAT_MODEL, false, 0, credentials as never),
    "https://gateway.example.test/v1/responses"
  );
  const kept = transform(CHAT_MODEL, pair(ID_64), credentials);
  assert.equal(kept.messages[0].tool_calls?.[0].id, ID_64);
  assert.equal(kept.messages[1].tool_call_id, ID_64);
  const long = transform(CHAT_MODEL, pair(ID_86), credentials);
  assert.equal(long.messages[0].tool_calls?.[0].id?.length, 64);
  assert.equal(long.messages[1].tool_call_id, long.messages[0].tool_calls?.[0].id);
});

test("chat completions: a base URL that ends in /chat/completions keeps the 40-character limit", () => {
  const credentials = {
    providerSpecificData: { baseUrl: "https://gateway.example.test/v1/chat/completions" },
  };
  const out = transform(CHAT_MODEL, pair(ID_64), credentials);
  assert.ok((out.messages[0].tool_calls?.[0].id ?? "").length <= 40);
});
