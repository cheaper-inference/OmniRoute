import test from "node:test";
import assert from "node:assert/strict";

const { sanitizeFunctionResponseData } =
  await import("../../open-sse/translator/request/openai-to-gemini/helpers.ts");
const { openaiToGeminiRequest } =
  await import("../../open-sse/translator/request/openai-to-gemini.ts");
const { claudeToGeminiRequest } =
  await import("../../open-sse/translator/request/claude-to-gemini.ts");
const { AntigravityExecutor } = await import("../../open-sse/executors/antigravity.ts");
const { buildGeminiThoughtSignatureKey, storeGeminiThoughtSignature } =
  await import("../../open-sse/services/geminiThoughtSignatureStore.ts");

type Rec = Record<string, unknown>;

const NOTE = (key: string) =>
  `[Gemini compatibility: interpret \`${key}\` as the JSON Schema key formed by \`$\` followed by \`ref\`.]\n`;
const rewrite = (text: string) => sanitizeFunctionResponseData(text) as string;

test("a literal $ref token in plain tool-result text becomes dollar_ref, with a one-line note", () => {
  assert.equal(rewrite("see $ref here"), `${NOTE("dollar_ref")}see dollar_ref here`);
  assert.equal(
    rewrite("{'image': {'$ref': '#/c/Example'}}"),
    `${NOTE("dollar_ref")}{'image': {'dollar_ref': '#/c/Example'}}`
  );
  assert.equal(
    rewrite("image:\n  $ref: '#/c/Example'\n"),
    `${NOTE("dollar_ref")}image:\n  dollar_ref: '#/c/Example'\n`
  );
  assert.equal(
    rewrite('{"a": {"$ref": "x"}, "b": [{"$ref" : "y"}], "c": "$ref"}'),
    `${NOTE("dollar_ref")}{"a": {"dollar_ref": "x"}, "b": [{"dollar_ref" : "y"}], "c": "dollar_ref"}`
  );
});

test("a longer name is left alone, and so is text without the token (same string back)", () => {
  for (const text of [
    "$refs and $refresh_token and $reference and $ref_x and $ref9",
    "no token here, only a $ and the word ref",
    "$Ref and $REF are other names",
    "",
  ]) {
    assert.equal(rewrite(text), text);
  }
});

test("the token spelled with unicode escapes is rewritten, an escaped backslash is not", () => {
  assert.equal(rewrite("\\u0024ref"), `${NOTE("dollar_ref")}dollar_ref`);
  assert.equal(rewrite("$\\u0072ef"), `${NOTE("dollar_ref")}dollar_ref`);
  assert.equal(rewrite("\\u0024\\u0072\\u0065\\u0066"), `${NOTE("dollar_ref")}dollar_ref`);
  assert.equal(
    rewrite("\\\\\\u0024ref"),
    `${NOTE("dollar_ref")}\\\\dollar_ref`,
    "3 backslashes: even run before the escape"
  );
  assert.equal(
    rewrite("\\\\u0024ref"),
    "\\\\u0024ref",
    "2 backslashes: the u0024ref is plain text"
  );
  assert.equal(
    rewrite("\\u0024refs \\u0024ref\\u0073"),
    "\\u0024refs \\u0024ref\\u0073",
    "longer names, escaped or not"
  );
});

test("the replacement key skips a name the text already uses", () => {
  assert.equal(
    rewrite("dollar_ref and $ref"),
    `${NOTE("dollar_ref_2")}dollar_ref and dollar_ref_2`
  );
  assert.equal(
    rewrite("dollar_ref dollar_ref_2 $ref"),
    `${NOTE("dollar_ref_3")}dollar_ref dollar_ref_2 dollar_ref_3`
  );
});

test("strings inside objects and arrays are rewritten, keys keep the existing rename", () => {
  const out = sanitizeFunctionResponseData({
    $ref: "#/x",
    note: "see $ref",
    list: ["$ref", 1, null],
  });
  assert.deepEqual(out, {
    note: `${NOTE("dollar_ref")}see dollar_ref`,
    list: [`${NOTE("dollar_ref")}dollar_ref`, 1, null],
    _ref: "#/x",
  });
});

test("running the rewrite twice changes nothing more", () => {
  const once = rewrite("a $ref b");
  assert.equal(rewrite(once), once);
});

// ── through the request builders and the executor ─────────────────────────────────────────
const TOOL_TEXT = "{'properties': {'image': {'$ref': '#/components/schemas/Example'}}}";
const EXPECTED = `${NOTE("dollar_ref")}{'properties': {'image': {'dollar_ref': '#/components/schemas/Example'}}}`;

const openaiMessages = (toolText: string, more: unknown[] = []) => [
  { role: "user", content: "read it" },
  {
    role: "assistant",
    content: null,
    tool_calls: [{ id: "call_1", type: "function", function: { name: "read", arguments: "{}" } }],
  },
  { role: "tool", tool_call_id: "call_1", content: toolText },
  ...more,
];

function functionResponses(request: { contents: Array<{ parts: Rec[] }> }): Rec[] {
  return request.contents.flatMap((c) =>
    c.parts.filter((p) => "functionResponse" in p).map((p) => p.functionResponse as Rec)
  );
}

test("OpenAI tool message with the token reaches Gemini rewritten", () => {
  const request = openaiToGeminiRequest(
    "gemini-3.8-flash",
    { messages: openaiMessages(TOOL_TEXT) },
    false
  ) as { contents: Array<{ parts: Rec[] }> };
  const [response] = functionResponses(request);
  assert.deepEqual(response.response, { result: EXPECTED });
});

test("Claude tool_result with the token reaches Gemini rewritten", () => {
  const ns = "ns-dollar-ref";
  storeGeminiThoughtSignature(buildGeminiThoughtSignatureKey(ns, "tu_1"), "SIG_DOLLAR_REF");
  const request = claudeToGeminiRequest(
    "gemini-2.5-pro",
    {
      stream: false,
      messages: [
        { role: "user", content: [{ type: "text", text: "read it" }] },
        {
          role: "assistant",
          content: [
            { type: "thinking", thinking: "need the file" },
            { type: "tool_use", id: "tu_1", name: "read", input: {} },
          ],
        },
        {
          role: "user",
          content: [{ type: "tool_result", tool_use_id: "tu_1", content: TOOL_TEXT }],
        },
      ],
    },
    false,
    { _signatureNamespace: ns } as never
  ) as { contents: Array<{ parts: Rec[] }> };
  const responses = functionResponses(request);
  assert.equal(responses.length, 1, "a native functionResponse was built");
  assert.deepEqual(responses[0].response, { result: EXPECTED });
});

test("Antigravity transformRequest rewrites the token in a functionResponse result", async () => {
  const executor = new AntigravityExecutor();
  const body = {
    request: {
      contents: [
        {
          role: "user",
          parts: [{ functionResponse: { name: "read", response: { result: TOOL_TEXT } } }],
        },
      ],
    },
  };
  const result = (await executor.transformRequest("antigravity/gemini-3.1-pro", body, true, {
    projectId: "project-1",
  })) as { request: { contents: Array<{ parts: Rec[] }> } };
  const [response] = functionResponses(result.request);
  assert.deepEqual(response.response, { result: EXPECTED });
});

test("two calls: call N+1 (one more turn) keeps the rewritten earlier contents byte-identical", () => {
  const first = openaiToGeminiRequest(
    "gemini-3.8-flash",
    { messages: openaiMessages(TOOL_TEXT) },
    false
  ) as { contents: unknown[] };
  const second = openaiToGeminiRequest(
    "gemini-3.8-flash",
    {
      messages: openaiMessages(TOOL_TEXT, [
        { role: "assistant", content: "it is an image schema" },
        { role: "user", content: "thanks" },
      ]),
    },
    false
  ) as { contents: unknown[] };
  assert.equal(
    JSON.stringify(second.contents.slice(0, first.contents.length)),
    JSON.stringify(first.contents)
  );
  assert.equal(second.contents.length, first.contents.length + 2);
});

test("a tool result without the token is sent exactly as before", () => {
  const request = openaiToGeminiRequest(
    "gemini-3.8-flash",
    { messages: openaiMessages("plain result with $refs and $reference") },
    false
  ) as { contents: Array<{ parts: Rec[] }> };
  assert.deepEqual(functionResponses(request)[0].response, {
    result: "plain result with $refs and $reference",
  });
});
