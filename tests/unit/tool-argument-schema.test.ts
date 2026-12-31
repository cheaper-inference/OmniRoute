import assert from "node:assert/strict";
import test from "node:test";

import { validateSchema } from "../../open-sse/utils/toolArgumentSchema.ts";

test("array enum validation preserves value types and reports the failing index", () => {
  const schema = { type: "array", items: { enum: [0, false, null, "yes"] } };
  assert.deepEqual(validateSchema([0, false, null, "yes"], schema, "args"), []);
  assert.deepEqual(validateSchema([false, "0", "yes"], schema, "args"), [
    'args[1] must be one of 0, false, null, "yes"',
  ]);
});

test("nested arrays propagate own-property validation to object items", () => {
  const schema = {
    type: "array",
    items: { type: "array", items: { type: "object", required: ["toString"] } },
  };
  const input = [[{ toString: "present" }, {}]];
  assert.deepEqual(validateSchema(input, schema, "args"), []);
  assert.deepEqual(validateSchema(input, schema, "args", true), [
    "args[0][1].toString is required",
  ]);
});
