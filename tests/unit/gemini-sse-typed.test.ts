import assert from "node:assert/strict";
import test from "node:test";

import { parseSSEToGeminiResponse } from "../../open-sse/handlers/sseParser/geminiResponse.ts";

function parse(...frames: unknown[]) {
  const stream = frames.map((frame) => "data: " + JSON.stringify(frame)).join("\n");
  return parseSSEToGeminiResponse(stream + "\ndata: [DONE]\n", "gemini");
}

test("invalid later token counts preserve prior totals and reasoning but clear invalid cache evidence", () => {
  const result = parse(
    {
      response: {
        markdown: "ok",
        usageMetadata: {
          promptTokenCount: 20,
          cachedContentTokenCount: 8,
          candidatesTokenCount: 3,
          thoughtsTokenCount: 2,
        },
      },
    },
    {
      usageMetadata: {
        promptTokenCount: "4",
        candidatesTokenCount: -1,
        thoughtsTokenCount: null,
        cachedContentTokenCount: 21,
        totalTokenCount: false,
      },
    }
  );
  assert.deepEqual(result?.usage, {
    prompt_tokens: 20,
    completion_tokens: 5,
    total_tokens: 25,
    completion_tokens_details: { reasoning_tokens: 2 },
  });
});

test("a null part ends its frame without losing earlier text or later events", () => {
  const result = parse(
    null,
    {
      candidates: [{ content: { parts: [42, { text: "first" }, null, { text: "ignored" }] } }],
      usageMetadata: { promptTokenCount: 42 },
    },
    { markdown: "last" }
  );
  assert.deepEqual(result?.choices, [
    { index: 0, message: { role: "assistant", content: "firstlast" }, finish_reason: "stop" },
  ]);
  assert.equal(result?.usage, undefined);
});
