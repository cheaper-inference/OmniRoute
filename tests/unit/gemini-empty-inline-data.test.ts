/**
 * A data URI with nothing after the comma must not become an `inlineData` part with empty data:
 * Gemini rejects it. The part is skipped, and the other parts of the message stay.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { convertOpenAIContentToParts } =
  await import("../../open-sse/translator/helpers/geminiHelper.ts");

const text = { type: "text", text: "look" };
const EMPTY_PARTS: Array<[string, Record<string, unknown>]> = [
  ["image_url", { type: "image_url", image_url: { url: "data:image/png;base64," } }],
  ["file_url", { type: "file_url", file_url: { url: "data:application/pdf;base64," } }],
  ["audio_url", { type: "audio_url", audio_url: { url: "data:audio/wav;base64," } }],
  ["file_data", { type: "file", file: { file_data: "data:application/pdf;base64," } }],
  ["inline_data", { inline_data: { mime_type: "image/png", data: "data:image/png;base64," } }],
  [
    "input_audio",
    { type: "input_audio", input_audio: { format: "wav", data: "data:audio/wav;base64," } },
  ],
  ["image string", { type: "image", image: "data:image/png;base64," }],
];

for (const [name, part] of EMPTY_PARTS) {
  test(`an empty data URI in ${name} is skipped and the text stays`, () => {
    assert.deepEqual(convertOpenAIContentToParts([text, part]), [{ text: "look" }]);
  });
}

test("a data URI with a payload is kept, and a message of only empty media gives no part", () => {
  const kept = convertOpenAIContentToParts([
    { type: "image_url", image_url: { url: "data:image/png;base64,iVBORw0KGgo=" } },
  ]);
  const none = convertOpenAIContentToParts([EMPTY_PARTS[0][1]]);

  assert.deepEqual(kept, [{ inlineData: { mimeType: "image/png", data: "iVBORw0KGgo=" } }]);
  assert.deepEqual(none, []);
});
