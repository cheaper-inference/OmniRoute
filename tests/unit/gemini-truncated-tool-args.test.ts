import test from "node:test";
import assert from "node:assert/strict";

const { openaiToAntigravityResponse } =
  await import("../../open-sse/translator/response/openai-to-antigravity.ts");
const { translateNonStreamingResponse } =
  await import("../../open-sse/handlers/responseTranslator.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { openAIChunkToGeminiChunk, convertOpenAIResponseToGemini } =
  await import("../../open-sse/translator/response/openai-to-gemini-sse.ts");

type Part = { functionCall?: { name: string; args: unknown }; text?: string };
type Out = { candidates: Array<{ content: { parts: Part[] }; finishReason?: string }> } | null;

const call = (index: number, id: string, name: string, args: string) => ({
  index,
  id,
  type: "function",
  function: { name, arguments: args },
});
const delta = (tool_calls: unknown[], finish_reason: string | null = null) => ({
  choices: [{ index: 0, delta: { tool_calls }, finish_reason }],
});
const finish = (reason: string) => ({ choices: [{ index: 0, delta: {}, finish_reason: reason }] });

// Feed chunks through one per-stream state; return the converted chunk the finish chunk produced.
function run(chunks: unknown[]): Out {
  const state = {};
  let last: Out = null;
  for (const chunk of chunks) {
    last = openAIChunkToGeminiChunk(chunk as never, "m", state) as Out;
  }
  return last;
}
const calls = (out: Out) =>
  (out?.candidates[0].content.parts ?? []).filter((p) => p.functionCall).map((p) => p.functionCall);

test("stream: tool arguments cut off by the token limit are not run with empty args", () => {
  const out = run([delta([call(0, "c1", "write_file", '{"path":"a')]), finish("length")]);
  assert.deepEqual(calls(out), []);
  assert.equal(out?.candidates[0].finishReason, "MALFORMED_FUNCTION_CALL");
});

test("stream: tool arguments that do not parse at tool_calls finish are not run with empty args", () => {
  const out = run([delta([call(0, "c1", "write_file", '{"path":')]), finish("tool_calls")]);
  assert.deepEqual(calls(out), []);
  assert.equal(out?.candidates[0].finishReason, "MALFORMED_FUNCTION_CALL");
});

test("stream: a complete call next to a cut-off call is kept, the cut-off call is dropped", () => {
  const out = run([
    delta([call(0, "c1", "read", '{"p":"a"}'), call(1, "c2", "write", '{"q":"b')]),
    finish("length"),
  ]);
  assert.deepEqual(calls(out), [{ name: "read", args: { p: "a" }, id: "c1" }]);
  assert.equal(out?.candidates[0].finishReason, "MALFORMED_FUNCTION_CALL");
});

test("stream: complete arguments still become a functionCall and a normal finish", () => {
  const out = run([delta([call(0, "c1", "read", '{"p":"a"}')]), finish("tool_calls")]);
  assert.deepEqual(calls(out), [{ name: "read", args: { p: "a" }, id: "c1" }]);
  assert.equal(out?.candidates[0].finishReason, "STOP");
});

test("stream: a call with no arguments at all keeps empty args", () => {
  const out = run([delta([call(0, "c1", "now", "")]), finish("tool_calls")]);
  assert.deepEqual(calls(out), [{ name: "now", args: {}, id: "c1" }]);
  assert.equal(out?.candidates[0].finishReason, "STOP");
});

const nonStream = async (message: unknown, finish_reason: string) => {
  const res = await convertOpenAIResponseToGemini(
    Response.json({ model: "m", choices: [{ message, finish_reason }] }),
    "m"
  );
  return (await res.json()) as NonNullable<Out>;
};

test("non-stream: cut-off tool arguments are not run with empty args", async () => {
  const body = await nonStream(
    { role: "assistant", content: null, tool_calls: [call(0, "c1", "write_file", '{"path":"a')] },
    "length"
  );
  assert.deepEqual(calls(body), []);
  assert.equal(body.candidates[0].finishReason, "MALFORMED_FUNCTION_CALL");
});

// Clients detected by their request format get the `{ response: { candidates } }` envelope.
const envelopeStream = (chunks: unknown[]) => {
  const state = {};
  const out = chunks.map((chunk) => openaiToAntigravityResponse(chunk, state));
  return out.at(-1).response as Out;
};
const envelopeJson = (tool_calls: unknown[], finish_reason: string) => {
  const message = { role: "assistant", content: null, tool_calls };
  const body = { object: "chat.completion", choices: [{ index: 0, message, finish_reason }] };
  const out = translateNonStreamingResponse(body, FORMATS.OPENAI, FORMATS.ANTIGRAVITY);
  return (out as { response: Out }).response;
};
for (const [name, convert] of [
  ["stream", (list, reason) => envelopeStream([delta(list), finish(reason)])],
  ["non-stream", envelopeJson],
] as Array<[string, (list: unknown[], reason: string) => Out]>) {
  test(`envelope, ${name}: a cut-off call is dropped and a complete one is kept`, () => {
    const cutOff = call(1, "c2", "write_file", '{"path":"a');
    const alone = convert([cutOff], "length");
    assert.deepEqual(calls(alone), []);
    assert.equal(alone?.candidates[0].finishReason, "MALFORMED_FUNCTION_CALL");

    const both = convert([call(0, "c1", "read", '{"p":"a"}'), cutOff], "tool_calls");
    assert.deepEqual(calls(both), [{ name: "read", args: { p: "a" } }]);
    assert.equal(both?.candidates[0].finishReason, "MALFORMED_FUNCTION_CALL");
  });

  test(`envelope, ${name}: a call with no arguments keeps empty args`, () => {
    const out = convert([call(0, "c1", "now", "")], "tool_calls");
    assert.deepEqual(calls(out), [{ name: "now", args: {} }]);
    assert.equal(out?.candidates[0].finishReason, "STOP");
  });
}

test("envelope, stream: a failed turn does not finish with STOP", () => {
  assert.equal(envelopeStream([finish("error")])?.candidates[0].finishReason, "OTHER");
});

test("non-stream: complete tool arguments still become a functionCall", async () => {
  const body = await nonStream(
    { role: "assistant", content: null, tool_calls: [call(0, "c1", "read", '{"p":"a"}')] },
    "tool_calls"
  );
  assert.deepEqual(calls(body), [{ name: "read", args: { p: "a" }, id: "c1" }]);
  assert.equal(body.candidates[0].finishReason, "STOP");
});
