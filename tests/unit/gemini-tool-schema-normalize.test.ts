/**
 * Gemini `parameters` is the OpenAPI-subset Schema (upper-case types, `nullable`,
 * `propertyOrdering`). OpenAI/Codex and Anthropic tool schemas reject those, so
 * every Gemini -> OpenAI translator must emit JSON Schema. `parametersJsonSchema`
 * is already JSON Schema and stays the same reference.
 */
import test from "node:test";
import assert from "node:assert/strict";

type Schema = Record<string, Record<string, unknown> & { [k: string]: unknown }>;

const { geminiFunctionParameters } =
  await import("../../open-sse/translator/helpers/geminiFunctionParameters.ts");
const { convertGeminiToInternal } =
  await import("../../src/app/api/v1beta/models/[...path]/convertGeminiToInternal.ts");

const { openaiToGeminiRequest } =
  await import("../../open-sse/translator/request/openai-to-gemini.ts");

const RICH_GEMINI_SCHEMA = {
  type: "OBJECT",
  propertyOrdering: ["PathName", "start_line"],
  properties: {
    PathName: { type: "STRING", nullable: true },
    start_line: { type: "INTEGER" },
    ratio: { type: "NUMBER" },
    enabled: { type: "BOOLEAN" },
    flags: { type: "ARRAY", items: { type: "STRING" } },
    tuple: { type: "ARRAY", prefixItems: [{ type: "STRING" }, { type: "INTEGER" }] },
    extra: { type: "OBJECT", additionalProperties: { type: "NUMBER" } },
    strict: { type: "OBJECT", additionalProperties: false },
    union: { anyOf: [{ type: "STRING" }, { type: "NULL" }] },
    choice: { oneOf: [{ type: ["STRING", "NULL"] }] },
    combined: { allOf: [{ type: "OBJECT", properties: { NestedKey: { type: "BOOLEAN" } } }] },
    negated: { not: { type: "NULL" } },
  },
  $defs: { MyDef: { type: "OBJECT", properties: { X: { type: "INTEGER" } } } },
  definitions: { LegacyDef: { type: "STRING", nullable: true } },
  required: ["PathName"],
};

test("parameters: upper-case types, nested sub-schemas, nullable and propertyOrdering", () => {
  const input = { parameters: structuredClone(RICH_GEMINI_SCHEMA) };
  const snapshot = JSON.stringify(input);
  const out = geminiFunctionParameters(input) as {
    type: unknown;
    properties: Schema;
    $defs: unknown;
    definitions: unknown;
    required: unknown;
  };

  assert.equal(JSON.stringify(input), snapshot, "input must not be mutated");
  assert.equal(out.type, "object");
  assert.equal("propertyOrdering" in out, false);
  const p = out.properties;
  assert.deepEqual(p.PathName, { type: ["string", "null"] });
  assert.deepEqual(p.start_line, { type: "integer" });
  assert.deepEqual(p.ratio, { type: "number" });
  assert.deepEqual(p.enabled, { type: "boolean" });
  assert.deepEqual(p.flags, { type: "array", items: { type: "string" } });
  assert.deepEqual(p.tuple, {
    type: "array",
    prefixItems: [{ type: "string" }, { type: "integer" }],
  });
  assert.deepEqual(p.extra, { type: "object", additionalProperties: { type: "number" } });
  assert.deepEqual(p.strict, { type: "object", additionalProperties: false });
  assert.deepEqual(p.union, { anyOf: [{ type: "string" }, { type: "null" }] });
  assert.deepEqual(p.choice, { oneOf: [{ type: ["string", "null"] }] });
  assert.deepEqual(p.combined, {
    allOf: [{ type: "object", properties: { NestedKey: { type: "boolean" } } }],
  });
  assert.deepEqual(p.negated, { not: { type: "null" } });
  assert.deepEqual(out.$defs, {
    MyDef: { type: "object", properties: { X: { type: "integer" } } },
  });
  assert.deepEqual(out.definitions, { LegacyDef: { type: ["string", "null"] } });
  assert.deepEqual(out.required, ["PathName"], "property names are kept as-is");
});

test("parameters: an empty or type-less root becomes a valid object schema", () => {
  assert.deepEqual(geminiFunctionParameters({ parameters: {} }), {
    type: "object",
    properties: {},
  });
  assert.deepEqual(geminiFunctionParameters({ parameters: { type: "OBJECT" } }), {
    type: "object",
    properties: {},
  });
  assert.deepEqual(
    geminiFunctionParameters({ parameters: { properties: { q: { type: "STRING" } } } }),
    {
      type: "object",
      properties: { q: { type: "string" } },
    }
  );
});

test("parametersJsonSchema is returned as the same reference, untouched", () => {
  const schema = { type: "object", properties: { q: { type: "string" } } };
  assert.equal(geminiFunctionParameters({ parametersJsonSchema: schema }), schema);
  assert.equal(geminiFunctionParameters({ name: "no_params" }), undefined);
  assert.equal(geminiFunctionParameters(null), undefined);
});

test("/v1beta route: an OpenAPI-subset tool schema reaches the internal body as JSON Schema", () => {
  const body = convertGeminiToInternal(
    {
      contents: [{ role: "user", parts: [{ text: "read it" }] }],
      tools: [
        {
          functionDeclarations: [
            { name: "read_file", parameters: structuredClone(RICH_GEMINI_SCHEMA) },
          ],
        },
      ],
    },
    "gemini-4-neon",
    false
  ) as { tools: Array<{ function: { parameters: { type: unknown; properties: Schema } } }> };
  const params = body.tools[0].function.parameters;
  assert.equal(params.type, "object");
  assert.deepEqual(params.properties.PathName, { type: ["string", "null"] });
  assert.equal(JSON.stringify(params).includes('"OBJECT"'), false);
  assert.equal(JSON.stringify(params).includes("propertyOrdering"), false);
});

function roundTripToGemini(parameters: unknown) {
  const internal = convertGeminiToInternal(
    {
      contents: [{ role: "user", parts: [{ text: "go" }] }],
      tools: [{ functionDeclarations: [{ name: "search", parameters }] }],
    },
    "gemini-2.5-flash",
    false
  );
  const gemini = openaiToGeminiRequest("gemini-2.5-flash", internal, false) as {
    tools?: Array<{ functionDeclarations?: Array<{ parameters?: { properties?: Schema } }> }>;
  };
  return gemini.tools?.[0]?.functionDeclarations?.[0]?.parameters;
}

test("/v1beta back to Gemini: a nullable argument is flattened like every other client's (#12308)", () => {
  // Tool parameters keep upstream's default flattening; only response schemas opt in
  // to nullability preservation. A /v1beta client gets the same schema as an OpenAI one.
  const params = roundTripToGemini({
    type: "OBJECT",
    properties: { q: { type: "STRING", nullable: true } },
    required: ["q"],
  });
  assert.deepEqual(params?.properties?.q, { type: "string" });
});

test("/v1beta back to Gemini: a bare property map keeps its arguments", () => {
  const params = roundTripToGemini({ action: { type: "STRING" }, count: { type: "INTEGER" } });
  assert.deepEqual(Object.keys(params?.properties ?? {}).sort(), ["action", "count"]);
});

test("a bare property map becomes an object schema for OpenAI-format targets too", () => {
  assert.deepEqual(geminiFunctionParameters({ parameters: { action: { type: "STRING" } } }), {
    type: "object",
    properties: { action: { type: "string" } },
  });
});
