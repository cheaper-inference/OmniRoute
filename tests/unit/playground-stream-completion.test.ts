import { test } from "node:test";
import assert from "node:assert/strict";
import {
  isInterruptedStream,
  isTerminalStreamFrame,
  readStreamDataLine,
} from "../../src/lib/playground/streamCompletion.ts";

test("stream EOF after a delta without a terminal event is interrupted", () => {
  let finished = false;
  for (const frame of [
    { choices: [{ delta: { content: "Partial answer" }, finish_reason: null }] },
    { choices: [] },
  ]) {
    finished ||= isTerminalStreamFrame(frame);
  }
  assert.equal(isInterruptedStream(finished, "Partial answer"), true);
  assert.equal(isInterruptedStream(finished, ""), false);
});

test("normal Chat and Responses terminal frames allow completed text", () => {
  for (const frame of [
    "[DONE]",
    { choices: [{ finish_reason: "stop" }] },
    { choices: [{ finish_reason: "length" }] },
    { type: "response.completed" },
  ]) {
    assert.equal(isInterruptedStream(isTerminalStreamFrame(frame), "Answer"), false);
  }
  assert.equal(isTerminalStreamFrame({ type: "response.output_text.delta" }), false);
});

test("SSE data fields accept optional spaces and CRLF without interpreting other fields", () => {
  assert.equal(readStreamDataLine("data: [DONE]"), "[DONE]");
  assert.equal(readStreamDataLine("data:[DONE]\r"), "[DONE]");
  assert.equal(readStreamDataLine('data:{"choices":[]}\r'), '{"choices":[]}');
  assert.equal(readStreamDataLine("data:"), "");
  assert.equal(readStreamDataLine(": keepalive"), null);
  assert.equal(readStreamDataLine("event: response.completed"), null);
});
