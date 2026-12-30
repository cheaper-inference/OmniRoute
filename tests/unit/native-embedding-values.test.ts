import assert from "node:assert/strict";
import test from "node:test";

import {
  collectGeminiNativeModalities,
  isGeminiNativeEmbeddingInput,
} from "../../src/shared/validation/geminiNativeEmbeddingInput.ts";
import {
  collectJinaNativeModalities,
  isJinaNativeEmbeddingInput,
} from "../../src/shared/validation/jinaNativeEmbeddingInput.ts";

test("Jina preserves first-seen modality order across groups and individual documents", () => {
  const input = [
    null,
    { content: [{ audio: "a" }, { text: "caption" }, { audio: "b" }] },
    { pdf: "doc" },
    { image: "pic" },
  ];
  assert.ok(isJinaNativeEmbeddingInput(input));
  assert.deepEqual(collectJinaNativeModalities(input), ["audio", "text", "document", "image"]);
});

test("Jina ignores whole groups containing a PDF, invalid member or canonical item", () => {
  for (const member of [
    null,
    1,
    [],
    { pdf: "doc" },
    { text: " " },
    { type: "image", image: "pic" },
  ]) {
    const group = { content: [{ text: "caption" }, member] };
    assert.equal(isJinaNativeEmbeddingInput(group), false);
    assert.deepEqual(collectJinaNativeModalities(group), []);
  }
});

test("Gemini traverses wrapped and bare content using both SDK spellings", () => {
  const input = [
    false,
    {
      content: {
        parts: [{ inlineData: { mimeType: "audio/wav", data: "a" } }, { text: "caption" }],
      },
    },
    { parts: [{ file_data: { mime_type: "video/mp4", file_uri: "file" } }, { text: "again" }] },
  ];
  assert.ok(isGeminiNativeEmbeddingInput(input));
  assert.deepEqual(collectGeminiNativeModalities(input), ["audio", "text", "video"]);
});

test("Gemini rejects malformed content without collecting a partial modality", () => {
  for (const parts of [
    [],
    [null],
    [{ text: "caption" }, 42],
    [{ type: "text", text: "canonical" }],
  ]) {
    const request = { content: { parts } };
    assert.equal(isGeminiNativeEmbeddingInput(request), false);
    assert.deepEqual(collectGeminiNativeModalities(request), []);
  }
});
