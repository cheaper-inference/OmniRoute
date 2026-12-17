import test from "node:test";
import assert from "node:assert/strict";

const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { flattenResponsesFunctionTools } =
  await import("../../open-sse/translator/helpers/responsesToolFlatten.ts");

test("Responses same-format lane flattens Chat-nested function tools", () => {
  const result = translateRequest(
    "openai-responses",
    "openai-responses",
    "gpt-5",
    {
      model: "gpt-5",
      input: "hi",
      tools: [
        {
          type: "function",
          function: {
            name: "skill_lookup",
            description: "Find a skill",
            parameters: { type: "object", properties: {} },
          },
        },
      ],
    },
    false,
    null,
    "openai",
    null
  ) as { tools?: Array<Record<string, unknown>> };

  assert.ok(Array.isArray(result.tools));
  assert.equal(result.tools![0].type, "function");
  assert.equal(result.tools![0].name, "skill_lookup");
  assert.equal("function" in result.tools![0], false);
});

function translateResponsesTools(tools: unknown[]) {
  return translateRequest(
    "openai-responses",
    "openai-responses",
    "gpt-5",
    { model: "gpt-5", input: "hi", tools },
    false,
    null,
    "openai",
    null
  ) as { tools?: unknown[] };
}

test("flattenResponsesFunctionTools keeps an already-flat function tool unchanged", () => {
  const flatTool = {
    type: "function",
    name: "skill_lookup",
    description: "Find a skill",
    parameters: { type: "object", properties: {} },
  };
  const result = flattenResponsesFunctionTools([flatTool]) as unknown[];
  assert.deepEqual(result, [flatTool]);
  assert.equal(result[0], flatTool, "an already-flat tool is passed through, not rebuilt");
});

test("Responses same-format lane passes a non-function tool through unchanged", () => {
  const webSearch = { type: "web_search_preview", search_context_size: "low" };
  const result = translateResponsesTools([webSearch]);
  assert.deepEqual(result.tools, [webSearch]);
});

test("Responses same-format lane keeps tools it cannot flatten instead of dropping them", () => {
  const unnamed = { type: "function", function: { description: "no name anywhere" } };
  const result = translateResponsesTools(["not-a-tool", null, unnamed]);
  assert.deepEqual(result.tools, ["not-a-tool", null, unnamed]);
});

test("Responses same-format lane leaves a request without tools without a tools key", () => {
  const result = translateRequest(
    "openai-responses",
    "openai-responses",
    "gpt-5",
    { model: "gpt-5", input: "hi" },
    false,
    null,
    "openai",
    null
  ) as Record<string, unknown>;
  assert.equal(Object.hasOwn(result, "tools"), false);
});
