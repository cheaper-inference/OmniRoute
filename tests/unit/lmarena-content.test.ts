import assert from "node:assert/strict";
import test from "node:test";

import { formatArenaPrompt, parseArenaSSE } from "../../open-sse/executors/lmarena/stream.ts";

test("Arena renders mixed user parts without a role prefix and prefers text to image markers", () => {
  const content = [
    null,
    7,
    "hello",
    { text: false },
    { type: "image_url" },
    { type: "image_url", text: "caption" },
  ];
  assert.equal(formatArenaPrompt([{ role: "user", content }]), "hello\n[image]\ncaption");
});

test("Arena keeps role order and skips empty content", () => {
  assert.equal(
    formatArenaPrompt([
      { role: "developer", content: { text: "instructions" } },
      { role: "user", content: [] },
      { role: "assistant", content: ["response"] },
    ]),
    "Developer: instructions\n\nAssistant: response"
  );
});

test("Arena reads string fields in order and distinguishes terminal errors", () => {
  assert.deepEqual(parseArenaSSE('data: a0:{"text":42,"textDelta":"next"}'), {
    type: "text",
    content: "next",
  });
  assert.deepEqual(parseArenaSSE('g:["part"]'), { type: "thinking", content: '["part"]' });
  assert.deepEqual(parseArenaSSE('bd:{"finishReason":"error"}'), {
    type: "error",
    content: "Arena stream finished with an error",
  });
  assert.deepEqual(parseArenaSSE("d:null"), { type: "done" });
});
