import test from "node:test";
import assert from "node:assert/strict";

const { openaiToGeminiRequest, openaiToAntigravityRequest } =
  await import("../../open-sse/translator/request/openai-to-gemini.ts");

type Rec = Record<string, unknown>;

const TOOLS = [
  {
    type: "function",
    function: {
      name: "lookup",
      description: "Look a value up",
      parameters: { type: "object", properties: { key: { type: "string" } } },
    },
  },
];
const JSON_OBJECT = { type: "json_object" };
const JSON_SCHEMA = {
  type: "json_schema",
  json_schema: { name: "out", schema: { type: "object", properties: { a: { type: "string" } } } },
};

const build = (model: string, extra: Rec) =>
  openaiToGeminiRequest(
    model,
    { messages: [{ role: "user", content: "hi" }], ...extra },
    false
  ) as unknown as { generationConfig: Rec; tools?: unknown[] };

test("a pre-Gemini-3 model drops the JSON response mime type when function tools are sent", () => {
  for (const model of [
    "gemini-2.5-pro",
    "gemini-2.0-flash",
    "gemini-1.5-pro",
    "vertex/gemini-2.5-flash",
  ]) {
    const out = build(model, { tools: TOOLS, response_format: JSON_OBJECT });
    assert.equal(out.generationConfig.responseMimeType, undefined, model);
    assert.ok(out.tools, `${model} keeps its tools`);
  }
});

test("a pre-Gemini-3 model drops the response schema together with the mime type", () => {
  const out = build("gemini-2.5-flash", { tools: TOOLS, response_format: JSON_SCHEMA });
  assert.equal(out.generationConfig.responseMimeType, undefined);
  assert.equal(out.generationConfig.responseSchema, undefined);
});

test("Gemini 3 and later models keep JSON mode next to function tools", () => {
  for (const model of ["gemini-3-pro-preview", "gemini-3.8-flash", "gemini-4-argon"]) {
    const out = build(model, { tools: TOOLS, response_format: JSON_SCHEMA });
    assert.equal(out.generationConfig.responseMimeType, "application/json", model);
    assert.ok(out.generationConfig.responseSchema, `${model} keeps the schema`);
  }
});

test("a pre-Gemini-3 model keeps JSON mode when no tool is sent", () => {
  const out = build("gemini-2.5-pro", { response_format: JSON_SCHEMA });
  assert.equal(out.generationConfig.responseMimeType, "application/json");
  assert.ok(out.generationConfig.responseSchema);
});

test("a pre-Gemini-3 model keeps a text mime type next to tools", () => {
  const out = build("gemini-2.5-pro", { tools: TOOLS, response_format: { type: "text" } });
  assert.equal(out.generationConfig.responseMimeType, "text/plain");
});

test("call N and call N plus one turn send the same generationConfig", () => {
  const first = build("gemini-2.5-pro", { tools: TOOLS, response_format: JSON_OBJECT });
  const second = openaiToGeminiRequest(
    "gemini-2.5-pro",
    {
      messages: [
        { role: "user", content: "hi" },
        { role: "assistant", content: "ok" },
        { role: "user", content: "and again" },
      ],
      tools: TOOLS,
      response_format: JSON_OBJECT,
    },
    false
  ) as unknown as { generationConfig: Rec };
  assert.equal(JSON.stringify(second.generationConfig), JSON.stringify(first.generationConfig));
});

// Pins, not part of the fix: Gemini wants string enum values and the tool path already sends them.
test("tool schema enum values reach Gemini as strings, also next to a mixed-type enum or a const", () => {
  const out = build("gemini-2.5-pro", {
    tools: [
      {
        type: "function",
        function: {
          name: "pick",
          description: "",
          parameters: {
            type: "object",
            properties: {
              mixed: { type: "string", enum: [1, "a", true] },
              fixed: { const: 5 },
              nested: { type: "array", items: { enum: [7, 8] } },
            },
          },
        },
      },
    ],
  }) as unknown as {
    tools: Array<{ functionDeclarations: Array<{ parameters: { properties: Rec } }> }>;
  };
  const props = out.tools[0].functionDeclarations[0].parameters.properties as Record<string, Rec>;
  assert.deepEqual(props.mixed.enum, ["1", "a", "true"]);
  assert.deepEqual(props.fixed.enum, ["5"]);
  assert.deepEqual((props.nested.items as Rec).enum, ["7", "8"]);
});

// Antigravity turns a lone function-declared google_search into native grounding and strips the
// builtin-named declaration, so no function declaration is sent: JSON mode is decided after that.
const SEARCH_TOOL = {
  type: "function",
  function: { name: "google_search", description: "Search", parameters: { type: "object" } },
};
const buildAntigravity = (model: string, tools: unknown[], extra: Rec = {}) =>
  (
    openaiToAntigravityRequest(
      model,
      { messages: [{ role: "user", content: "hi" }], tools, ...extra },
      false,
      { projectId: "p" }
    ) as unknown as { request: { generationConfig: Rec; tools?: Rec[] } }
  ).request;

test("Antigravity keeps JSON mode on a pre-Gemini-3 model when google_search is the only tool", () => {
  for (const response_format of [JSON_OBJECT, JSON_SCHEMA]) {
    const out = buildAntigravity("gemini-2.0-flash", [SEARCH_TOOL], { response_format });
    assert.deepEqual(out.tools, [{ googleSearch: {} }], "no function declaration is sent");
    assert.equal(out.generationConfig.responseMimeType, "application/json");
    if (response_format.type === "json_schema") assert.ok(out.generationConfig.responseSchema);
  }
});

test("Antigravity still drops JSON mode on a pre-Gemini-3 model when a function declaration is sent", () => {
  const out = buildAntigravity("gemini-2.0-flash", [SEARCH_TOOL, ...TOOLS], {
    response_format: JSON_OBJECT,
  });
  assert.ok(out.tools?.some((tool) => Array.isArray(tool.functionDeclarations)));
  assert.equal(out.generationConfig.responseMimeType, undefined);
});

test("the standard Gemini path still drops JSON mode next to a function-declared google_search", () => {
  const out = build("gemini-2.0-flash", { tools: [SEARCH_TOOL], response_format: JSON_OBJECT });
  assert.equal(out.generationConfig.responseMimeType, undefined);
});
