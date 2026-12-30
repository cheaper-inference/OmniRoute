import assert from "node:assert/strict";
import { test } from "node:test";
import { decodeNativeTodoWriteCompletion } from "../../open-sse/utils/cursorAgentProtobuf/nativeTodoWrite.ts";
import {
  encodeMessage,
  encodeString,
  encodeUInt32Field,
} from "../../open-sse/utils/cursorAgentProtobuf/wire.ts";

function completion(...args: Buffer[]) {
  return decodeNativeTodoWriteCompletion(
    Buffer.concat([
      encodeString(1, "call"),
      encodeMessage(2, [encodeMessage(9, [encodeMessage(1, args)])]),
    ])
  );
}
const first = encodeMessage(1, [encodeString(2, "read"), encodeUInt32Field(3, 3)]);
test("preserves todo order across merge and unknown fields", () => {
  assert.deepEqual(
    completion(
      first,
      encodeUInt32Field(2, 1),
      encodeString(7, "ignored"),
      encodeMessage(1, [encodeString(2, "write"), encodeUInt32Field(3, 1)])
    ),
    {
      kind: "native_todo_write",
      toolCallId: "call",
      merge: true,
      todos: [
        { content: "read", status: "completed" },
        { content: "write", status: "pending" },
      ],
    }
  );
});
test("rejects the entire completion when a later todo is malformed", () => {
  for (const invalid of [
    encodeUInt32Field(1, 1),
    encodeMessage(1, [encodeString(2, "missing")]),
    encodeMessage(1, [encodeString(2, "unknown"), encodeUInt32Field(3, 9)]),
    encodeMessage(1, [encodeString(2, "a"), encodeString(2, "b"), encodeUInt32Field(3, 2)]),
  ]) {
    assert.equal(completion(first, invalid), null);
  }
});
test("defaults merge to false but rejects repeated merge flags", () => {
  assert.equal(completion(first)?.merge, false);
  assert.equal(completion(first, encodeUInt32Field(2, 1), encodeUInt32Field(2, 1)), null);
});
