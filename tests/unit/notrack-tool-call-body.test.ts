import assert from "node:assert/strict";
import test from "node:test";

import { parseToolCallBlocks } from "../../open-sse/executors/notrack-web/tools.ts";

function block(body: string) {
  return "<\u200btool_call>" + body + "</\u200btool_call>";
}

test("malformed and unnamed call blocks stay in the original text", () => {
  for (const body of ["{", "null", "[]", "true", '{"name":1}', '{"name":""}']) {
    const content = block(body);
    assert.deepEqual(parseToolCallBlocks(content, "test"), { content, toolCalls: null });
  }
});

test("only valid blocks consume IDs and their argument forms are preserved", () => {
  const invalid = block("null");
  const content =
    block('{"name":"first","arguments":{"q":2}}') +
    invalid +
    block('{"name":"second","arguments":"raw"}') +
    block('{"name":"third"}');
  assert.deepEqual(parseToolCallBlocks(content, "test"), {
    content: invalid,
    toolCalls: [
      { id: "test_0", type: "function", function: { name: "first", arguments: '{"q":2}' } },
      { id: "test_1", type: "function", function: { name: "second", arguments: "raw" } },
      { id: "test_2", type: "function", function: { name: "third", arguments: "{}" } },
    ],
  });
});
