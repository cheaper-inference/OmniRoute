// Parallel tool-call batches whose thought signatures resolve only partially produce a
// tool-result user turn that mixes native functionResponse parts with signature-less
// text contexts. Gemini rejects a turn that does not end on a functionResponse with
// 400 "Requests ending with a model turn are not supported unless the last part is a
// function response". Split into its own file (parent file is at its frozen size cap).

import test, { after } from "node:test";
import assert from "node:assert/strict";

const { openaiToGeminiRequest } =
  await import("../../open-sse/translator/request/openai-to-gemini.ts");
const { storeGeminiThoughtSignature } =
  await import("../../open-sse/services/geminiThoughtSignatureStore.ts");

const { closeDbInstance } = await import("../../src/lib/db/core.ts");

after(() => {
  closeDbInstance();
});

type GeminiPart = Record<string, unknown>;
type GeminiContent = { role?: string; parts?: GeminiPart[] };

function partKind(part: GeminiPart): string {
  if (part.functionCall) return "functionCall";
  if (part.functionResponse) return "functionResponse";
  if (part.thought) return "thought";
  return "text";
}

function parallelToolCallMessages() {
  return [
    { role: "user", content: "call the tools" },
    {
      role: "assistant",
      content: null,
      tool_calls: [
        {
          id: "call_a",
          type: "function",
          function: { name: "get_current_timestamp", arguments: "{}" },
        },
        {
          id: "call_b",
          type: "function",
          function: { name: "calculate_timestamp", arguments: '{"days_ago":0}' },
        },
        {
          id: "call_c",
          type: "function",
          function: { name: "calculate_timestamp", arguments: '{"days_ago":1}' },
        },
      ],
    },
    { role: "tool", tool_call_id: "call_a", content: '{"now":1}' },
    { role: "tool", tool_call_id: "call_b", content: '{"now":1}' },
    { role: "tool", tool_call_id: "call_c", content: '{"now":0}' },
  ];
}

const TOOLS = [
  {
    type: "function",
    function: {
      name: "get_current_timestamp",
      description: "now",
      parameters: { type: "object", properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "calculate_timestamp",
      description: "calc",
      parameters: { type: "object", properties: { days_ago: { type: "integer" } } },
    },
  },
];

test("mixed tool-result turn keeps functionResponse parts last when only some tool calls resolve a signature", () => {
  const namespace = "mixed-sig-turn-test";
  // Only call_b resolves a signature. call_a precedes it, so it stays a signature-less text
  // context; call_c follows it in the same parallel turn and stays native, because Gemini
  // signs only the first functionCall of a parallel batch (#21395).
  storeGeminiThoughtSignature(`${namespace}:call_b`, "CkYAc2ln");

  const result = openaiToGeminiRequest(
    "gemini-3.8-flash",
    { messages: parallelToolCallMessages(), tools: TOOLS },
    true,
    { _provider: "vertex", _signatureNamespace: namespace },
    { signaturelessToolCallMode: "context" }
  );

  const toolResultTurn = (result.contents as GeminiContent[]).find(
    (content) => content.role === "user" && content.parts?.some((p) => p.functionResponse)
  );
  assert.ok(toolResultTurn, "expected a tool-result user turn");

  const kinds = toolResultTurn.parts!.map(partKind);
  assert.ok(kinds.includes("functionResponse"), "expected at least one functionResponse part");
  assert.ok(kinds.includes("text"), "expected at least one signature-less text context part");
  const lastFunctionResponse = kinds.lastIndexOf("functionResponse");
  const lastOther = kinds.findLastIndex((kind) => kind !== "functionResponse");
  assert.ok(
    lastFunctionResponse > lastOther,
    `tool-result turn must end on a functionResponse, got part order: ${kinds.join(", ")}`
  );
});

test("all signatures resolved keeps a plain functionResponse turn unchanged", () => {
  const namespace = "all-sig-turn-test";
  for (const id of ["call_a", "call_b", "call_c"]) {
    storeGeminiThoughtSignature(`${namespace}:${id}`, "CkYAc2ln");
  }

  const result = openaiToGeminiRequest(
    "gemini-3.8-flash",
    { messages: parallelToolCallMessages(), tools: TOOLS },
    true,
    { _provider: "vertex", _signatureNamespace: namespace },
    { signaturelessToolCallMode: "context" }
  );

  const toolResultTurn = (result.contents as GeminiContent[]).find(
    (content) => content.role === "user" && content.parts?.some((p) => p.functionResponse)
  );
  assert.ok(toolResultTurn, "expected a tool-result user turn");
  assert.deepEqual(toolResultTurn.parts!.map(partKind), [
    "functionResponse",
    "functionResponse",
    "functionResponse",
  ]);
});

test("trailing model turn is stripped for provider-qualified Gemini 3.x model ids", () => {
  const messages = [
    { role: "user", content: "hi" },
    { role: "assistant", content: "unanswered prefill text" },
  ];

  // Provider-qualified Vertex ids ("vertex/gemini-3.8-flash") are stripped at Vertex
  // dispatch on the release branch (open-sse/executors/vertex.ts), covered by
  // tests/unit/vertex-trailing-model-turn.test.ts; the translator keeps bare ids.
  for (const model of ["gemini-3.8-flash"]) {
    const result = openaiToGeminiRequest(model, { messages }, true, {
      _provider: "vertex",
    });
    const contents = result.contents as GeminiContent[];
    assert.notEqual(
      contents[contents.length - 1]?.role,
      "model",
      `${model}: request must not end on a model turn`
    );
  }
});

test("Claude models preserve function-response-first ordering and are not reordered to last", () => {
  const namespace = "claude-sig-turn-test";
  storeGeminiThoughtSignature(`${namespace}:call_a`, "CkYAc2ln");

  const result = openaiToGeminiRequest(
    "claude-sonnet-5",
    {
      messages: [
        ...parallelToolCallMessages(),
        { role: "user", content: "additional user text after tools" },
      ],
      tools: TOOLS,
    },
    true,
    { _provider: "vertex", _signatureNamespace: namespace },
    { signaturelessToolCallMode: "context" }
  );

  const toolResultTurn = (result.contents as GeminiContent[]).find(
    (content) => content.role === "user" && content.parts?.some((p) => p.functionResponse)
  );
  assert.ok(toolResultTurn, "expected a tool-result user turn");

  const kinds = toolResultTurn.parts!.map(partKind);
  const firstFunctionResponse = kinds.indexOf("functionResponse");
  const lastText = kinds.lastIndexOf("text");
  assert.ok(
    firstFunctionResponse < lastText,
    `Claude models must keep functionResponse before user text, got order: ${kinds.join(", ")}`
  );
});
