import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("client-tool-history-");
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
test.after(cleanup);

const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { convertResponsesApiFormat } =
  await import("../../open-sse/translator/helpers/responsesApiHelper.ts");

const custom = { type: "custom_tool_call", call_id: " a ", name: "draw", input: "circle" };
const chatReply = { role: "tool", tool_call_id: " a ", content: '{"output":"ok","files":[1]}' };

test("client tools unwrap native custom outputs but keep Chat JSON and reject missing IDs", () => {
  const native = { type: "custom_tool_call_output", call_id: " a ", output: chatReply.content };
  for (const provider of ["agy-acp", "google-ai-ultra-hermes", "gau"]) {
    const convert = (reply: unknown): unknown => {
      const { messages } = convertResponsesApiFormat({ input: [custom, reply] }, null, provider);
      assert.ok(Array.isArray(messages));
      return messages.at(-1);
    };
    assert.deepEqual(convert(chatReply), chatReply);
    assert.deepEqual(convert({ ...native, isError: true }), {
      ...chatReply,
      content: "ok",
      is_error: true,
    });
    assert.throws(() => convert({ ...chatReply, tool_call_id: undefined }), { statusCode: 400 });
  }
});

test("ACP keeps parallel calls together across hooks and matches replies by exact ID", () => {
  const translate = (content: unknown) =>
    translateRequest(
      "openai-responses",
      "antigravity",
      "gemini-4-neon",
      {
        input: [
          { role: "user", content: "inspect" },
          custom,
          { role: "developer", content: "before" },
          {
            role: "assistant",
            content,
            tool_calls: [
              { type: "function", id: "a", function: { name: "read", arguments: "{}" } },
            ],
          },
          {
            type: "function_call_output",
            call_id: "a",
            output: [
              { type: "input_text", text: "private", thought: true },
              { type: "input_text", text: "denied" },
            ],
            is_error: true,
          },
          { role: "system", content: "after" },
          chatReply,
        ],
      },
      false,
      { projectId: "fixture" },
      "agy-acp"
    );
  assert.deepEqual(translate([]).request.contents, [
    { role: "user", parts: [{ text: "inspect" }] },
    {
      role: "model",
      parts: [
        { functionCall: { id: " a ", name: "draw", args: { input: "circle" } } },
        { functionCall: { id: "a", name: "read", args: {} } },
      ],
    },
    { role: "system", parts: [{ text: "before" }] },
    {
      role: "user",
      parts: [
        {
          functionResponse: {
            id: "a",
            name: "read",
            response: { result: "denied", isError: true },
          },
        },
      ],
    },
    { role: "system", parts: [{ text: "after" }] },
    {
      role: "user",
      parts: [
        { functionResponse: { id: " a ", name: "draw", response: { result: chatReply.content } } },
      ],
    },
  ]);
  assert.throws(() => translate("new turn"), { statusCode: 400 });
});

test("Claude replay keeps the original wrapped tool and its failed result beside the hook", () => {
  const parameters = { type: "object", properties: { path: { type: "string" } } };
  const tool = {
    type: "function",
    function: { name: "read", description: "original", parameters },
  };
  const hook = { role: "system", content: "hook" };
  const messages = [
    { role: "user", content: "inspect" },
    { role: "assistant", content: [{ type: "tool_use", id: "r", name: "read", input: {} }] },
    {
      role: "system",
      content: [
        { type: "tool_addition", tool: { type: "tool_definition", definition: { name: "read" } } },
        { type: "text", text: hook.content },
      ],
    },
    {
      role: "user",
      content: [{ type: "tool_result", tool_use_id: "r", content: "", is_error: true }],
    },
  ];
  const translate = (history: typeof messages) =>
    translateRequest(
      "claude",
      "openai",
      "gemini-4-neon",
      { tools: [tool], messages: history },
      false,
      {},
      "google-ai-ultra-hermes"
    );
  const result = translate(messages);
  assert.deepEqual(result.tools, [tool]);
  assert.deepEqual(result.messages.slice(-2), [
    hook,
    { role: "tool", tool_call_id: "r", content: "", is_error: true },
  ]);
  assert.throws(() => translate(messages.slice(0, -1)), { statusCode: 400 });
});
