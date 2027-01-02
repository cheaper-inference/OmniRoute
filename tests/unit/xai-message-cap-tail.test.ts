import assert from "node:assert/strict";
import test from "node:test";

import {
  capXaiChatMessages,
  capXaiResponsesInput,
  repairXaiResponsesInput,
} from "../../open-sse/services/xaiMessageCap.ts";

test("a crowded instruction prefix still leaves room for the newest exchange", () => {
  const developer = { role: "developer", content: "Use short answers" };
  const latest = [
    { role: "user", content: "Next question" },
    { role: "assistant", content: "Reply" },
  ];
  const messages = [
    { role: "system", content: "Earlier instruction" },
    developer,
    { role: "user", content: "Previous question" },
    { role: "assistant", content: "Previous answer" },
    ...latest,
  ];
  const original = structuredClone(messages);
  assert.deepEqual(capXaiChatMessages(messages, 3), [developer, ...latest]);
  assert.deepEqual(messages, original);
});

test("response repair drops stale unmatched calls but retains completed pairs and pending work", () => {
  const call = (call_id: string) => ({
    type: "function_call",
    call_id,
    name: "lookup",
    arguments: "{}",
  });
  const pair = [
    call("complete"),
    { type: "function_call_output", call_id: "complete", output: "result" },
  ];
  const current = [{ role: "user", content: "Continue" }, call("pending")];
  const input = [
    call("stale"),
    ...pair,
    { type: "function_call_output", output: "missing id" },
    ...current,
  ];
  assert.deepEqual(repairXaiResponsesInput(input), [...pair, ...current]);
});

test("a cut that removes the last user message preserves parallel in-flight calls", () => {
  const pending = ["first", "second"].map((call_id) => ({
    type: "function_call",
    call_id,
    name: "lookup",
    arguments: "{}",
  }));
  const input = [{ role: "user", content: "Compare" }, ...pending];
  assert.deepEqual(capXaiResponsesInput(input, 2), pending);
});
