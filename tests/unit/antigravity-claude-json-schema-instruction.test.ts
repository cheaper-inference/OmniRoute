// Refs #23896: Cloud Code runs `generationConfig.responseSchema` on a Claude model as a forced tool
// call, with or without declared tools. Claude Opus/Sonnet 5.5 and the newer families answer 400 to a
// forced tool, so for them the JSON format has to travel as an instruction in the prompt.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ag-json-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { AntigravityExecutor } = await import("../../open-sse/executors/antigravity.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { SchemaPreparationError } = await import("../../open-sse/utils/schemaErrors.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => {
  resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const PROMPT = "Name this chat in 3-7 words.";
const MESSAGES = [{ role: "user", content: PROMPT }];
const TOOLS = [
  {
    type: "function",
    function: {
      name: "memory_save",
      description: "Save a memory entry",
      parameters: { type: "object", properties: { key: { type: "string" } }, required: ["key"] },
    },
  },
];
const SCHEMA = {
  type: "object",
  properties: { title: { type: "string" } },
  required: ["title"],
  additionalProperties: false,
};
const JSON_SCHEMA = { type: "json_schema", json_schema: { name: "session_title", schema: SCHEMA } };

type UpstreamRequest = {
  contents: Array<{ role: string; parts: Array<{ text?: string }> }>;
  tools?: Array<{ functionDeclarations?: Array<{ name: string }> }>;
  generationConfig?: {
    responseMimeType?: string;
    responseSchema?: { properties?: Record<string, unknown> };
  };
};

/** The `request` Antigravity would receive, after the translator and the executor. */
async function upstreamRequest(
  model: string,
  body: Record<string, unknown>,
  clientFormat: string = FORMATS.OPENAI
): Promise<UpstreamRequest> {
  const credentials = { projectId: "project-1" };
  const translated = translateRequest(
    clientFormat,
    FORMATS.ANTIGRAVITY,
    model,
    structuredClone(body),
    false,
    credentials,
    "antigravity"
  );
  const result = await new AntigravityExecutor().transformRequest(
    `antigravity/${model}`,
    translated,
    false,
    credentials
  );
  if (result instanceof Response) throw new Error(`Unexpected ${result.status} response`);
  return (result as { request: UpstreamRequest }).request;
}

function firstTurnTexts(request: UpstreamRequest): Array<string | undefined> {
  assert.equal(request.contents[0].role, "user");
  return request.contents[0].parts.map((part) => part.text);
}

function assertSchemaInstruction(request: UpstreamRequest) {
  assert.equal(request.generationConfig?.responseSchema, undefined);
  assert.equal(request.generationConfig?.responseMimeType, undefined);
  const [instruction, prompt] = firstTurnTexts(request);
  assert.match(instruction ?? "", /strictly follows this JSON schema/);
  assert.match(instruction ?? "", /"title"/);
  assert.match(instruction ?? "", /"additionalProperties": false/);
  assert.equal(prompt, PROMPT);
}

for (const model of ["claude-opus-5-5-high", "claude-sonnet-5-5-low"]) {
  test(`${model}: tools and a JSON schema send the schema as an instruction`, async () => {
    const request = await upstreamRequest(model, {
      messages: MESSAGES,
      tools: TOOLS,
      response_format: JSON_SCHEMA,
    });
    assertSchemaInstruction(request);
    assert.deepEqual(
      request.tools?.flatMap((tool) => tool.functionDeclarations?.map((fn) => fn.name)),
      ["memory_save"]
    );
  });

  test(`${model}: a JSON schema without tools sends the schema as an instruction`, async () => {
    const request = await upstreamRequest(model, {
      messages: MESSAGES,
      response_format: JSON_SCHEMA,
    });
    assertSchemaInstruction(request);
    assert.equal(request.tools, undefined);
  });
}

for (const [client, format, body] of [
  [
    "/v1/messages output_config.format",
    FORMATS.CLAUDE,
    {
      max_tokens: 64,
      messages: MESSAGES,
      output_config: { format: { type: "json_schema", schema: SCHEMA } },
    },
  ],
  [
    "/v1/responses text.format",
    FORMATS.OPENAI_RESPONSES,
    {
      input: PROMPT,
      text: { format: { type: "json_schema", name: "session_title", schema: SCHEMA } },
    },
  ],
  [
    "a json_schema that is the schema itself",
    FORMATS.OPENAI,
    { messages: MESSAGES, response_format: { type: "json_schema", json_schema: SCHEMA } },
  ],
] as const) {
  test(`${client} reaches a rejecting model as an instruction`, async () => {
    assertSchemaInstruction(await upstreamRequest("claude-opus-5-5-high", body, format));
  });
}

test("json_object reaches a rejecting model as an instruction, without responseMimeType", async () => {
  const request = await upstreamRequest("claude-opus-5-5-high", {
    messages: MESSAGES,
    response_format: { type: "json_object" },
  });
  assert.equal(request.generationConfig?.responseMimeType, undefined);
  const [instruction, prompt] = firstTurnTexts(request);
  assert.match(instruction ?? "", /Respond ONLY with a JSON object/);
  assert.equal(prompt, PROMPT);
});

test("the instruction comes after the client's system prompt and before the user's message", async () => {
  const request = await upstreamRequest("claude-opus-5-5-high", {
    messages: [{ role: "system", content: "You title chats." }, ...MESSAGES],
    response_format: JSON_SCHEMA,
  });
  const [system, instruction, prompt] = firstTurnTexts(request);
  assert.equal(system, "You title chats.");
  assert.match(instruction ?? "", /strictly follows this JSON schema/);
  assert.equal(prompt, PROMPT);
});

test("a schema nested past the depth limit is still a client error for a rejecting model", async () => {
  let schema: unknown = { type: "string" };
  for (let level = 0; level < 100; level++) schema = { type: "object", properties: { a: schema } };
  await assert.rejects(
    upstreamRequest("claude-opus-5-5-high", {
      messages: MESSAGES,
      response_format: { type: "json_schema", json_schema: { name: "deep", schema } },
    }),
    (error: unknown) =>
      error instanceof SchemaPreparationError &&
      error.code === "schema_depth" &&
      error.statusCode === 400
  );
});

for (const model of ["gemini-3.1-pro", "claude-sonnet-4-6", "claude-opus-4-6-thinking"]) {
  for (const [label, tools] of [
    ["with tools", { tools: TOOLS }],
    ["without tools", {}],
  ] as const) {
    test(`${model} keeps responseSchema ${label}`, async () => {
      const request = await upstreamRequest(model, {
        messages: MESSAGES,
        response_format: JSON_SCHEMA,
        ...tools,
      });
      assert.equal(request.generationConfig?.responseMimeType, "application/json");
      assert.deepEqual(Object.keys(request.generationConfig?.responseSchema?.properties ?? {}), [
        "title",
      ]);
      assert.deepEqual(firstTurnTexts(request), [PROMPT]);
    });
  }
}
