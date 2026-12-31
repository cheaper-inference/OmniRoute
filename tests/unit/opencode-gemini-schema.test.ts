import assert from "node:assert/strict";
import test from "node:test";

import { sanitizeToolInputSchemas } from "../../@omniroute/opencode-plugin-v2/src/shared/gemini.ts";

test("Gemini cleans nested tuple and union schemas without editing values or property names", () => {
  const inputSchema = {
    items: [null, false, { anyOf: [true, { type: "object", additionalProperties: false }] }],
    properties: { additionalProperties: { type: "string", $schema: "draft" } },
    examples: [{ additionalProperties: true }],
  };
  const original = structuredClone(inputSchema);
  const cleaned = sanitizeToolInputSchemas([{ inputSchema }]);
  assert.deepEqual(cleaned?.[0].inputSchema, {
    items: [null, false, { anyOf: [true, { type: "object" }] }],
    properties: { additionalProperties: { type: "string" } },
    examples: [{ additionalProperties: true }],
  });
  assert.deepEqual(inputSchema, original);
});

test("a reference inside a nested schema array preserves the whole tool", () => {
  const tool = {
    inputSchema: {
      additionalProperties: false,
      oneOf: [null, { items: [{ $ref: "#/$defs/input" }] }],
    },
  };
  const cleaned = sanitizeToolInputSchemas([tool, { inputSchema: { $schema: "draft" } }]);
  assert.equal(cleaned?.[0], tool);
});
