// Regression for #23896: Cloud Code answers 400 (`tool_choice: type "tool" and "any" are
// not supported`) to a Claude 5.5 request with tools and a strict JSON-schema
// `response_format`. For that family the gateway adds no VALIDATED toolConfig, the
// declared tools and an explicit NONE tool choice stay intact, and the schema goes in the
// prompt (see antigravity-claude-json-schema-instruction.test.ts).
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ag-23896-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { AntigravityExecutor } = await import("../../open-sse/executors/antigravity.ts");
const { openaiToAntigravityRequest, openaiToCloudCodeGeminiRequest } =
  await import("../../open-sse/translator/request/openai-to-gemini.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { prepareUpstreamBody } = await import("../../open-sse/handlers/chatCore/upstreamBody.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => {
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const TOOLS = [
  {
    type: "function",
    function: {
      name: "memory_save",
      description: "Save a memory entry",
      parameters: {
        type: "object",
        properties: { key: { type: "string" }, content: { type: "string" } },
        required: ["key", "content"],
      },
    },
  },
];

const RESPONSE_FORMAT = {
  type: "json_schema",
  json_schema: {
    name: "session_title",
    strict: true,
    schema: {
      type: "object",
      properties: { title: { type: "string" } },
      required: ["title"],
      additionalProperties: false,
    },
  },
};

const BODY = {
  messages: [{ role: "user", content: "Name this chat in 3-7 words." }],
  tools: TOOLS,
  response_format: RESPONSE_FORMAT,
};

const REJECTING_MODELS = [
  "claude-opus-5-5-high",
  "claude-sonnet-5-5-low",
  "claude-opus-5-6-high",
  "claude-sonnet-5-6-medium",
  "claude-fable-5-1",
  "claude-fable-5-2",
  "claude-mythos-5-1",
];

const ACCEPTING_MODELS = ["gemini-3.1-pro", "claude-sonnet-4-6", "claude-haiku-5-5"];

type ToolConfig = { functionCallingConfig?: { mode?: string } };
type Content = { parts: Array<{ text?: string }> };
type Translated = {
  toolConfig?: ToolConfig;
  request: {
    contents?: Content[];
    systemInstruction?: Content;
    tools?: Array<{ functionDeclarations?: Array<{ name: string }> }>;
    toolConfig?: ToolConfig;
    generationConfig?: { responseMimeType?: string; responseSchema?: unknown };
  };
};

for (const model of REJECTING_MODELS) {
  test(`${model}: tools + strict JSON schema + no tool_choice omits VALIDATED toolConfig`, () => {
    const translated = openaiToAntigravityRequest(model, structuredClone(BODY), false, {
      projectId: "project-1",
    }) as unknown as Translated;

    assert.equal(translated.request.toolConfig, undefined);
    assert.deepEqual(
      translated.request.tools?.flatMap((tool) => tool.functionDeclarations?.map((fn) => fn.name)),
      ["memory_save"]
    );
    assert.equal(translated.request.generationConfig?.responseMimeType, undefined);
    assert.equal(
      translated.request.generationConfig?.responseSchema,
      undefined,
      "responseSchema must stay out of generationConfig"
    );
    assert.match(
      translated.request.contents?.[0].parts[0].text ?? "",
      /strictly follows this JSON schema/
    );
  });
}

for (const model of ACCEPTING_MODELS) {
  test(`${model}: tools + JSON schema without tool_choice keeps VALIDATED`, () => {
    const translated = openaiToAntigravityRequest(model, structuredClone(BODY), false, {
      projectId: "project-1",
    }) as unknown as Translated;
    assert.deepEqual(translated.request.toolConfig, {
      functionCallingConfig: { mode: "VALIDATED" },
    });
  });
}

test("Cloud Code inner request omits VALIDATED for a rejecting model", () => {
  const inner = openaiToCloudCodeGeminiRequest(
    "claude-opus-5-5-high",
    structuredClone(BODY),
    false
  ) as unknown as Translated["request"];
  assert.equal(inner.toolConfig, undefined);
  assert.equal(inner.generationConfig?.responseSchema, undefined);
  assert.match(inner.systemInstruction?.parts[0].text ?? "", /strictly follows this JSON schema/);
});

test("rejecting model keeps an explicit NONE tool_choice and drops forced ANY", () => {
  const none = openaiToAntigravityRequest(
    "claude-opus-5-5-high",
    { ...structuredClone(BODY), tool_choice: "none" },
    false,
    { projectId: "project-1" }
  ) as unknown as Translated;
  assert.deepEqual(none.request.toolConfig, { functionCallingConfig: { mode: "NONE" } });

  for (const toolChoice of [
    "required",
    "any",
    { type: "function", function: { name: "memory_save" } },
  ]) {
    const forced = openaiToAntigravityRequest(
      "claude-opus-5-5-high",
      { ...structuredClone(BODY), tool_choice: toolChoice },
      false,
      { projectId: "project-1" }
    ) as unknown as Translated;
    assert.equal(forced.request.toolConfig, undefined, JSON.stringify(toolChoice));
  }
});

test("accepting model keeps forced ANY tool_choice", () => {
  const forced = openaiToAntigravityRequest(
    "gemini-3.1-pro",
    { ...structuredClone(BODY), tool_choice: "required" },
    false,
    { projectId: "project-1" }
  ) as unknown as Translated;
  assert.deepEqual(forced.request.toolConfig, { functionCallingConfig: { mode: "ANY" } });
});

async function transform(model: string, innerRequest: Record<string, unknown>) {
  const executor = new AntigravityExecutor();
  const result = await executor.transformRequest(
    `antigravity/${model}`,
    { request: innerRequest },
    false,
    { projectId: "project-1" }
  );
  if (result instanceof Response) throw new Error("Unexpected Response from transformRequest");
  return (result as Record<string, unknown>).request as Record<string, unknown>;
}

test("executor transformRequest omits VALIDATED for a rejecting model with tools and schema", async () => {
  // A /v1/antigravity request skips the translator, so its own responseSchema goes through.
  for (const model of REJECTING_MODELS) {
    const request = await transform(model, {
      contents: [{ role: "user", parts: [{ text: "Name this chat" }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: { type: "object", properties: { title: { type: "string" } } },
      },
      tools: [{ functionDeclarations: [{ name: "memory_save" }] }],
    });
    assert.equal(request.toolConfig, undefined, model);
    assert.ok(Array.isArray(request.tools) && request.tools.length > 0, `${model} keeps tools`);
    assert.ok(
      (request.generationConfig as Record<string, unknown>)?.responseSchema,
      `${model} keeps the response schema`
    );
  }
});

test("executor transformRequest preserves NONE and omits ANY/VALIDATED on a rejecting model", async () => {
  const base = {
    contents: [{ role: "user", parts: [{ text: "hi" }] }],
    tools: [{ functionDeclarations: [{ name: "memory_save" }] }],
  };
  const none = await transform("claude-opus-5-5-high", {
    ...base,
    toolConfig: { functionCallingConfig: { mode: "NONE" } },
  });
  assert.deepEqual(none.toolConfig, { functionCallingConfig: { mode: "NONE" } });

  for (const mode of ["VALIDATED", "ANY"]) {
    const request = await transform("claude-opus-5-5-high", {
      ...base,
      toolConfig: { functionCallingConfig: { mode } },
    });
    assert.equal(request.toolConfig, undefined, mode);
  }
});

test("executor transformRequest keeps VALIDATED for an accepting model", async () => {
  const request = await transform("gemini-3.1-pro", {
    contents: [{ role: "user", parts: [{ text: "hi" }] }],
    tools: [{ functionDeclarations: [{ name: "memory_save" }] }],
  });
  assert.deepEqual(request.toolConfig, { functionCallingConfig: { mode: "VALIDATED" } });
});

const NAMED_TOOL = { type: "function", function: { name: "memory_save" } };
const ANY = { mode: "ANY" };
const ANY_NAMED = { mode: "ANY", allowedFunctionNames: ["memory_save"] };
const NONE = { mode: "NONE" };
const VALIDATED = { mode: "VALIDATED" };

for (const [model, toolChoice, expected] of [
  ["gemini-3.1-pro", "required", ANY],
  ["gemini-3.1-pro", NAMED_TOOL, ANY_NAMED],
  ["gemini-3.1-pro", "none", NONE],
  // Antigravity lists these as thinking models, and Anthropic refuses a forced tool with thinking on.
  ["claude-sonnet-4-6", "required", VALIDATED],
  ["claude-sonnet-4-6", NAMED_TOOL, VALIDATED],
  ["claude-sonnet-4-6", "none", NONE],
  ["claude-opus-4-6-thinking", "required", VALIDATED],
  ["claude-opus-4-6-thinking", NAMED_TOOL, VALIDATED],
  ["claude-opus-4-6-thinking", "none", NONE],
] as const) {
  const choice = typeof toolChoice === "string" ? toolChoice : "a named function";
  test(`${model}: tool_choice ${choice} leaves the executor as ${expected.mode}`, async () => {
    const translated = openaiToAntigravityRequest(
      model,
      { messages: BODY.messages, tools: TOOLS, tool_choice: toolChoice },
      false,
      { projectId: "project-1" }
    ) as unknown as { request: Record<string, unknown> };
    const request = await transform(model, translated.request);
    assert.deepEqual(request.toolConfig, { functionCallingConfig: expected });
  });
}

for (const mode of ["ANY", "VALIDATED", "AUTO"]) {
  test(`claude-sonnet-4-6: ${mode} from a /v1/antigravity client leaves as plain VALIDATED`, async () => {
    const request = await transform("claude-sonnet-4-6", {
      contents: [{ role: "user", parts: [{ text: "hi" }] }],
      tools: [{ functionDeclarations: [{ name: "get-weather" }] }],
      toolConfig: { functionCallingConfig: { mode, allowedFunctionNames: ["get-weather"] } },
    });
    // The executor cleans the declared name, so the client's own name would match no tool.
    const [{ functionDeclarations }] = request.tools as Array<{
      functionDeclarations: Array<{ name: string }>;
    }>;
    assert.equal(functionDeclarations[0].name, "get_weather");
    assert.deepEqual(request.toolConfig, { functionCallingConfig: VALIDATED });
  });
}

test("OpenAI chat request through translateRequest, upstream prep and executor carries no VALIDATED toolConfig", async () => {
  const model = "claude-opus-5-5-high";
  const rawBody = { model, ...structuredClone(BODY) };
  const translated = translateRequest(
    FORMATS.OPENAI,
    FORMATS.ANTIGRAVITY,
    model,
    structuredClone(rawBody),
    false,
    { projectId: "project-1" },
    "antigravity"
  );
  const prepared = await prepareUpstreamBody({
    translatedBody: translated,
    modelToCall: model,
    provider: "antigravity",
    targetFormat: FORMATS.ANTIGRAVITY,
    rawBody,
    credentials: null,
  });
  const preparedRequest = (prepared as unknown as { request: Record<string, unknown> }).request;
  assert.equal(preparedRequest.toolConfig, undefined);

  const executor = new AntigravityExecutor();
  const result = await executor.transformRequest(
    `antigravity/${model}`,
    prepared as unknown as Record<string, unknown>,
    false,
    { projectId: "project-1" }
  );
  if (result instanceof Response) throw new Error("Unexpected Response from transformRequest");
  const finalRequest = (result as Record<string, unknown>).request as Record<string, unknown>;
  assert.equal(finalRequest.toolConfig, undefined);
  assert.equal(
    (finalRequest.generationConfig as Record<string, unknown> | undefined)?.responseSchema,
    undefined
  );
  assert.match(
    (finalRequest.contents as Content[])[0].parts[0].text ?? "",
    /strictly follows this JSON schema/,
    "the schema must reach the executor output as an instruction"
  );
  assert.ok(Array.isArray(finalRequest.tools) && finalRequest.tools.length > 0);
});
