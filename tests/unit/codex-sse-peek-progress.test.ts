import assert from "node:assert/strict";
import test from "node:test";

import {
  completeCodexSseEvents,
  hasCodexSsePeekProgress,
  scanCodexSseOutputText,
} from "../../open-sse/executors/codex/ssePeekProgress.ts";

function frame(payload: Record<string, unknown>) {
  return `data: ${JSON.stringify(payload)}\n\n`;
}

test("Codex waits for a dispatch boundary before reporting a multiline delta", () => {
  const prefix = 'event: response.output_text.delta\r\ndata: {\r\ndata:"delta":" hello"}';
  const expected = [{ type: "response.output_text.delta", delta: " hello" }];
  assert.equal(hasCodexSsePeekProgress(prefix), false);
  assert.deepEqual(completeCodexSseEvents(prefix, true), expected);
  assert.deepEqual(completeCodexSseEvents(prefix + "\r\n\r\n"), expected);
  assert.equal(hasCodexSsePeekProgress(prefix + "\r\n\r\n"), true);
});

test("Codex skips malformed data and gives the payload type precedence over the SSE label", () => {
  const ignored = [": ping", "data: [DONE]", "data: null", "data: []", "data: 7", "data: {"]
    .map((line) => line + "\n\n")
    .join("");
  const created = { type: "response.created" };
  const stream = ignored + "event: response.completed\n" + frame(created);
  assert.deepEqual(completeCodexSseEvents(stream), [created]);
  assert.equal(hasCodexSsePeekProgress(stream), false);
});

test("Codex ignores errors, empty deltas and unrelated events while waiting for progress", () => {
  const type = "response.output_text.delta";
  const prefix = [
    { type, delta: "" },
    { type, delta: 42 },
    { type, delta: "ignored", error: { code: "failed" } },
    { type: "other.delta", delta: "ignored" },
  ]
    .map(frame)
    .join("");
  assert.equal(hasCodexSsePeekProgress(prefix), false);
  assert.equal(hasCodexSsePeekProgress(prefix + "event: response.completed\rdata: {}\r\r"), true);
});

test("Codex separates visible text from tool progress and pending completion", () => {
  const type = "response.output_text.delta";
  const text =
    frame({ type, delta: "one" }) + frame({ type, delta: null }) + frame({ type, delta: " two" });
  assert.deepEqual(scanCodexSseOutputText(text), {
    outputText: "one two",
    completed: false,
    otherProgress: false,
  });
  const tool = frame({ type: "response.function_call_arguments.delta", delta: "{}" });
  const stream = text + tool + frame({ type: "response.completed" }).trimEnd();
  assert.equal(hasCodexSsePeekProgress(tool), true);
  assert.deepEqual(scanCodexSseOutputText(stream), {
    outputText: "one two",
    completed: false,
    otherProgress: true,
  });
  assert.deepEqual(scanCodexSseOutputText(stream + "\n\n"), {
    outputText: "one two",
    completed: true,
    otherProgress: true,
  });
});
