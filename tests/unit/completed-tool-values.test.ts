import assert from "node:assert/strict";
import test from "node:test";

import {
  drainOpenToolCallArgs,
  synthesizeCompletedToolCalls,
  withAssistantRoleOnFirstDelta,
} from "../../open-sse/translator/response/openai-responses/synthesizeCompletedToolCalls.ts";

test("only the first eligible delta in a mixed batch receives the assistant role", () => {
  const first = { content: "one" };
  const second = { content: "two" };
  const state = { roleEmitted: false };
  const chunks = [
    null,
    { choices: [] },
    { choices: [{ delta: [] }] },
    { choices: [{ delta: first }] },
    { choices: [{ delta: second }] },
  ];
  assert.equal(withAssistantRoleOnFirstDelta(state, chunks), chunks);
  assert.deepEqual(first, { content: "one", role: "assistant" });
  assert.equal(state.roleEmitted, true);
  withAssistantRoleOnFirstDelta(state, { choices: [{ delta: second }] });
  assert.deepEqual(second, { content: "two" });
});

test("completion skips invalid items and seen calls before emitting a single terminal chunk", () => {
  const state = { toolCallIndex: 1, toolCallIdsSeen: new Set<unknown>(["seen"]) };
  const call = { type: "function_call", name: "lookup", arguments: "{}" };
  const chunks = synthesizeCompletedToolCalls(state, [
    null,
    42,
    [],
    { ...call, call_id: "seen" },
    { ...call, call_id: "new" },
  ]);
  assert.ok(chunks);
  assert.equal(chunks.length, 3);
  assert.equal(state.toolCallIndex, 2);
  assert.deepEqual(chunks.at(-1)?.choices, [{ index: 0, delta: {}, finish_reason: "tool_calls" }]);
  assert.equal(synthesizeCompletedToolCalls(state, [{ ...call, call_id: "later" }]), null);
});

test("a deferred call uses the first matching snapshot and ignores unrelated values", () => {
  const entry = { index: null, deferred: true, argsBuffer: "{" };
  const state = { toolCallIndex: 2, toolCallByCallId: new Map([["pending", entry]]) };
  const chunks = drainOpenToolCallArgs(state, [
    null,
    4,
    {},
    { call_id: "other", name: "skip" },
    { call_id: "pending", name: "lookup", arguments: "{}" },
    { call_id: "pending", name: "late" },
  ]);
  assert.equal(state.toolCallIndex, 3);
  assert.equal(entry.deferred, false);
  assert.deepEqual(chunks[0].choices, [
    {
      index: 0,
      delta: {
        tool_calls: [
          {
            index: 2,
            id: "pending",
            type: "function",
            function: { name: "lookup", arguments: "{}" },
          },
        ],
      },
      finish_reason: null,
    },
  ]);
});
