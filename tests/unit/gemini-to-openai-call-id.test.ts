import test from "node:test";
import assert from "node:assert/strict";

import {
  createGeminiToolCallIdPairing,
  createStableGeminiCallIdFactory,
} from "../../open-sse/translator/helpers/geminiToolCallIds.ts";

const { geminiToOpenAIRequest } =
  await import("../../open-sse/translator/request/gemini-to-openai.ts");

type Msg = {
  role: string;
  tool_call_id?: string;
  tool_calls?: Array<{ id: string }>;
};

// A Gemini history whose functionCall parts carry no id (what Gemini clients usually send).
const history = () => ({
  contents: [
    { role: "user", parts: [{ text: "weather?" }] },
    { role: "model", parts: [{ functionCall: { name: "get", args: { q: "a" } } }] },
    { role: "user", parts: [{ functionResponse: { name: "get", response: { r: "1" } } }] },
    { role: "model", parts: [{ functionCall: { name: "get", args: { q: "a" } } }] },
    { role: "user", parts: [{ functionResponse: { name: "get", response: { r: "2" } } }] },
  ],
});

test("the same id-less Gemini history translates to identical messages twice", async () => {
  const a = geminiToOpenAIRequest("gpt-4.1", history(), false);
  await new Promise((resolve) => setTimeout(resolve, 5));
  const b = geminiToOpenAIRequest("gpt-4.1", history(), false);
  assert.deepEqual(a.messages, b.messages);
});

test("generated call ids stay unique within one request and pair with their responses", () => {
  const messages = geminiToOpenAIRequest("gpt-4.1", history(), false).messages as Msg[];
  const callIds = messages.flatMap((m) => (m.tool_calls ?? []).map((c) => c.id));
  assert.equal(callIds.length, 2);
  assert.notEqual(callIds[0], callIds[1]);
  assert.match(callIds[0], /^call_/);
  const replyIds = messages.filter((m) => m.role === "tool").map((m) => m.tool_call_id);
  assert.deepEqual(replyIds, callIds);
});

test("a call id set by the client is kept", () => {
  const body = {
    contents: [
      { role: "model", parts: [{ functionCall: { id: "client-1", name: "get", args: {} } }] },
    ],
  };
  const messages = geminiToOpenAIRequest("gpt-4.1", body, false).messages as Msg[];
  assert.equal(messages[0].tool_calls?.[0].id, "client-1");
});

// A client id that looks like a generated one must not be handed out again to an id-less call.
const mixedHistory = () => ({
  contents: [
    { role: "user", parts: [{ text: "go" }] },
    {
      role: "model",
      parts: [
        { functionCall: { name: "get", args: { q: "a" } } },
        { functionCall: { id: "call_gemini_0", name: "put", args: { q: "b" } } },
      ],
    },
    {
      role: "user",
      parts: [
        { functionResponse: { name: "get", response: { r: "1" } } },
        { functionResponse: { id: "call_gemini_0", name: "put", response: { r: "2" } } },
      ],
    },
  ],
});

test("an explicit id in the history is reserved before ids are generated", () => {
  const messages = geminiToOpenAIRequest("gpt-4.1", mixedHistory(), false).messages as Msg[];
  const callIds = messages.flatMap((m) => (m.tool_calls ?? []).map((c) => c.id));
  assert.equal(callIds.length, 2);
  assert.equal(new Set(callIds).size, 2, "call ids collide: " + callIds.join(", "));
  assert.equal(callIds[1], "call_gemini_0");
  const replyIds = messages.filter((m) => m.role === "tool").map((m) => m.tool_call_id);
  assert.deepEqual(replyIds, callIds);
});

test("same-name replies prefer generated ids and consume explicit matches only once", () => {
  const pairing = createGeminiToolCallIdPairing(() => "generated");
  const call = { name: "lookup" };
  pairing.callId({ ...call, id: "first" });
  pairing.callId(call);
  pairing.callId({ ...call, id: "last" });
  assert.equal(pairing.responseId({ ...call, id: "foreign" }), "foreign");
  assert.equal(pairing.responseId(call), "generated");
  assert.equal(pairing.responseId({ ...call, id: "last" }), "last");
  assert.equal(pairing.responseId(call), "first");
  assert.equal(pairing.responseId(call), "lookup");
});

test("unnamed calls pair separately and a new round clears abandoned calls", () => {
  const pairing = createGeminiToolCallIdPairing(createStableGeminiCallIdFactory(undefined));
  const call = { name: "lookup" };
  const model = { role: "model", parts: [{ functionCall: call }] };
  pairing.beginContent(model);
  const old = pairing.callId(call);
  const unnamed = pairing.callId({});
  assert.equal(pairing.responseId({ name: "unrelated" }), "unrelated");
  pairing.beginContent({ role: "user" });
  assert.equal(pairing.responseId({}), unnamed);
  pairing.beginContent(model);
  const current = pairing.callId(call);
  assert.notEqual(current, old);
  assert.equal(pairing.responseId(call), current);
  assert.equal(pairing.responseId(call), "lookup");
});

test("orphan response ids remain reserved even among malformed history entries", () => {
  const next = createStableGeminiCallIdFactory([
    null,
    { parts: "missing" },
    {
      parts: [
        null,
        { functionResponse: { id: "call_gemini_0" } },
        { functionCall: { id: "call_gemini_2" } },
      ],
    },
  ]);
  assert.equal(next(), "call_gemini_1");
  assert.equal(next(), "call_gemini_3");
});
