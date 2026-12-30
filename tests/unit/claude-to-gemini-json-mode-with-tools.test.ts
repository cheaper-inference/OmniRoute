import test from "node:test";
import assert from "node:assert/strict";

const { claudeToGeminiRequest } =
  await import("../../open-sse/translator/request/claude-to-gemini.ts");

type Rec = Record<string, unknown>;

const TOOLS = [
  {
    name: "lookup",
    description: "Look a value up",
    input_schema: { type: "object", properties: { key: { type: "string" } } },
  },
];
const SCHEMA = { type: "object", properties: { a: { type: "string" } } };
const OUTPUT_CONFIG = { format: { type: "json_schema", schema: SCHEMA } };

const build = (model: string, extra: Rec) =>
  claudeToGeminiRequest(
    model,
    { messages: [{ role: "user", content: "hi" }], max_tokens: 256, ...extra },
    false
  ) as unknown as { generationConfig: Rec; tools?: Array<Rec> };

test("a pre-Gemini-3 model drops the JSON response mime type and schema when function tools are sent", () => {
  for (const model of [
    "gemini-2.5-pro",
    "gemini-2.0-flash",
    "gemini-1.5-pro",
    "vertex/gemini-2.5-flash",
  ]) {
    const out = build(model, { tools: TOOLS, output_config: OUTPUT_CONFIG });
    assert.equal(out.generationConfig.responseMimeType, undefined, model);
    assert.equal(out.generationConfig.responseSchema, undefined, model);
    assert.ok(out.tools, `${model} keeps its tools`);
  }
});

test("the legacy output_format field follows the same gate", () => {
  const out = build("gemini-2.5-pro", {
    tools: TOOLS,
    output_format: { type: "json_schema", schema: SCHEMA },
  });
  assert.equal(out.generationConfig.responseMimeType, undefined);
  assert.equal(out.generationConfig.responseSchema, undefined);
});

test("Gemini 3 and later models keep JSON mode next to function tools", () => {
  for (const model of ["gemini-3-pro-preview", "gemini-3.8-flash", "gemini-4-argon"]) {
    const out = build(model, { tools: TOOLS, output_config: OUTPUT_CONFIG });
    assert.equal(out.generationConfig.responseMimeType, "application/json", model);
    assert.ok(out.generationConfig.responseSchema, `${model} keeps the schema`);
  }
});

test("a pre-Gemini-3 model keeps JSON mode when no tool is sent", () => {
  const out = build("gemini-2.5-pro", { output_config: OUTPUT_CONFIG });
  assert.equal(out.generationConfig.responseMimeType, "application/json");
  assert.ok(out.generationConfig.responseSchema);
});

test("a pre-Gemini-3 model keeps JSON mode next to the sole web search server tool (no function declarations)", () => {
  const out = build("gemini-2.5-pro", {
    tools: [{ type: "web_search_20250305", name: "web_search" }],
    output_config: OUTPUT_CONFIG,
  });
  assert.deepEqual(out.tools, [{ googleSearch: {} }]);
  assert.equal(out.generationConfig.responseMimeType, "application/json");
});

test("aliases and unknown ids keep JSON mode, only an explicit 1.x or 2.x id is gated", () => {
  for (const model of ["gemini-flash-latest", "my-gemini", "gemma-4-27b"]) {
    const out = build(model, { tools: TOOLS, output_config: OUTPUT_CONFIG });
    assert.equal(out.generationConfig.responseMimeType, "application/json", model);
  }
});

test("a request without an output format is unchanged on a pre-Gemini-3 model", () => {
  const out = build("gemini-2.5-pro", { tools: TOOLS });
  assert.equal(out.generationConfig.responseMimeType, undefined);
  assert.ok(out.tools);
});

test("call N and call N plus one turn send the same generationConfig", () => {
  const first = build("gemini-2.5-pro", { tools: TOOLS, output_config: OUTPUT_CONFIG });
  const second = claudeToGeminiRequest(
    "gemini-2.5-pro",
    {
      messages: [
        { role: "user", content: "hi" },
        { role: "assistant", content: "ok" },
        { role: "user", content: "and again" },
      ],
      max_tokens: 256,
      tools: TOOLS,
      output_config: OUTPUT_CONFIG,
    },
    false
  ) as unknown as { generationConfig: Rec };
  assert.equal(JSON.stringify(second.generationConfig), JSON.stringify(first.generationConfig));
});
