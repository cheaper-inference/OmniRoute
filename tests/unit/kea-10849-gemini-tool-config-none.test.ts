import test from "node:test";
import assert from "node:assert/strict";

// KEA-10849: /v1beta generateContent ignored toolConfig.functionCallingConfig.mode.
const { convertGeminiToInternal } =
  await import("../../src/app/api/v1beta/models/[...path]/convertGeminiToInternal.ts");

const base = {
  contents: [{ role: "user", parts: [{ text: "Call get_weather for Paris now." }] }],
  tools: [
    {
      functionDeclarations: [
        {
          name: "get_weather",
          parameters: { type: "OBJECT", properties: { city: { type: "STRING" } } },
        },
      ],
    },
  ],
};

test("KEA-10849: functionCallingConfig.mode NONE becomes tool_choice none", () => {
  const out = convertGeminiToInternal(
    { ...base, toolConfig: { functionCallingConfig: { mode: "NONE" } } },
    "cheaperinference/gemini-3.1-flash-lite",
    false
  ) as { tool_choice?: unknown };
  assert.equal(out.tool_choice, "none");
});

test("KEA-10849: mode ANY with one allowed function forces that function", () => {
  const out = convertGeminiToInternal(
    {
      ...base,
      toolConfig: { functionCallingConfig: { mode: "ANY", allowedFunctionNames: ["get_weather"] } },
    },
    "cheaperinference/gemini-3.1-flash-lite",
    false
  ) as { tool_choice?: unknown };
  assert.deepEqual(out.tool_choice, { type: "function", function: { name: "get_weather" } });
});

test("KEA-10849: AUTO and unrestricted ANY set the corresponding tool choice", () => {
  for (const [mode, expected] of [
    ["AUTO", "auto"],
    ["ANY", "required"],
  ]) {
    const out = convertGeminiToInternal(
      { ...base, toolConfig: { functionCallingConfig: { mode } } },
      "cheaperinference/gemini-3.1-flash-lite",
      false
    );
    assert.equal(out.tool_choice, expected);
    assert.equal(out.tools?.length, 1);
  }
});

test("KEA-10849: mode ANY with multiple allowed functions filters the tool list", () => {
  const out = convertGeminiToInternal(
    {
      ...base,
      tools: [...base.tools, { functionDeclarations: [{ name: "lookup" }, { name: "search" }] }],
      toolConfig: {
        functionCallingConfig: { mode: "ANY", allowedFunctionNames: ["get_weather", "search"] },
      },
    },
    "cheaperinference/gemini-3.1-flash-lite",
    false
  );

  assert.equal(out.tool_choice, "required");
  assert.deepEqual(
    out.tools?.map((tool) => tool.function.name),
    ["get_weather", "search"]
  );
});
