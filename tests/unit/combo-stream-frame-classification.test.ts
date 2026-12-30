import assert from "node:assert/strict";
import test from "node:test";

import { classifyHeldEvent } from "../../open-sse/services/combo/reasoningHoldback.ts";
import { classifyChatFrame } from "../../open-sse/services/combo/streamCheckpointFrames.ts";

function verdicts(frame: unknown) {
  const payload = JSON.stringify(frame);
  return [classifyHeldEvent(payload).kind, classifyChatFrame(payload).kind];
}

test("holdback and checkpoint ignore only recognized lifecycle frames", () => {
  for (const frame of [
    { type: "ping" },
    { elapsed_ms: 0 },
    { tokens_generated: 1, elapsed_ms: 2 },
  ]) {
    assert.deepEqual(verdicts(frame), ["ignore", "ignore"]);
  }
  for (const frame of [{}, [], { tokens_generated: 1, other: true }]) {
    assert.deepEqual(verdicts(frame), ["commit", "unsupported"]);
  }
});

test("unknown delta fields preserve the distinct holdback and checkpoint decisions", () => {
  const frame = (extra: unknown) => ({ choices: [{ delta: { extra } }] });
  for (const empty of [null, false, "", []]) {
    assert.deepEqual(verdicts(frame(empty)), ["ignore", "delta"]);
  }
  for (const value of [0, true, "text", [0], {}]) {
    assert.deepEqual(verdicts(frame(value)), ["commit", "unsupported"]);
  }
});

test("recoverable errors take precedence over a ping", () => {
  assert.deepEqual(
    verdicts({ type: "ping", error: { type: "stream_error", code: "stream_terminated" } }),
    ["cut", "cut"]
  );
});
