import assert from "node:assert/strict";
import test from "node:test";

import { antigravityToOpenAIRequest } from "../../open-sse/translator/request/antigravity-to-openai.ts";
import { geminiToOpenAIRequest } from "../../open-sse/translator/request/gemini-to-openai.ts";

for (const [source, translate] of [
  ["Antigravity", antigravityToOpenAIRequest],
  ["Gemini", geminiToOpenAIRequest],
] as const) {
  test(`${source} preserves call order, explicit IDs and serialized arguments`, () => {
    const args = { text: 'a "quote"', values: [false, 0, null] };
    const contents = [
      {
        role: "model",
        parts: [
          { functionCall: { name: "lookup", args } },
          { functionCall: { name: "lookup", id: "call_gemini_0" } },
        ],
      },
      {
        role: "user",
        parts: [
          { functionResponse: { name: "lookup", response: { result: 1 } } },
          { functionResponse: { name: "lookup", id: "call_gemini_0", response: { result: 2 } } },
        ],
      },
    ];
    const body = source === "Antigravity" ? { request: { contents } } : { contents };
    const { messages } = translate("example", body, false);
    assert.deepEqual(messages[0].tool_calls, [
      {
        id: "call_gemini_1",
        type: "function",
        function: { name: "lookup", arguments: JSON.stringify(args) },
      },
      { id: "call_gemini_0", type: "function", function: { name: "lookup", arguments: "{}" } },
    ]);
    assert.deepEqual(
      messages.slice(1).map((message) => message.tool_call_id),
      ["call_gemini_1", "call_gemini_0"]
    );
  });
}
