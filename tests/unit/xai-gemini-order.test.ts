import assert from "node:assert/strict";
import test from "node:test";

import {
  geminiRequestToXaiResponses,
  xaiCompletedToGeminiJson,
} from "../../src/lib/providers/xai/translators/gemini.ts";

test("Gemini puts function items first within each turn and preserves empty turns", () => {
  const result = geminiRequestToXaiResponses({
    contents: [
      {
        role: "model",
        parts: [
          { text: "before" },
          { functionCall: { id: "c1", name: "lookup", args: { id: 7 } } },
          { text: "after" },
        ],
      },
      { parts: [{ functionResponse: { id: "c1", name: "lookup", response: "done" } }] },
      {},
    ],
  });
  assert.deepEqual(result.input, [
    { type: "function_call", call_id: "c1", name: "lookup", arguments: '{"id":7}' },
    {
      role: "assistant",
      content: [
        { type: "input_text", text: "before" },
        { type: "input_text", text: "after" },
      ],
    },
    { type: "function_call_output", call_id: "c1", output: "done" },
    { role: "user", content: [] },
  ]);
});

test("Gemini responses keep refusals and raw arguments in order and prefer explicit zero counts", () => {
  const result = xaiCompletedToGeminiJson(
    {
      output: [
        {
          type: "message",
          content: [
            { type: "output_text", text: "a" },
            { type: "refusal", refusal: "b" },
          ],
        },
        { type: "function_call", name: "broken", arguments: "{" },
        { type: "function_call", name: "empty", arguments: "" },
        { type: "message", content: [{ type: "output_text", text: "c" }] },
      ],
      usage: { input_tokens: 0, prompt_tokens: 7, completion_tokens: 3 },
    },
    { model: "original" }
  );
  assert.deepEqual(result, {
    candidates: [
      {
        content: {
          role: "model",
          parts: [
            { text: "a" },
            { text: "b" },
            { functionCall: { name: "broken", args: { _raw: "{" } } },
            { functionCall: { name: "empty", args: {} } },
            { text: "c" },
          ],
        },
        finishReason: "STOP",
        index: 0,
      },
    ],
    modelVersion: "original",
    usageMetadata: { promptTokenCount: 0, candidatesTokenCount: 3, totalTokenCount: 3 },
  });
});
