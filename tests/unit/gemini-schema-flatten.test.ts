// Gemini request-translation fixes: a forced tool_choice must name the tool as
// declared (sanitized / namespace-stripped); anyOf/oneOf flattening must merge the
// parent's `properties`/`required` instead of overwriting them; and protobuf field
// predicates (`items` on non-array, `properties`/`required` on non-object nodes) are
// dropped. The Antigravity `reason` placeholder is upstream behaviour and stays as is.
import test from "node:test";
import assert from "node:assert/strict";

const g = await import("../../open-sse/translator/request/openai-to-gemini.ts");
const { cleanJSONSchemaForAntigravity } =
  await import("../../open-sse/translator/helpers/geminiHelper.ts");

type Schema = {
  type?: string;
  properties?: Record<string, Schema>;
  required?: string[];
  items?: Schema;
  enum?: unknown[];
};
type GeminiOut = {
  tools?: Array<{ functionDeclarations?: Array<{ name: string; parameters?: Schema }> }>;
  toolConfig?: { functionCallingConfig: { allowedFunctionNames?: string[] } };
  generationConfig: { responseSchema?: Schema };
};
type EnvelopeOut = { request: GeminiOut };

function tool(name: string, parameters?: Record<string, unknown>) {
  return {
    type: "function",
    function: { name, parameters: parameters ?? { type: "object", properties: {} } },
  };
}

function toGemini(body: Record<string, unknown>): GeminiOut {
  return g.openaiToGeminiRequest(
    "gemini-2.5-pro",
    { messages: [{ role: "user", content: "hi" }], ...body },
    false
  ) as unknown as GeminiOut;
}

function toEnvelope(body: Record<string, unknown>): EnvelopeOut {
  return g.openaiToAntigravityRequest(
    "gemini-3-pro",
    { messages: [{ role: "user", content: "hi" }], ...body },
    false,
    { projectId: "p" }
  ) as unknown as EnvelopeOut;
}

function cleanSchema(schema: unknown): Schema {
  return cleanJSONSchemaForAntigravity(schema) as unknown as Schema;
}

test("forced tool_choice name must match the sanitized declaration name", () => {
  const out = toGemini({
    tools: [tool("get-weather", { type: "object", properties: { a: { type: "string" } } })],
    tool_choice: { type: "function", function: { name: "get-weather" } },
  });
  const decl = out.tools![0].functionDeclarations![0].name;
  const allowed = out.toolConfig!.functionCallingConfig.allowedFunctionNames![0];
  assert.equal(allowed, decl, `allowed=${allowed} decl=${decl}`);
});

test("forced tool_choice name must match the namespace-stripped declaration (Cloud Code)", () => {
  const env = toEnvelope({
    tools: [tool("mcp:search", { type: "object", properties: { q: { type: "string" } } })],
    tool_choice: { type: "function", function: { name: "mcp:search" } },
  });
  const decl = env.request.tools![0].functionDeclarations![0].name;
  const allowed = env.request.toolConfig!.functionCallingConfig.allowedFunctionNames![0];
  assert.equal(allowed, decl, `allowed=${allowed} decl=${decl}`);
});

test("anyOf branch required must not clobber the parent's required", () => {
  const out = cleanSchema({
    type: "object",
    properties: {
      name: { type: "string" },
      mode: { type: "string" },
      extra: { type: "string" },
    },
    required: ["name", "extra"],
    anyOf: [{ required: ["mode"] }, { required: ["name"] }],
  });
  for (const field of ["name", "extra", "mode"]) {
    assert.ok(out.required?.includes(field), `required=${JSON.stringify(out.required)}`);
  }
});

test("oneOf branch properties must not replace the parent's properties", () => {
  const out = cleanSchema({
    type: "object",
    properties: { kind: { type: "string" }, a: { type: "string" } },
    oneOf: [{ properties: { b: { type: "string" } } }, { properties: { c: { type: "string" } } }],
  });
  for (const field of ["kind", "a", "b"]) {
    assert.ok(out.properties?.[field], JSON.stringify(out.properties));
  }
});

test("items only on array nodes; properties/required only on object nodes", () => {
  const out = cleanSchema({
    type: "object",
    properties: {
      a: { type: "string", items: { type: "string" } },
      b: { type: "string", properties: { x: { type: "string" } }, required: ["x"] },
      c: { type: ["string", "null"], items: { type: "string" } },
    },
  });
  const p = out.properties!;
  assert.equal(p.a.items, undefined, "a " + JSON.stringify(p.a));
  assert.equal(p.b.properties, undefined, "b " + JSON.stringify(p.b));
  assert.equal(p.b.required, undefined, "b " + JSON.stringify(p.b));
  assert.equal(p.c.items, undefined, "c " + JSON.stringify(p.c));
});

test("root tool parameters keep the Antigravity `reason` placeholder (guard)", () => {
  const out = toGemini({ tools: [tool("t")] });
  const params = out.tools![0].functionDeclarations![0].parameters!;
  assert.equal(params.properties?.reason?.type, "string", JSON.stringify(params));
});

test("nested anyOf/oneOf unions flatten recursively instead of being erased to {}", () => {
  const nestedAnyOf = cleanSchema({
    anyOf: [
      { anyOf: [{ type: "object", properties: { a: { type: "string" } } }, { type: "null" }] },
      { type: "null" },
    ],
  });
  assert.equal(nestedAnyOf.type, "object", JSON.stringify(nestedAnyOf));
  assert.equal(nestedAnyOf.properties?.a?.type, "string", JSON.stringify(nestedAnyOf));

  const mixedNested = cleanSchema({
    oneOf: [
      { type: "string" },
      { anyOf: [{ type: "object", properties: { id: { type: "integer" } } }, { type: "null" }] },
    ],
  });
  assert.equal(mixedNested.type, "object", JSON.stringify(mixedNested));
  assert.equal(mixedNested.properties?.id?.type, "integer", JSON.stringify(mixedNested));
});

test("untyped empty properties schema receives both type:object and placeholder property", () => {
  const out = cleanSchema({ properties: {} });
  assert.equal(out.type, "object", JSON.stringify(out));
  assert.equal(out.properties?.reason?.type, "string", JSON.stringify(out));
  assert.deepEqual(out.required, ["reason"]);
});

test("deeply nested all-null unions are visited once in linear time", () => {
  let node: Record<string, unknown> = { type: "null" };
  for (let i = 0; i < 30; i++) {
    node = { type: "null", anyOf: [node] };
  }
  const start = performance.now();
  const out = cleanSchema(node);
  const elapsedMs = performance.now() - start;
  assert.ok(elapsedMs < 500, `expected linear-time cleaning, took ${elapsedMs}ms`);
  assert.equal(out.type, "string", JSON.stringify(out));
});

test("flattening nested unions preserves existing parent description", () => {
  const withParentDesc = cleanSchema({
    description: "Parent description",
    anyOf: [
      { anyOf: [{ type: "string", description: "Inner branch description" }, { type: "null" }] },
      { type: "null" },
    ],
  }) as Schema & { description?: string };
  assert.equal(withParentDesc.type, "string");
  assert.equal(withParentDesc.description, "Parent description");

  const withoutParentDesc = cleanSchema({
    anyOf: [
      { anyOf: [{ type: "string", description: "Inner branch description" }, { type: "null" }] },
      { type: "null" },
    ],
  }) as Schema & { description?: string };
  assert.equal(withoutParentDesc.type, "string");
  assert.equal(withoutParentDesc.description, "Inner branch description");
});
