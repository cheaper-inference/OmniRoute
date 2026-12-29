import assert from "node:assert/strict";
import test from "node:test";

import {
  buildGatewayPayload,
  contentToText,
  parseGatewayResult,
} from "../../open-sse/executors/minimaxCodeGateway.ts";

test("mixed message blocks preserve text order and ignore non-text entries", () => {
  const content = [
    null,
    2,
    "one",
    { type: "input_text", text: " two" },
    [false],
    { type: "output_text", text: " three" },
  ];
  assert.equal(contentToText(content), "one two three");
  const payload = buildGatewayPayload(
    { messages: [null, { role: "user", content }], tools: "invalid" },
    "demo"
  );
  assert.deepEqual(payload.messages, [
    { role: "user", content: [{ type: "text", text: "one two three" }] },
  ]);
  assert.equal(payload.tools, undefined);
});

test("gateway responses keep text and tool calls around malformed blocks", () => {
  const result = parseGatewayResult({
    content: [
      { type: "text", text: "a" },
      null,
      [],
      { type: "tool_use", id: "1", name: "lookup" },
      3,
      { type: "text", text: "b" },
    ],
  });
  assert.equal(result.text, "ab");
  assert.deepEqual(result.toolCalls, [{ id: "1", name: "lookup", input: {} }]);
  assert.deepEqual(parseGatewayResult({ content: {} }).toolCalls, []);
});
