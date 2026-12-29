import assert from "node:assert/strict";
import test from "node:test";

import {
  isMaxaiTextFrame,
  parseMaxaiSseText,
  ThinkSplitter,
} from "../../open-sse/executors/maxai/stream.ts";

test("isMaxaiTextFrame requires mergeable string content on the text channel", () => {
  const valid = { data_key: "text", need_merge: true, text: " " };
  assert.equal(isMaxaiTextFrame(valid), true);
  assert.equal(isMaxaiTextFrame(null), false);
  assert.equal(isMaxaiTextFrame({ ...valid, data_key: "status" }), false);
  assert.equal(isMaxaiTextFrame({ ...valid, need_merge: false }), false);
  assert.equal(isMaxaiTextFrame({ ...valid, text: 42 }), false);
});

test("parseMaxaiSseText resumes after malformed keepalives and non-text payloads", () => {
  const lines = [
    'data: {"data_key":"text","need_merge":true,"text":"first "}',
    "data: ping",
    "data:",
    'data: {"data_key":"text","need_merge":true,"text":42}',
    'data: {"data_key":"text","need_merge":false,"text":"snapshot"}',
    'data: {"data_key":"text","need_merge":true,"text":"second"}',
  ];
  assert.equal(parseMaxaiSseText(lines.join("\r\n\r\n")), "first second");
});

test("ThinkSplitter separates repeated blocks across every two-chunk boundary", () => {
  const input = "start <think>first block</think>middle <think>second block</think>end";
  for (let i = 0; i <= input.length; i++) {
    const splitter = new ThinkSplitter();
    const parts = [
      splitter.feed(input.slice(0, i)),
      splitter.feed(input.slice(i)),
      splitter.flush(),
    ];
    assert.equal(
      parts.map((p) => p.reasoning).join(""),
      "first blocksecond block",
      `split at ${i}`
    );
    assert.equal(parts.map((p) => p.answer).join(""), "start middle end", `split at ${i}`);
  }
});

test("ThinkSplitter flushes an unfinished block as reasoning exactly once", () => {
  const splitter = new ThinkSplitter();
  const first = splitter.feed("before<think>unfinished");
  const tail = splitter.flush();
  assert.equal(first.answer + tail.answer, "before");
  assert.equal(first.reasoning + tail.reasoning, "unfinished");
  assert.deepEqual(splitter.flush(), { reasoning: "", answer: "" });
});
