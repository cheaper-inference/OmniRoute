import test from "node:test";
import assert from "node:assert/strict";

const { filterToOpenAIFormat } = await import(
  "../../open-sse/translator/helpers/openaiHelper.ts"
);
const { normalizeToolSchemaTypes } = await import(
  "../../open-sse/translator/helpers/toolSchemaTypeNormalizer.ts"
);
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

test("normalizeToolSchemaTypes lowercases nested tool schema type values", () => {
  const body = {
    tools: [
      {
        type: "function",
        function: {
          name: "lookup",
          parameters: {
            type: "OBJECT",
            properties: {
              query: { type: "STRING" },
              tags: { type: ["STRING", "NULL"] },
              nested: { type: "OBJECT", properties: { count: { type: "INTEGER" } } },
            },
            additionalProperties: { type: "NUMBER" },
            items: { type: "BOOLEAN" },
          },
        },
      },
    ],
  };

  normalizeToolSchemaTypes(body);

  const params = body.tools[0].function.parameters;
  assert.equal(params.type, "object");
  assert.equal(params.properties.query.type, "string");
  assert.deepEqual(params.properties.tags.type, ["string", "null"]);
  assert.equal(params.properties.nested.type, "object");
  assert.equal(params.properties.nested.properties.count.type, "integer");
  assert.equal(params.additionalProperties.type, "number");
  assert.equal(params.items.type, "boolean");
});

test("normalizeToolSchemaTypes preserves enum/const/default examples", () => {
  const body = {
    tools: [
      {
        type: "function",
        function: {
          name: "lookup",
          parameters: {
            type: "OBJECT",
            properties: {
              mode: { type: "STRING", enum: ["UPPER", "lower"] },
              fallback: { type: "STRING", default: "UPPER", examples: ["UPPER"] },
            },
          },
        },
      },
    ],
  };

  normalizeToolSchemaTypes(body);

  const props = body.tools[0].function.parameters.properties;
  assert.equal(props.mode.type, "string");
  assert.deepEqual(props.mode.enum, ["UPPER", "lower"]);
  assert.equal(props.fallback.default, "UPPER");
  assert.deepEqual(props.fallback.examples, ["UPPER"]);
});

test("filterToOpenAIFormat lowercases tool schema types on the OpenAI target", () => {
  const body = {
    messages: [{ role: "user", content: "hi" }],
    tools: [
      {
        type: "function",
        function: {
          name: "lookup",
          parameters: { type: "OBJECT", properties: { query: { type: "STRING", nullable: false } } },
        },
      },
    ],
  };

  filterToOpenAIFormat(body);

  assert.equal(body.tools[0].function.parameters.type, "object");
  assert.equal(body.tools[0].function.parameters.properties.query.type, "string");
});

test("translateRequest lowercases flat Responses tool schema types on the Responses target", () => {
  const body = {
    model: "gpt-5",
    input: [{ role: "user", content: "hi" }],
    tools: [
      {
        type: "function",
        name: "lookup",
        parameters: { type: "OBJECT", properties: { query: { type: "STRING", nullable: false } } },
      },
    ],
  };

  const result = translateRequest(
    FORMATS.OPENAI_RESPONSES,
    FORMATS.OPENAI_RESPONSES,
    "gpt-5",
    body,
    false,
    {},
    {}
  );

  assert.equal(result.tools[0].parameters.type, "object");
  assert.ok(
    result.tools[0].parameters.properties.query.type === "string" ||
      JSON.stringify(result.tools[0].parameters.properties.query.type) ===
        JSON.stringify(["string", "null"])
  );
});
