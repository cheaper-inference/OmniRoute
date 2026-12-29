import assert from "node:assert/strict";
import test from "node:test";

import {
  isOpenAIStrictCompatibleSchema,
  readClaudeOutputSchema,
} from "../../open-sse/translator/helpers/claudeOutputFormat.ts";

test("only an absent current format falls back to the legacy output schema", () => {
  const schema = { type: "string" };
  const output_format = { type: "json_schema", schema };
  assert.equal(readClaudeOutputSchema({}), undefined);
  assert.deepEqual(readClaudeOutputSchema({ output_config: {}, output_format }), schema);
  for (const format of [null, { type: "json_schema", schema: [] }, { type: "text" }]) {
    assert.equal(readClaudeOutputSchema({ output_config: { format }, output_format }), undefined);
  }
});

test("strict compatibility checks every nested alternative and both definition maps", () => {
  const closed = { type: "object", additionalProperties: false };
  const optional = { ...closed, properties: { note: { type: "string" } } };
  for (const key of ["$defs", "definitions"]) {
    const wrap = (entry: unknown) => ({
      [key]: { result: { type: "array", items: { anyOf: [closed, entry] } } },
    });
    assert.equal(
      isOpenAIStrictCompatibleSchema(wrap({ ...optional, required: ["note"] })),
      true,
      key
    );
    assert.equal(isOpenAIStrictCompatibleSchema(wrap(optional)), false, key);
    assert.equal(isOpenAIStrictCompatibleSchema(wrap({ type: "object" })), false, key);
  }
});

test("strict compatibility accepts 64 nested item levels and declines deeper schemas", () => {
  let schema: Record<string, unknown> = { type: "string" };
  for (let level = 0; level < 64; level++) schema = { type: "array", items: schema };
  assert.equal(isOpenAIStrictCompatibleSchema(schema), true);
  assert.equal(isOpenAIStrictCompatibleSchema({ type: "array", items: schema }), false);
});

test("boolean schema leaves do not hide an open object later in a tuple", () => {
  const tuple = { type: "array", prefixItems: [true, false] };
  assert.equal(isOpenAIStrictCompatibleSchema(tuple), true);
  assert.equal(
    isOpenAIStrictCompatibleSchema({
      ...tuple,
      prefixItems: [...tuple.prefixItems, { type: "object" }],
    }),
    false
  );
});
