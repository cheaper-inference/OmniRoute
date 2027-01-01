import assert from "node:assert/strict";
import test from "node:test";
import "../_setup/isolateDataDir.ts";
import { geminiToOpenAIResponse } from "../../open-sse/translator/response/gemini-to-openai.ts";
import { translateNonStreamingResponse } from "../../open-sse/handlers/responseTranslator.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import {
  clearGeminiThoughtSignatures,
  getGeminiThoughtSignature,
  setGeminiThoughtSignatureMode,
} from "../../open-sse/services/geminiThoughtSignatureStore.ts";
import { openaiToGeminiRequest } from "../../open-sse/translator/request/openai-to-gemini.ts";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";

// GEMINI_TOOL_CALL_THOUGHT_SIGNATURE (opt-in): a Gemini tool call that carries a thought signature
// is also sent to the client as tool_calls[].extra_content.google.thought_signature, the field the
// Vercel AI SDK openai-compatible provider reads and replays. OmniRoute keeps the signature in its
// own store; the store covers one instance and one process lifetime. With the flag on, the request
// side also reads the field back, which matters when the signature cache mode is bypass.

const FLAG = "GEMINI_TOOL_CALL_THOUGHT_SIGNATURE";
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
  clearGeminiThoughtSignatures();
});

test.afterEach(() => {
  clearGeminiThoughtSignatures();
  if (savedEnv === undefined) delete process.env[FLAG];
  else process.env[FLAG] = savedEnv;
  if (savedResolver === undefined) delete store[RESOLVER_KEY];
  else store[RESOLVER_KEY] = savedResolver;
});

type Json = Record<string, unknown>;
type ToolCall = {
  id: string;
  function: { name: string };
  extra_content?: { google: { thought_signature: string } };
};
type Chunk = { choices?: Array<{ delta?: { tool_calls?: ToolCall[] } }> };

// A signature the "bypass" cache mode accepts (basic protobuf shape); the content is synthetic.
const SIG = `R${Buffer.from([0x12, 0x00]).toString("base64")}`;
const geminiChunk = (parts: Json[]) => ({
  responseId: "resp-sig",
  modelVersion: "gemini-3-flash",
  candidates: [{ content: { role: "model", parts }, finishReason: "STOP" }],
});
const signedCall = (id: string, signature = SIG) => ({
  thoughtSignature: signature,
  functionCall: { id, name: "read_file", args: { path: "/tmp/a" } },
});

function streamToolCalls(parts: Json[], namespace: string | null = "conn-1") {
  const state = { toolCalls: new Map(), signatureNamespace: namespace };
  const events = geminiToOpenAIResponse(geminiChunk(parts), state) as Chunk[];
  return events.flatMap((event) => event.choices?.[0]?.delta?.tool_calls ?? []);
}

function nonStreamToolCalls(parts: Json[], namespace: string | null = "conn-1") {
  const out = translateNonStreamingResponse(
    geminiChunk(parts),
    FORMATS.GEMINI,
    FORMATS.OPENAI,
    null,
    null,
    undefined,
    undefined,
    { signatureNamespace: namespace }
  ) as { choices: Array<{ message: { tool_calls: ToolCall[] } }> };
  return out.choices[0].message.tool_calls;
}

test("the flag is registered, boolean and off by default", () => {
  const def = FEATURE_FLAG_DEFINITIONS.find((flag) => flag.key === FLAG);
  assert.ok(def, `${FLAG} is in the flag catalog`);
  assert.equal(def.type, "boolean");
  assert.equal(def.defaultValue, "false");
});

test("flag off: the tool call has no extra_content (stream and non-stream), the store still holds the signature", () => {
  const [streamed] = streamToolCalls([signedCall("call_a")]);
  assert.equal("extra_content" in streamed, false);
  assert.equal(getGeminiThoughtSignature("conn-1:call_a"), SIG);

  const [whole] = nonStreamToolCalls([signedCall("call_b")]);
  assert.equal("extra_content" in whole, false);
  assert.equal(getGeminiThoughtSignature("conn-1:call_b"), SIG);
});

test("flag on, stream: the tool call carries extra_content.google.thought_signature", () => {
  process.env[FLAG] = "true";
  const [call] = streamToolCalls([signedCall("call_a")]);
  assert.deepEqual(call.extra_content, { google: { thought_signature: SIG } });
  assert.equal(call.id, "call_a");
  assert.equal(call.function.name, "read_file");
  assert.equal(getGeminiThoughtSignature("conn-1:call_a"), SIG);
});

test("flag on, stream: a signature sent in its own part before the call is used", () => {
  process.env[FLAG] = "true";
  const [call] = streamToolCalls([
    { thoughtSignature: SIG },
    { functionCall: { id: "call_split", name: "read_file", args: {} } },
  ]);
  assert.deepEqual(call.extra_content, { google: { thought_signature: SIG } });
});

test("flag on, non-stream: the tool call carries extra_content.google.thought_signature", () => {
  process.env[FLAG] = "true";
  const [call] = nonStreamToolCalls([signedCall("call_b")]);
  assert.deepEqual(call.extra_content, { google: { thought_signature: SIG } });
  assert.equal(getGeminiThoughtSignature("conn-1:call_b"), SIG);
});

test("flag on: a tool call without a signature gets no extra_content, parallel calls keep their own", () => {
  process.env[FLAG] = "true";
  const [unsigned] = streamToolCalls([{ functionCall: { id: "call_u", name: "x", args: {} } }]);
  assert.equal("extra_content" in unsigned, false);
  const [unsignedWhole] = nonStreamToolCalls([
    { functionCall: { id: "call_w", name: "x", args: {} } },
  ]);
  assert.equal("extra_content" in unsignedWhole, false);

  const calls = streamToolCalls([
    signedCall("call_1", "sig-one"),
    { functionCall: { id: "call_2", name: "y", args: {} } },
    signedCall("call_3", "sig-three"),
  ]);
  assert.equal(calls[0].extra_content.google.thought_signature, "sig-one");
  assert.equal("extra_content" in calls[1], false);
  assert.equal(calls[2].extra_content.google.thought_signature, "sig-three");
});

test("flag on: apart from extra_content the tool call is identical to the flag-off one", () => {
  const off = streamToolCalls([signedCall("call_a")]);
  process.env[FLAG] = "true";
  const on = streamToolCalls([signedCall("call_a")]);
  const { extra_content: _extra, ...rest } = on[0];
  assert.equal(JSON.stringify(rest), JSON.stringify(off[0]));
});

const replayBody = (call: ToolCall) => ({
  messages: [
    { role: "user", content: "read it" },
    { role: "assistant", content: null, tool_calls: [call] },
    { role: "tool", tool_call_id: "call_a", content: "contents" },
  ],
});
const sentToGemini = (body: Json) =>
  JSON.stringify(
    openaiToGeminiRequest("gemini-3-flash", structuredClone(body), false, {
      _signatureNamespace: "conn-1",
      _provider: "gemini",
    })
  );

test("two calls, bypass mode: the signature the client replays on call N+1 reaches Gemini after a store reset", () => {
  process.env[FLAG] = "true";
  const [call] = nonStreamToolCalls([signedCall("call_a")]);
  // Another instance, or a restart: the store is empty and only the client's copy is left.
  clearGeminiThoughtSignatures();
  setGeminiThoughtSignatureMode("bypass");
  assert.ok(sentToGemini(replayBody(call)).includes(`"thoughtSignature":"${SIG}"`));
});

test("two calls: with the flag off, or in the default cache mode, the client's copy is not used", () => {
  process.env[FLAG] = "true";
  const [call] = nonStreamToolCalls([signedCall("call_a")]);
  clearGeminiThoughtSignatures();

  setGeminiThoughtSignatureMode("enabled");
  assert.equal(sentToGemini(replayBody(call)).includes(SIG), false, "enabled mode: store only");

  setGeminiThoughtSignatureMode("bypass");
  delete process.env[FLAG];
  assert.equal(sentToGemini(replayBody(call)).includes(SIG), false, "flag off: field not read");
});
