import assert from "node:assert/strict";
import test from "node:test";

import { extractToolSchemaMap } from "../../open-sse/translator/response/openai-responses/toolSchemas.ts";

test("a tool list without a usable name and schema yields no map", () => {
  const tools = [
    null,
    "lookup",
    [{ name: "nested", parameters: {} }],
    { name: 7, parameters: {} },
    { function: { name: "  ", parameters: {} } },
    { name: "invalid", input_schema: [] },
  ];
  assert.equal(extractToolSchemaMap({ tools }), null);
});

test("mixed tool formats keep trimmed names paired with the preferred schema", () => {
  const chat = { type: "object", required: ["path"] };
  const responses = { type: "object", required: ["query"] };
  const claude = { type: "object", required: ["url"] };
  const map = extractToolSchemaMap({
    tools: [
      { name: "wrapper", parameters: {}, function: { name: " read ", parameters: chat } },
      null,
      { name: " search ", parameters: responses, input_schema: {} },
      { name: "fetch", input_schema: claude },
    ],
  });
  assert.deepEqual(
    map,
    new Map([
      ["read", chat],
      ["search", responses],
      ["fetch", claude],
    ])
  );
});
