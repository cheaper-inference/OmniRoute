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

type JsonObject = Record<string, unknown>;

function toolParameters(result: JsonObject, index = 0): JsonObject {
  const tools = result.tools as JsonObject[];
  const tool = tools[index];
  const fn = tool.function as JsonObject | undefined;
  return (fn?.parameters ?? tool.parameters) as JsonObject;
}

function schemaProperties(schema: JsonObject): JsonObject {
  return schema.properties as JsonObject;
}

function deepFreeze<T>(value: T): T {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  for (const child of Object.values(value as JsonObject)) deepFreeze(child);
  return Object.freeze(value);
}

test("normalizeToolSchemaTypes lowercases nested tool schema type values", () => {
  const body = deepFreeze({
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
  });

  const result = normalizeToolSchemaTypes(body);
  const params = toolParameters(result);
  const props = schemaProperties(params);

  assert.equal(params.type, "object");
  assert.equal((props.query as JsonObject).type, "string");
  assert.deepEqual((props.tags as JsonObject).type, ["string", "null"]);
  assert.equal((props.nested as JsonObject).type, "object");
  assert.equal(
    (((props.nested as JsonObject).properties as JsonObject).count as JsonObject).type,
    "integer"
  );
  assert.equal((params.additionalProperties as JsonObject).type, "number");
  assert.equal((params.items as JsonObject).type, "boolean");
  assert.equal(
    ((params as JsonObject).type as string) === "OBJECT",
    false,
    "input body must not be mutated"
  );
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

  const result = normalizeToolSchemaTypes(body);
  const props = schemaProperties(toolParameters(result));

  assert.equal((props.mode as JsonObject).type, "string");
  assert.deepEqual((props.mode as JsonObject).enum, ["UPPER", "lower"]);
  assert.equal((props.fallback as JsonObject).default, "UPPER");
  assert.deepEqual((props.fallback as JsonObject).examples, ["UPPER"]);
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

  const result = filterToOpenAIFormat(body) as JsonObject;
  const params = toolParameters(result);
  const props = schemaProperties(params);

  assert.equal(params.type, "object");
  assert.equal((props.query as JsonObject).type, "string");
});

test("translateRequest lowercases flat Responses tool schema types on the Responses target", () => {
  const body = deepFreeze({
    model: "gpt-5",
    input: [{ role: "user", content: "hi" }],
    tools: [
      {
        type: "function",
        name: "lookup",
        parameters: { type: "OBJECT", properties: { query: { type: "STRING" } } },
      },
    ],
  });

  const result = translateRequest(
    FORMATS.OPENAI_RESPONSES,
    FORMATS.OPENAI_RESPONSES,
    "gpt-5",
    body,
    false,
    {},
    {}
  ) as JsonObject;
  const params = toolParameters(result);
  const props = schemaProperties(params);

  assert.equal(params.type, "object");
  const queryType = (props.query as JsonObject).type;
  assert.ok(
    queryType === "string" || JSON.stringify(queryType) === JSON.stringify(["string", "null"])
  );
});

test("normalizeToolSchemaTypes lowercases propertyNames, additionalItems and contentSchema types", () => {
  const body = deepFreeze({
    tools: [
      {
        type: "function",
        function: {
          name: "lookup",
          parameters: {
            type: "OBJECT",
            propertyNames: { type: "STRING" },
            additionalItems: { type: "INTEGER" },
            contentSchema: {
              type: "OBJECT",
              properties: { count: { type: "NUMBER" } },
            },
          },
        },
      },
    ],
  });

  const params = toolParameters(normalizeToolSchemaTypes(body));

  assert.equal((params.propertyNames as JsonObject).type, "string");
  assert.equal((params.additionalItems as JsonObject).type, "integer");
  assert.equal((params.contentSchema as JsonObject).type, "object");
  assert.equal(
    (((params.contentSchema as JsonObject).properties as JsonObject).count as JsonObject).type,
    "number"
  );
});
