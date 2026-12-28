import assert from "node:assert/strict";
import test from "node:test";

import { UcFrameParser, detectUcSoftError } from "../../open-sse/executors/uc/stream.ts";

const late = JSON.stringify({ message_type: "text", text: "late" });

test("UcFrameParser ignores keepalives and stops at the first terminal frame", () => {
  const parser = new UcFrameParser();
  assert.deepEqual(parser.feed(""), []);
  const payload = [
    "ping",
    "",
    JSON.stringify({ message_type: "status" }),
    JSON.stringify({ message_type: "intermediary_message", text: null }),
    JSON.stringify({ message_type: "memory_status" }),
    JSON.stringify({ message_type: "text", text: 42 }),
    JSON.stringify({ message_type: "text", text: " hello " }),
    JSON.stringify({ message_type: "text", end_of_stream: true }),
    late,
  ].join("\r\n");
  assert.deepEqual(parser.feed(payload), [
    { kind: "status", text: "" },
    { kind: "delta", text: " hello " },
    { kind: "done", text: "hello" },
  ]);
  assert.equal(parser.done, true);
  assert.deepEqual(parser.feed(late), []);
  assert.equal(parser.accumulated, " hello ");
});

test("UcFrameParser terminates on sparse errors and bounds generation diagnostics", () => {
  for (const [frame, text] of [
    [{ type: "error" }, "uc_error: error (code=error)"],
    [
      { code: "rate_limit_exceeded" },
      "uc_rate_limit_exceeded: rate_limit_exceeded (code=rate_limit_exceeded)",
    ],
    [{ message_type: "generation_failed" }, "generation_failed"],
    [{ message_type: "generation_failed", error: "x".repeat(301) }, "x".repeat(300)],
  ] as const) {
    const parser = new UcFrameParser();
    assert.deepEqual(parser.feed(JSON.stringify(frame) + "\n" + late), [{ kind: "error", text }]);
    assert.equal(parser.done, true);
    assert.deepEqual(parser.feed(late), []);
    assert.equal(parser.accumulated, "");
  }
});

test("detectUcSoftError applies the inclusive length limit before trimming", () => {
  const message = "Model is temporarily unavailable";
  assert.equal(detectUcSoftError(""), null);
  assert.equal(detectUcSoftError(message.padEnd(300)), message);
  assert.equal(detectUcSoftError(message.padEnd(301)), null);
});
