import assert from "node:assert/strict";
import test from "node:test";

import {
  DEFAULT_MCP_ACCESSIBILITY_CONFIG,
  MCP_TEXT_TRUNCATION_HINT,
  propagateTruncationToStructuredContent,
  smartFilterText,
} from "../../../open-sse/services/compression/engines/mcpAccessibility/index.ts";

const config = { ...DEFAULT_MCP_ACCESSIBILITY_CONFIG, minLengthToProcess: 0, maxTextChars: 1200 };

test("a shortened text block preserves sibling metadata and marks structured output", () => {
  const content = [
    { type: "text", text: "short", index: 1 },
    { type: "text", text: "x".repeat(5000), index: 2 },
  ];
  const text = smartFilterText(JSON.stringify({ content }), config);
  assert.ok(text.length <= config.maxTextChars);
  const parsed: unknown = JSON.parse(text);
  assert.ok(
    parsed && typeof parsed === "object" && "content" in parsed && Array.isArray(parsed.content)
  );
  const blocks: unknown[] = parsed.content;
  assert.deepEqual(blocks[0], content[0]);
  const second = blocks[1];
  assert.ok(
    second &&
      typeof second === "object" &&
      "index" in second &&
      second.index === 2 &&
      "truncated" in second &&
      second.truncated === true
  );
  const result = {
    content: [null, { type: "text", text: 42 }, { type: "text", text }],
    structuredContent: { id: 5 },
    isError: false,
  };
  assert.equal(propagateTruncationToStructuredContent(result), result);
  assert.deepEqual(result.structuredContent, {
    id: 5,
    truncated: true,
    hint: MCP_TEXT_TRUNCATION_HINT,
  });
  assert.equal(result.isError, false);
});

test("non-text blocks and non-boolean markers leave structured output untouched", () => {
  const result = {
    content: [
      { type: "image", text: '{"truncated":true}' },
      { type: "text", text: '{"truncated":"true"}' },
      { type: "text", text: "invalid" },
    ],
    structuredContent: { id: 6 },
  };
  propagateTruncationToStructuredContent(result);
  assert.deepEqual(result.structuredContent, { id: 6 });
});
