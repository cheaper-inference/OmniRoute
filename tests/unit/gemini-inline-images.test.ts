import assert from "node:assert/strict";
import test from "node:test";

import { extractGeminiInlineImages } from "../../open-sse/handlers/imageGeneration/providers/geminiAiStudio";

test("inline images keep candidate order and the first text in each candidate", () => {
  const candidates = [
    {
      content: {
        parts: [
          { inline_data: { data: "one" } },
          { text: 1 },
          { text: "caption" },
          { text: "later" },
          { inlineData: { data: "two" }, inline_data: { data: "ignored" } },
        ],
      },
    },
    { content: { parts: [{ text: "" }, { text: "later" }, { inlineData: { data: "three" } }] } },
  ];
  assert.deepEqual(extractGeminiInlineImages({ candidates }, "original"), [
    { b64_json: "one", revised_prompt: "caption" },
    { b64_json: "two", revised_prompt: "caption" },
    { b64_json: "three", revised_prompt: "original" },
  ]);
});

test("malformed candidates and empty or non-string image data are skipped", () => {
  const parts = [null, 3, { inlineData: { data: "" } }, { inline_data: { data: 4 } }];
  const candidates = [null, {}, { content: { parts: {} } }, { content: { parts } }];
  for (const payload of [null, { candidates: {} }, { candidates }]) {
    assert.deepEqual(extractGeminiInlineImages(payload, "original"), []);
  }
});
