// /v1beta/models/{m}:generateContent converted `inlineData` parts but dropped `fileData` parts
// (`fileUri`) without a trace: a client that sends a media URL, as the Google AI SDK does for URL
// and reference media, got an answer about a prompt without its file. An http(s) URI now becomes
// an `image_url` part, which the Gemini request translator maps back to `fileData`. A URI the
// proxy cannot hand on (`gs://`, the Files API) is still dropped, as before.
import test from "node:test";
import assert from "node:assert/strict";

const { convertGeminiToInternal } =
  await import("../../src/app/api/v1beta/models/[...path]/convertGeminiToInternal.ts");
const { openaiToGeminiRequest } =
  await import("../../open-sse/translator/request/openai-to-gemini.ts");

const MODEL = "gemini/gemini-2.5-flash";
const URL_PNG = "https://files.example.test/a.png";

function convert(parts: unknown[], role = "user") {
  return convertGeminiToInternal({ contents: [{ role, parts }] } as never, MODEL, false)
    .messages as Array<{ role: string; content?: unknown }>;
}

test("an http(s) fileUri next to text becomes an image_url part with that url", () => {
  const messages = convert([
    { text: "What is in this picture?" },
    { fileData: { mimeType: "image/png", fileUri: URL_PNG } },
  ]);
  assert.deepEqual(messages, [
    {
      role: "user",
      content: [
        { type: "text", text: "What is in this picture?" },
        { type: "image_url", image_url: { url: URL_PNG } },
      ],
    },
  ]);
});

test("a file-only turn with snake_case keys and an http uri is carried too", () => {
  const messages = convert([
    { file_data: { mime_type: "application/pdf", file_uri: "http://x.test/d.pdf" } },
  ]);
  assert.deepEqual(messages, [
    { role: "user", content: [{ type: "image_url", image_url: { url: "http://x.test/d.pdf" } }] },
  ]);
});

test("the carried url reaches a Gemini upstream as a fileData part", () => {
  const internal = convertGeminiToInternal(
    { contents: [{ role: "user", parts: [{ fileData: { fileUri: URL_PNG } }] }] } as never,
    MODEL,
    false
  );
  const upstream = openaiToGeminiRequest("gemini-2.5-flash", internal, false) as {
    contents: Array<{ parts: Array<{ fileData?: { fileUri?: string } }> }>;
  };
  assert.ok(upstream.contents.some((c) => c.parts.some((p) => p.fileData?.fileUri === URL_PNG)));
});

test("a fileUri that is not http(s), or a malformed fileData, is still dropped", () => {
  for (const fileData of [
    { mimeType: "image/png", fileUri: "gs://bucket/a.png" },
    { mimeType: "image/png", fileUri: "files/abc123" },
    { mimeType: "image/png", fileUri: "ftp://x.test/a.png" },
    { mimeType: "image/png", fileUri: 42 },
    { mimeType: "image/png" },
    "https://x.test/a.png",
    null,
  ]) {
    assert.deepEqual(
      convert([{ text: "hi" }, { fileData }]),
      [{ role: "user", content: "hi" }],
      JSON.stringify(fileData)
    );
  }
});

test("a fileData part in a model turn is ignored, like inlineData", () => {
  assert.deepEqual(convert([{ text: "ok" }, { fileData: { fileUri: URL_PNG } }], "model"), [
    { role: "assistant", content: "ok" },
  ]);
});

test("a body without fileData converts as before", () => {
  assert.deepEqual(convert([{ text: "hi" }]), [{ role: "user", content: "hi" }]);
});
