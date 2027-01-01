/**
 * Gemini ends a turn with MALFORMED_FUNCTION_CALL, UNEXPECTED_TOOL_CALL or MALFORMED_RESPONSE when
 * its own parser rejected the output. These are transient: Gemini clients retry the turn once.
 * OmniRoute turned them into a synthetic failed tool call (or a content filter) for the client, so
 * a retry that would have worked never happened. The turn is now retried once before anything is
 * sent to the client (non-streaming, and buffered streaming turns); a second transient finish
 * keeps the old behaviour.
 */
import "../_setup/isolateDataDir.ts";
import test from "node:test";
import assert from "node:assert/strict";

import { runNonStreamingProviderLeg } from "../../open-sse/handlers/chatCore/nonStreamingProviderLeg.ts";
import { runEmptyTurnRetryLoop } from "../../open-sse/handlers/chatCore/emptyTurnRetryLoop.ts";
import { judgeBufferedTurn } from "../../open-sse/utils/emptyTurnRetry.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { baseInput, makeExecutorResult } from "./_helpers/nonStreamingProviderLegFixtures.ts";

type Json = Record<string, unknown>;

const TRANSIENT = ["MALFORMED_FUNCTION_CALL", "UNEXPECTED_TOOL_CALL", "MALFORMED_RESPONSE"];

const geminiBody = (parts: unknown[], finishReason = "STOP"): Json => ({
  candidates: [{ content: { role: "model", parts }, finishReason, index: 0 }],
  usageMetadata: { promptTokenCount: 5, candidatesTokenCount: 3, totalTokenCount: 8 },
  modelVersion: "gemini-2.5-flash",
  responseId: "r1",
});
const GOOD = geminiBody([{ text: "all done" }]);
const bad = (finish: string) => geminiBody([{ text: "pondering", thought: true }], finish);

function legInput(responses: Json[], calls: { n: number }, over: Json = {}) {
  return baseInput({
    provider: "gemini",
    model: "gemini-2.5-flash",
    sourceFormat: "openai",
    targetFormat: "gemini",
    clientResponseFormat: "openai",
    executeProviderRequest: async () => {
      const body = responses[Math.min(calls.n, responses.length - 1)];
      calls.n += 1;
      return makeExecutorResult(body);
    },
    ...over,
  } as never);
}

for (const finish of TRANSIENT) {
  test(`non-streaming: ${finish} is retried once and the retry's answer is served`, async () => {
    const calls = { n: 0 };
    const result = await runNonStreamingProviderLeg(legInput([bad(finish), GOOD], calls));
    assert.equal(calls.n, 2, "the first send plus exactly one retry");
    assert.equal(result.kind, "ok");
    if (result.kind !== "ok") return;
    const message = result.response.choices[0].message;
    assert.equal(message.content, "all done");
    assert.equal(JSON.stringify(result.response).includes("malformed_tool_call"), false);
  });
}

test("non-streaming: a second transient finish keeps today's answer", async () => {
  const calls = { n: 0 };
  const result = await runNonStreamingProviderLeg(
    legInput([bad("MALFORMED_FUNCTION_CALL"), bad("MALFORMED_FUNCTION_CALL")], calls)
  );
  assert.equal(calls.n, 2, "exactly one retry");
  assert.equal(result.kind, "ok");
  if (result.kind !== "ok") return;
  assert.equal(result.response.choices[0].finish_reason, "malformed_function_call");
});

test("non-streaming: a failed retry keeps the first answer", async () => {
  let n = 0;
  const result = await runNonStreamingProviderLeg(
    baseInput({
      provider: "gemini",
      model: "gemini-2.5-flash",
      sourceFormat: "openai",
      targetFormat: "gemini",
      clientResponseFormat: "openai",
      executeProviderRequest: async () => {
        n += 1;
        return n === 1
          ? makeExecutorResult(bad("MALFORMED_FUNCTION_CALL"))
          : makeExecutorResult({ error: { message: "boom" } }, 500);
      },
    } as never)
  );
  assert.equal(n, 2);
  assert.equal(result.kind, "ok");
  if (result.kind !== "ok") return;
  assert.equal(result.response.choices[0].finish_reason, "malformed_function_call");
});

test("non-streaming: a normal stop and a real tool call are sent once", async () => {
  for (const body of [
    GOOD,
    geminiBody([{ functionCall: { name: "lookup", args: { q: "x" } } }], "STOP"),
    geminiBody([{ text: "cut" }], "MAX_TOKENS"),
    geminiBody([{ text: "" }], "SAFETY"),
  ]) {
    const calls = { n: 0 };
    const result = await runNonStreamingProviderLeg(legInput([body], calls));
    assert.equal(result.kind === "ok" || result.kind === "error", true);
    assert.equal(calls.n, 1, JSON.stringify(body).slice(0, 80));
  }
});

test("non-streaming: a Gemini-format client keeps the native finish and gets no retry", async () => {
  const calls = { n: 0 };
  await runNonStreamingProviderLeg(
    legInput([bad("MALFORMED_FUNCTION_CALL"), GOOD], calls, {
      clientResponseFormat: "gemini",
      sourceFormat: "gemini",
    })
  );
  assert.equal(calls.n, 1);
});

test("non-streaming: a non-Gemini target is not inspected", async () => {
  const calls = { n: 0 };
  await runNonStreamingProviderLeg(
    baseInput({
      executeProviderRequest: async () => {
        calls.n += 1;
        return makeExecutorResult({
          id: "c",
          choices: [{ message: { role: "assistant", content: "hi" }, finish_reason: "stop" }],
          candidates: [{ finishReason: "MALFORMED_FUNCTION_CALL" }],
        });
      },
    })
  );
  assert.equal(calls.n, 1);
});

// ── buffered streaming turns (the empty-turn retry loop) ────────────────────

const frame = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;
const stream = (...frames: Json[]) => frames.map(frame).join("");
const THOUGHT = geminiBody([{ text: "pondering", thought: true }]);
const sse = (body: string) =>
  new Response(body, { status: 200, headers: { "content-type": "text/event-stream" } });
const GOOD_STREAM = stream(geminiBody([{ text: "served" }], "STOP"));
// A genuinely empty buffered turn that terminates with the transient finish.
// The empty STOP frame mirrors the original payload shape without the thought
// delta, so the probe drains to the transient finish instead of early-passing.
const badStream = (finish: string) => stream(geminiBody([], "STOP"), geminiBody([], finish));
// A turn whose visible reasoning frame is forwarded before the transient finish.
const reasonedBadStream = (finish: string) => stream(THOUGHT, geminiBody([], finish));

function loopDeps(first: string, retries: string[], seen: { n: number }, over: Json = {}) {
  return {
    providerResponse: sse(first),
    credentials: { connectionId: "conn-A", apiKey: "key-A" },
    provider: "gemini",
    currentModel: "gemini-2.5-flash",
    model: "gemini-2.5-flash",
    targetFormat: FORMATS.GEMINI,
    clientResponseFormat: FORMATS.OPENAI,
    isAborted: () => false,
    timeoutMs: 0,
    maxTimeoutMs: 0,
    maxRetries: 4,
    translatedBody: {},
    finalBody: {},
    providerUrl: "https://example.test",
    providerHeaders: {},
    correlationId: "c",
    traceId: "t",
    log: null,
    getProviderCredentials: async () => ({ connectionId: "conn-B", apiKey: "key-B" }),
    executeProviderRequest: async () => {
      const text = retries[Math.min(seen.n, retries.length - 1)];
      seen.n += 1;
      return { response: sse(text) };
    },
    noteOutcome: () => {},
    logTargetRequest: () => {},
    captureBody: (body: unknown) => body,
    ...over,
  } as Parameters<typeof runEmptyTurnRetryLoop>[0];
}

for (const finish of TRANSIENT) {
  test(`judge: a buffered Gemini turn ending ${finish} is a retry for a translated client`, () => {
    const verdict = judgeBufferedTurn(
      { kind: "text", text: badStream(finish) },
      FORMATS.GEMINI,
      FORMATS.OPENAI,
      false
    );
    assert.equal(verdict.kind, "retry");
  });
}

test("judge: normal, tool-call and Gemini-format turns pass", () => {
  const read = (text: string) => ({ kind: "text" as const, text });
  assert.equal(
    judgeBufferedTurn(read(GOOD_STREAM), FORMATS.GEMINI, FORMATS.OPENAI, false).kind,
    "pass"
  );
  const call = stream(geminiBody([{ functionCall: { name: "lookup", args: {} } }], "STOP"));
  assert.equal(judgeBufferedTurn(read(call), FORMATS.GEMINI, FORMATS.OPENAI, false).kind, "pass");
  assert.equal(
    judgeBufferedTurn(
      read(badStream("MALFORMED_FUNCTION_CALL")),
      FORMATS.GEMINI,
      FORMATS.GEMINI,
      false
    ).kind,
    "pass",
    "a Gemini client sees the native finish"
  );
});

test("loop: a transient finish is replayed once and the retry is adopted", async () => {
  const seen = { n: 0 };
  const result = await runEmptyTurnRetryLoop(
    loopDeps(badStream("MALFORMED_FUNCTION_CALL"), [GOOD_STREAM], seen)
  );
  assert.equal(seen.n, 1);
  assert.equal(result.adopted, true);
  assert.ok((await result.providerResponse.text()).includes("served"));
});

test("loop: a second transient finish is not replayed again", async () => {
  const seen = { n: 0 };
  const second = badStream("UNEXPECTED_TOOL_CALL");
  const result = await runEmptyTurnRetryLoop(
    loopDeps(badStream("MALFORMED_FUNCTION_CALL"), [second], seen)
  );
  assert.equal(seen.n, 1, "one retry, even though the retry budget is 4");
  assert.equal(result.adopted, true);
  assert.ok((await result.providerResponse.text()).includes("UNEXPECTED_TOOL_CALL"));
});

test("loop: a visible reasoning frame early-passes before a transient finish (#23897)", async () => {
  const seen = { n: 0 };
  const result = await runEmptyTurnRetryLoop(
    loopDeps(reasonedBadStream("MALFORMED_FUNCTION_CALL"), [GOOD_STREAM], seen)
  );
  assert.equal(seen.n, 0, "no retry once a usable reasoning frame was forwarded");
  assert.equal(result.adopted, false);
});
