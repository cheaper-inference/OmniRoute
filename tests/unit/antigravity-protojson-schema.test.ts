import assert from "node:assert/strict";
import test from "node:test";

import {
  coerceToolSchemas,
  sanitizeClaudeToolSchema,
} from "../../open-sse/translator/helpers/schemaCoercion.ts";
import { antigravityToOpenAIRequest } from "../../open-sse/translator/request/antigravity-to-openai.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(resetDbInstance);

function translateTools(parameters: Record<string, unknown>) {
  return antigravityToOpenAIRequest(
    "gpt-4o",
    { request: { tools: [{ functionDeclarations: [{ name: "send", parameters }] }] } },
    false
  ).tools;
}

function readParameters(tools: unknown): unknown {
  assert.ok(Array.isArray(tools));
  return (tools[0].function as { parameters: unknown }).parameters;
}

test("Antigravity normalizes all six ProtoJSON tool-schema limits through nested schemas", () => {
  const schema = {
    type: "OBJECT",
    minProperties: "1",
    maxProperties: " 4 ",
    properties: {
      minLength: { type: "STRING", minLength: "0", maxLength: "9007199254740991" },
      tags: {
        type: "ARRAY",
        minItems: "1",
        maxItems: "10",
        items: {
          type: "OBJECT",
          properties: { label: { anyOf: [{ type: "STRING", minLength: "2" }, { type: "null" }] } },
          required: ["label"],
        },
      },
    },
    required: ["minLength", "tags"],
  };
  const original = structuredClone(schema);

  assert.deepEqual(readParameters(translateTools(schema)), {
    type: "object",
    minProperties: 1,
    maxProperties: 4,
    properties: {
      minLength: { type: "string", minLength: 0, maxLength: Number.MAX_SAFE_INTEGER },
      tags: {
        type: "array",
        minItems: 1,
        maxItems: 10,
        items: {
          type: "object",
          properties: { label: { anyOf: [{ type: "string", minLength: 2 }, { type: "null" }] } },
          required: ["label"],
        },
      },
    },
    required: ["minLength", "tags"],
  });
  assert.deepEqual(schema, original);
});

test("Antigravity preserves out-of-range and invalid limits, and leaves other values alone", () => {
  const schema = {
    type: "object",
    minProperties: "not-a-number",
    maxProperties: "9007199254740993",
    default: { minLength: "2" },
    properties: {
      label: { type: "string", minLength: "-1", maxLength: "3.5", enum: ["10"] },
      tags: { type: "array", minItems: "0x10", maxItems: "1e2", items: { type: "string" } },
      count: { type: "integer", minimum: "2" },
      titleText: { type: "string", minLength: "", maxLength: 80 },
    },
  };

  assert.deepEqual(readParameters(translateTools(schema)), schema);
});

test("downstream tool-schema sanitizers preserve Antigravity limits outside the safe integer range", () => {
  const tools = translateTools({
    type: "OBJECT",
    properties: { label: { type: "STRING", minLength: "2", maxLength: "9007199254740993" } },
    required: ["label"],
  });
  const expected = {
    type: "object",
    properties: { label: { type: "string", minLength: 2, maxLength: "9007199254740993" } },
    required: ["label"],
  };

  assert.deepEqual(readParameters(coerceToolSchemas(tools)), expected);
  assert.deepEqual(sanitizeClaudeToolSchema(readParameters(tools)), expected);
});
