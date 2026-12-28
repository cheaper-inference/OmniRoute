import assert from "node:assert/strict";
import test from "node:test";

import { appendNonStreamingSseTerminalSignal as append } from "../../open-sse/handlers/chatCore/nonStreamingSse.ts";

function terminal(body: unknown, currentEvent = "") {
  return append({ currentEvent, pendingLine: "" }, `data: ${JSON.stringify(body)}\n`);
}

test("a non-string event type falls back to the SSE event header", () => {
  assert.equal(terminal({ type: ["message_stop"] }), false);
  assert.equal(terminal({ type: 0 }, "message_stop"), true);
  assert.equal(terminal({ type: "message_start" }, "message_stop"), false);
});

test("Claude deltas distinguish empty and absent stop reasons from non-null values", () => {
  for (const delta of [null, {}, "stop_reason", { stop_reason: "" }, { stop_reason: null }]) {
    assert.equal(terminal({ type: "message_delta", delta }), false);
  }
  assert.equal(terminal({ delta: { stop_reason: false } }, "message_delta"), true);
  assert.equal(terminal({ delta: { stop_reason: "end_turn" } }, "message_delta"), true);
});

test("Gemini requires a nonempty string finish reason on the first candidate", () => {
  for (const first of [null, 1, {}, { finishReason: "" }, { finishReason: true }]) {
    assert.equal(terminal({ candidates: [first, { finishReason: "STOP" }] }), false);
  }
  assert.equal(terminal({ candidates: { finishReason: "STOP" } }), false);
  assert.equal(terminal({ candidates: [{ finishReason: "STOP" }] }), true);
});

test("a malformed typed line does not hide a split terminal line", () => {
  const state = { currentEvent: "", pendingLine: "" };
  assert.equal(append(state, 'data: {"type":}\ndata: {"type":"response.'), false);
  assert.equal(append(state, 'completed"}\r\n'), true);
});
