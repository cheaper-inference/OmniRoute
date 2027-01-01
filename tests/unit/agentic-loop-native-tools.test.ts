import assert from "node:assert/strict";
import test from "node:test";
import { stalledToolLoopReason } from "../../open-sse/services/agenticLoopGuard.ts";

const customRound = (id: string, name: string, input: string) => [
  { type: "custom_tool_call", call_id: id, name, input },
  { type: "custom_tool_call_output", call_id: id, output: "ok" },
];

test("two completed identical custom tool calls are recognized as stalled", () => {
  assert.match(
    stalledToolLoopReason({
      input: [
        ...customRound("a", "record_note", "memo A"),
        ...customRound("b", "record_note", "memo A"),
      ],
    }) ?? "",
    /same tool calls/
  );
});

test("custom calls with different names or raw inputs are not a stall", () => {
  for (const [name, input] of [
    ["other_note", "memo A"],
    ["record_note", "memo B"],
  ]) {
    assert.equal(
      stalledToolLoopReason({
        input: [
          ...customRound("a", "record_note", "memo A"),
          ...customRound("b", name, input),
        ],
      }),
      null
    );
  }
});

test("missing custom result cannot prove a stall", () => {
  assert.equal(
    stalledToolLoopReason({
      input: [
        ...customRound("a", "record_note", "memo A"),
        customRound("b", "record_note", "memo A")[0],
      ],
    }),
    null
  );
});

test("two identical completed Responses shell calls are recognized as stalled", () => {
  const round = (id: string) => [
    { type: "shell_call", call_id: id, action: { commands: ["pwd"] } },
    { type: "shell_call_output", call_id: id, output: "ok" },
  ];
  assert.match(
    stalledToolLoopReason({ input: [...round("a"), ...round("b")] }) ?? "",
    /same tool calls/
  );
});
