import assert from "node:assert/strict";
import test from "node:test";

import { toTextCompletionObject } from "../../src/app/api/v1/completions/textCompletionTransform.ts";

test("normalizes mixed chat and text choices without losing falsy metadata", () => {
  const output = toTextCompletionObject({
    choices: [
      { message: { content: "" }, delta: { content: "unused" }, index: 9, logprobs: 0 },
      { message: { content: null }, delta: { content: "chunk" }, text: "unused" },
      { text: "legacy", index: "invalid", finish_reason: "stop" },
      { message: { content: ["unsupported"] }, text: "unused" },
      null,
    ],
    system_fingerprint: null,
  });
  assert.deepEqual(output.choices, [
    { text: "", index: 9, logprobs: 0, finish_reason: null },
    { text: "chunk", index: 1, logprobs: null, finish_reason: null },
    { text: "legacy", index: 2, logprobs: null, finish_reason: "stop" },
    { text: "", index: 3, logprobs: null, finish_reason: null },
    { text: "", index: 4, logprobs: null, finish_reason: null },
  ]);
  assert.equal(output.system_fingerprint, null);
});

test("passes through payloads with non-array choices by identity", () => {
  const payload = { choices: { text: "unexpected" }, model: "upstream" };
  assert.equal(toTextCompletionObject(payload, "requested"), payload);
});
