import test from "node:test";
import assert from "node:assert/strict";

const { translateRequest } = await import("../../open-sse/translator/index.ts");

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
