import assert from "node:assert/strict";
import test from "node:test";

import { sanitizeKiroTools } from "../../open-sse/utils/kiroSanitizer.ts";

function sanitize(json: unknown) {
  const tool = { toolSpecification: { name: "lookup", inputSchema: { json } } };
  return sanitizeKiroTools([tool]).tools[0].toolSpecification.inputSchema.json;
}

test("Kiro defers required-name filtering until nested branches are merged", () => {
  const properties = { root: { type: "string" }, sibling: { type: "boolean" } };
  const schema = {
    properties: { root: properties.root },
    allOf: [
      { oneOf: [{ required: ["root", "sibling", "other"] }, { required: ["root", "sibling"] }] },
      { properties: { sibling: properties.sibling }, required: [false, "root"] },
    ],
  };
  assert.deepEqual(sanitize(schema), {
    type: "object",
    properties,
    required: ["root", "sibling"],
  });
});

test("malformed Kiro branches supply no required names to an intersection", () => {
  const schema = {
    properties: [],
    required: "ignored",
    anyOf: [null, 7, { properties: { a: { type: "string" } }, required: ["a"] }],
  };
  assert.deepEqual(sanitize(schema), {
    type: "object",
    properties: { a: { type: "string" } },
    required: [],
  });
});
