import assert from "node:assert/strict";
import test from "node:test";

import {
  extractMessageText,
  extractTwinmindSseDeltas,
  formatTwinmindToolDefs,
  lastUserText,
  listTwinmindToolNames,
  messagesHaveTwinmindToolTraffic,
  systemPrefix,
} from "../../open-sse/executors/twinmind.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

test("multipart text ignores non-records and keeps gaps for non-text records", () => {
  const content = [
    null,
    { type: "text", text: "first" },
    [],
    4,
    { type: "image" },
    { type: "input_text", text: "last" },
  ];
  assert.equal(extractMessageText(content), "first\n\nlast");
  const messages = [
    { role: "system", content: "one" },
    false,
    { role: "developer", content: "two" },
    { role: "user", content },
    null,
    [],
  ];
  assert.equal(lastUserText(messages), "first\n\nlast");
  assert.equal(systemPrefix(messages), "one\n\ntwo");
  assert.equal(messagesHaveTwinmindToolTraffic(messages), false);
  assert.equal(
    messagesHaveTwinmindToolTraffic([...messages, { role: "assistant", tool_calls: [{}] }]),
    true
  );
});

test("tool lists keep flat and nested names with string required fields", () => {
  const tools = [
    null,
    [],
    false,
    { name: "flat" },
    {
      function: {
        name: "nested",
        parameters: { required: [3, "x"], properties: { x: { type: "string" } } },
      },
    },
  ];
  assert.deepEqual(listTwinmindToolNames(tools), ["flat", "nested"]);
  assert.match(formatTwinmindToolDefs(tools), /x \(string, required\)/);
});

test("SSE parsing keeps text around malformed and non-text frames", () => {
  const lines = [
    "null",
    "[]",
    "{",
    '{"type":"text_start","content":"first"}',
    '{"type":"text_delta","content":42}',
    '{"type":"text_delta","content":"last"}',
    "[DONE]",
  ];
  assert.deepEqual(extractTwinmindSseDeltas(lines.map((line) => "data: " + line).join("\n")), [
    "first",
    "last",
  ]);
});
