import assert from "node:assert/strict";
import test from "node:test";

import { normalizeToolSchemasForProvider } from "../../open-sse/handlers/chatCore/openrouterToolSchemas.ts";

test("mixed OpenRouter tool arrays keep non-tool entries and copy only changed schemas", () => {
  const valid = { type: "function", parameters: { type: "string", pattern: "abc" } };
  const broken = { type: "function", parameters: { type: "string", pattern: "[" } };
  const nested = [broken];
  const tools = [null, false, "tool", nested, valid, broken];
  const result = normalizeToolSchemasForProvider("openrouter", tools);
  assert.notEqual(result, tools);
  assert.deepEqual(result, [
    null,
    false,
    "tool",
    nested,
    valid,
    { type: "function", parameters: { type: "string" } },
  ]);
  assert.equal(result[3], nested);
  assert.equal(result[4], valid);
  assert.equal(broken.parameters.pattern, "[");
});

test("non-array and unrecognized tool lists keep their references", () => {
  for (const tools of [{ length: 1, 0: null }, [null, [], { function: false }]]) {
    assert.equal(normalizeToolSchemasForProvider("openrouter", tools), tools);
  }
});
