import assert from "node:assert/strict";
import test from "node:test";
import {
  appendBufferedKiroToolInput,
  getBufferedKiroToolInput,
  kiroRequestDeclaresToolCallWrapperName as declares,
} from "../../open-sse/executors/kiroToolCallValidation.ts";

function request(tools: unknown) {
  return {
    conversationState: {
      currentMessage: { userInputMessage: { userInputMessageContext: { tools } } },
    },
  };
}

test("Kiro checks tool names only in valid specifications", () => {
  const invalid = [null, [], { name: "tool_call" }, { toolSpecification: { name: 42 } }];
  assert.equal(declares(request(invalid)), false);
  assert.equal(
    declares(request([...invalid, { toolSpecification: { name: " tool_call " } }])),
    true
  );
});

test("a synthesized tool name does not count as a client declaration", () => {
  const body = request([{ toolSpecification: { name: "tool_call" } }]);
  assert.equal(
    declares({ ...body, _kiroSynthesizedToolNames: new Map([["tool_call", true]]) }),
    false
  );
});

test("Kiro ignores non-record fragments and preserves object input by reference", () => {
  const pending = { toolCallId: "id", toolName: "tool_call" };
  for (const fragment of [null, [], 42]) appendBufferedKiroToolInput(pending, fragment);
  assert.equal(getBufferedKiroToolInput(pending), undefined);
  const input = { name: "lookup", arguments: { items: [1] } };
  appendBufferedKiroToolInput(pending, input);
  assert.equal(getBufferedKiroToolInput(pending), input);
  assert.throws(() => appendBufferedKiroToolInput(pending, "{}"), /mixed input fragment types/);
});
