import assert from "node:assert/strict";
import test from "node:test";

import { extractToolSchemaMap } from "../../open-sse/translator/response/openai-responses/toolSchemas.ts";

test("mixed tools prefer nested fields and retain the last valid schema per trimmed name", () => {
  const first = { type: "object" };
  const last = { type: "object", required: ["q"] };
  const tools = [
    null,
    [],
    42,
    { name: "search", parameters: first },
    { name: "ignored", parameters: first, function: { name: " search ", parameters: last } },
    { name: "search", parameters: [] },
    { name: "fallback", function: { parameters: null }, input_schema: first },
  ];
  const result = extractToolSchemaMap({ tools });
  assert.ok(result);
  assert.deepEqual([...result.keys()], ["search", "fallback"]);
  assert.equal(result.get("search"), last);
  assert.equal(result.get("fallback"), first);
});

test("array-like lists and lists without usable schema records produce no map", () => {
  assert.equal(
    extractToolSchemaMap({ tools: { 0: { name: "x", parameters: {} }, length: 1 } }),
    null
  );
  assert.equal(
    extractToolSchemaMap({
      tools: [
        { name: " ", parameters: {} },
        { name: "x", parameters: false, input_schema: {} },
      ],
    }),
    null
  );
});
