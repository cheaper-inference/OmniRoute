import test from "node:test";
import assert from "node:assert/strict";

const { cleanJSONSchemaForAntigravity: clean } =
  await import("../../open-sse/translator/helpers/geminiHelper.ts");
const { coerceSchemaValueShapes } =
  await import("../../open-sse/translator/helpers/schemaValueShapes.ts");
const { normalizeCodexTools } = await import("../../open-sse/executors/codex/tools.ts");
const { stripGeminiPlaceholderArgs } =
  await import("../../open-sse/translator/helpers/geminiPlaceholderArgs.ts");

type Schema = {
  type?: string;
  enum?: string[];
  items: { type: string };
  properties: { range: { items: { type: string }; prefixItems?: unknown } };
};

// Claude Code describes `[start_line, end_line]` ranges with prefixItems. Gemini has no tuple
// keyword, so the array must keep the element type instead of becoming an array of strings.
test("prefixItems of one type keeps that element type as items", () => {
  const out = clean({
    type: "object",
    properties: {
      range: { type: "array", prefixItems: [{ type: "integer" }, { type: "integer" }] },
    },
  }) as Schema;
  assert.equal(out.properties.range.items.type, "integer");
  assert.equal(out.properties.range.prefixItems, undefined);
});

test("prefixItems of mixed types keeps the most informative element schema", () => {
  const out = clean({
    type: "array",
    prefixItems: [{ type: "string" }, { type: "object", properties: { a: { type: "integer" } } }],
  }) as Schema;
  assert.equal(out.items.type, "object");
});

// Only the Gemini cleaner derives `items`: nothing on the Codex path removes `prefixItems` later.
test("guard: the shape coercer leaves prefixItems alone unless the caller asks for items", () => {
  const schema = { type: "array", prefixItems: [{ type: "integer" }, { type: "integer" }] };
  assert.equal(coerceSchemaValueShapes(schema), schema);
  const codexOptions = { coerceContainsCounts: true, stripUniqueItems: true };
  assert.equal(coerceSchemaValueShapes(schema, codexOptions), schema);
  const derived = coerceSchemaValueShapes(schema, { derivePrefixItems: true }) as Schema;
  assert.deepEqual(derived.items, { type: "integer" });
});

test("guard: a Codex tool schema with prefixItems and no items comes out unchanged", () => {
  const range = { type: "array", prefixItems: [{ type: "integer" }, { type: "integer" }] };
  const body = {
    tools: [
      {
        type: "function",
        function: { name: "read", parameters: { type: "object", properties: { range } } },
      },
    ],
  };
  normalizeCodexTools(body);
  const parameters = (body.tools[0] as { parameters: { properties: { range: unknown } } })
    .parameters;
  assert.deepEqual(parameters.properties.range, range);
});

test("guard: an explicit items schema wins over prefixItems", () => {
  const out = clean({
    type: "array",
    items: { type: "number" },
    prefixItems: [{ type: "integer" }],
  }) as Schema;
  assert.equal(out.items.type, "number");
});

// A nested single-element tuple chain must not double the schema at every level.
test("a deep nested prefixItems chain keeps a bounded node count", () => {
  const depth = 18;
  let leaf: Record<string, unknown> = { type: "integer" };
  for (let i = 0; i < depth; i += 1) leaf = { type: "array", prefixItems: [leaf] };
  const countNodes = (value: unknown): number => {
    if (!value || typeof value !== "object") return 0;
    let count = 1;
    for (const child of Object.values(value)) count += countNodes(child);
    return count;
  };
  const shaped = coerceSchemaValueShapes(leaf);
  assert.ok(countNodes(shaped) < depth * depth * 4, `nodes ${countNodes(shaped)}`);
  let node = clean(leaf) as Record<string, unknown>;
  for (let i = 0; i < depth; i += 1) node = node.items as Record<string, unknown>;
  assert.equal(node.type, "integer");
});

// A derived `items` must not share a child with the node it came from: each later cleaner phase
// walks the tree without a visited set, so a shared child is visited once per parent path.
// L(i) = { prefixItems: [{ items: L(i-1) }] } reaches L(i-1) twice per level when both are kept.
// The walk stops at a cap, so the red run fails fast instead of walking 2^depth paths.
test("a nested tuple whose element has its own items keeps one parent per object", () => {
  const depth = 40;
  const cap = 100_000;
  let leaf: Record<string, unknown> = { type: "integer" };
  for (let i = 0; i < depth; i += 1) leaf = { prefixItems: [{ items: leaf }] };
  const countVisits = (value: unknown): number => {
    let visits = 0;
    const walk = (node: unknown): void => {
      if (visits > cap || !node || typeof node !== "object") return;
      visits += 1;
      for (const child of Object.values(node)) walk(child);
    };
    walk(value);
    return visits;
  };
  const shaped = coerceSchemaValueShapes(leaf, { derivePrefixItems: true }) as Record<
    string,
    unknown
  >;
  // Boolean asserts: a failing equality would print the whole shared tree.
  assert.ok(countVisits(shaped) <= depth * 4, `visits ${countVisits(shaped)} (cap ${cap})`);
  assert.ok(shaped.prefixItems === undefined, "the derived items replace prefixItems");

  // The same shape at a depth where an unbounded walk is still cheap: the leaf type survives.
  let small: Record<string, unknown> = { type: "integer" };
  for (let i = 0; i < 10; i += 1) small = { prefixItems: [{ items: small }] };
  let node = clean(small) as Record<string, unknown>;
  for (let i = 0; i < 20; i += 1) node = node.items as Record<string, unknown>;
  assert.equal(node.type, "integer");
});

// Two object variants with the same score: the derived items must be the one that declares
// properties. Otherwise the cleaner adds its `reason` placeholder to an empty items object and
// the response stripper removes `reason` from every element, also from the one that declared it.
for (const keyword of ["items", "prefixItems"] as const) {
  test(`a tuple in ${keyword} keeps a declared reason argument in the element that has it`, () => {
    const tuple = [
      { type: "object" },
      { type: "object", properties: { reason: { type: "string" } } },
    ];
    const tool = {
      name: "Pairs",
      input_schema: {
        type: "object",
        properties: { pairs: { type: "array", [keyword]: tuple } },
      },
    };
    const cleaned = clean(tool.input_schema) as {
      properties: { pairs: { items: { properties: Record<string, unknown> } } };
    };
    assert.deepEqual(Object.keys(cleaned.properties.pairs.items.properties), ["reason"]);
    const args = { pairs: [{}, { reason: "kept" }] };
    assert.deepEqual(stripGeminiPlaceholderArgs("Pairs", args, [tool]), args);
  });
}

test("a response schema keeps a null enum member as nullable", () => {
  const out = clean({ enum: ["a", null] }, { preserveNullable: true }) as Schema & {
    nullable?: boolean;
  };
  assert.equal(out.nullable, true);
  assert.deepEqual(out.enum, ["a"]);
});

// An explicit type that excludes null decides: a null enum member must not allow a null the
// client schema did not.
test("a response schema with an explicit string type does not become nullable from its enum", () => {
  const out = clean({ type: "string", enum: ["a", null] }, { preserveNullable: true }) as Schema & {
    nullable?: boolean;
  };
  assert.equal(out.nullable, undefined);
  assert.deepEqual(out.enum, ["a"]);
});

test("a response schema whose type array includes null stays nullable with a null enum member", () => {
  const out = clean(
    { type: ["string", "null"], enum: ["a", null] },
    { preserveNullable: true }
  ) as Schema & { nullable?: boolean };
  assert.equal(out.nullable, true);
  assert.deepEqual(out.enum, ["a"]);
});

test("guard: a tool parameter enum with null gains no nullable flag", () => {
  const out = clean({ type: "string", enum: ["a", null] }) as Schema & { nullable?: boolean };
  assert.equal(out.nullable, undefined);
  assert.deepEqual(out.enum, ["a"]);
});

test("guard: an array with neither items nor prefixItems still gets a string items schema", () => {
  const out = clean({ type: "array" }) as Schema;
  assert.equal(out.items.type, "string");
});

// A nullable enum must not offer the string "null" as a value, nor keep string values on a
// numeric type.
test("nullable integer enum drops null and the string values", () => {
  const out = clean({ type: ["integer", "null"], enum: [1, 2, null] }) as Schema;
  assert.equal(out.type, "integer");
  assert.equal(out.enum, undefined);
});

test("nullable string enum does not gain a literal 'null' value", () => {
  const out = clean({ type: ["string", "null"], enum: ["a", "b", null] }) as Schema;
  assert.equal(out.type, "string");
  assert.deepEqual(out.enum, ["a", "b"]);
});

// pickUnionType keeps the first non-null type, so the enum follows that same type.
test("a string-first type array keeps its string choices as strings", () => {
  const out = clean({ type: ["string", "integer"], enum: ["auto", 1, 2] }) as Schema & {
    minimum?: number;
    maximum?: number;
  };
  assert.equal(out.type, "string");
  assert.deepEqual(out.enum, ["auto", "1", "2"]);
  assert.equal(out.minimum, undefined);
  assert.equal(out.maximum, undefined);
});

test("a null-first integer type array still takes the numeric branch", () => {
  const out = clean({ type: ["null", "integer"], enum: [1, 2, null] }) as Schema & {
    minimum?: number;
    maximum?: number;
  };
  assert.equal(out.type, "integer");
  assert.equal(out.enum, undefined);
  assert.equal(out.minimum, 1);
  assert.equal(out.maximum, 2);
});

test("guard: a plain string enum is unchanged", () => {
  const out = clean({ type: "string", enum: ["a", "b"] }) as Schema;
  assert.deepEqual(out.enum, ["a", "b"]);
});
