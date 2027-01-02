// #22148: a remote image URL is translated to Gemini/Antigravity `fileData` with a
// hardcoded `mimeType: "image/*"`. That wildcard is not an IANA media type, and the
// upstream rejects the request with `400 Unsupported mime type: image/*`. Gemini's
// `FileData.mimeType` wants a concrete type, so the translator infers it from the URL
// path (no network: the translator is synchronous) and falls back to image/jpeg.
import test from "node:test";
import assert from "node:assert/strict";

const { openaiToGeminiRequest } =
  await import("../../open-sse/translator/request/openai-to-gemini.ts");
const { claudeToGeminiRequest } =
  await import("../../open-sse/translator/request/claude-to-gemini.ts");
const { inferMediaMimeTypeFromUrl } =
  await import("../../open-sse/translator/helpers/mediaMime.ts");

type Part = Record<string, unknown>;

function openAIParts(content: unknown): Part[] {
  const result = openaiToGeminiRequest(
    "gemini-2.5-pro",
    { messages: [{ role: "user", content }] },
    false,
    null
  ) as { contents: Array<{ parts: Part[] }> };
  return result.contents.flatMap((c) => c.parts);
}

function claudeParts(content: unknown): Part[] {
  const result = claudeToGeminiRequest(
    "gemini-2.5-pro",
    { messages: [{ role: "user", content }] },
    false
  );
  return (result.contents as Array<{ parts: Part[] }>).flatMap((c) => c.parts);
}

function fileDataOf(parts: Part[]): Record<string, unknown> {
  const part = parts.find((p) => p.fileData);
  assert.ok(part, "the remote media must reach Gemini as fileData");
  return part.fileData as Record<string, unknown>;
}

test("remote media MIME is inferred from the URL path", () => {
  assert.equal(inferMediaMimeTypeFromUrl("https://cdn.example.com/a.png"), "image/png");
  assert.equal(inferMediaMimeTypeFromUrl("https://cdn.example.com/a.JPG"), "image/jpeg");
  assert.equal(inferMediaMimeTypeFromUrl("https://cdn.example.com/a.jpeg"), "image/jpeg");
  assert.equal(inferMediaMimeTypeFromUrl("https://cdn.example.com/a.webp"), "image/webp");
  assert.equal(inferMediaMimeTypeFromUrl("https://cdn.example.com/a.gif"), "image/gif");
  assert.equal(inferMediaMimeTypeFromUrl("https://cdn.example.com/a.heic"), "image/heic");
  assert.equal(inferMediaMimeTypeFromUrl("https://cdn.example.com/a.avif"), "image/avif");
});

test("query strings, fragments and encoded paths do not hide the extension", () => {
  assert.equal(
    inferMediaMimeTypeFromUrl("https://app.example.com/blob/File.jpg?token=abc&x=1"),
    "image/jpeg"
  );
  assert.equal(inferMediaMimeTypeFromUrl("https://cdn.example.com/a.png#preview"), "image/png");
  assert.equal(inferMediaMimeTypeFromUrl("https://cdn.example.com/a%20file.webp"), "image/webp");
});

test("documents keep their own concrete type instead of an image wildcard", () => {
  assert.equal(inferMediaMimeTypeFromUrl("https://cdn.example.com/report.pdf"), "application/pdf");
  assert.equal(inferMediaMimeTypeFromUrl("https://cdn.example.com/clip.mp4"), "video/mp4");
  assert.equal(inferMediaMimeTypeFromUrl("https://cdn.example.com/voice.mp3"), "audio/mpeg");
});

test("prototype property names are not MIME mappings", () => {
  for (const name of ["__proto__", "constructor", "toString", "hasOwnProperty"]) {
    assert.equal(
      inferMediaMimeTypeFromUrl(`https://cdn.example.com/a.${name}`),
      "image/jpeg",
      name
    );
  }
});

test("an unknown extension falls back to a concrete image type, never the wildcard", () => {
  assert.equal(
    inferMediaMimeTypeFromUrl("https://app.example.com/rails/active_storage/disk/xyz"),
    "image/jpeg"
  );
  assert.equal(inferMediaMimeTypeFromUrl("https://cdn.example.com/a"), "image/jpeg");
});

test("OpenAI image_url with a remote .jpg URL sends a concrete MIME type", () => {
  const parts = openAIParts([
    { type: "text", text: "look" },
    { type: "image_url", image_url: { url: "https://app.example.com/File.jpg" } },
  ]);
  assert.deepEqual(fileDataOf(parts), {
    fileUri: "https://app.example.com/File.jpg",
    mimeType: "image/jpeg",
  });
});

test("OpenAI image_url keeps a data: URI on inlineData with its embedded type", () => {
  const parts = openAIParts([
    { type: "image_url", image_url: { url: "data:image/png;base64,iVBORw0K" } },
  ]);
  assert.deepEqual(parts, [{ inlineData: { mimeType: "image/png", data: "iVBORw0K" } }]);
});

test("Claude URL image source sends a concrete MIME type", () => {
  const parts = claudeParts([
    { type: "text", text: "look" },
    { type: "image", source: { type: "url", url: "https://example.com/screenshot.webp" } },
  ]);
  assert.deepEqual(fileDataOf(parts), {
    fileUri: "https://example.com/screenshot.webp",
    mimeType: "image/webp",
  });
});

const { videoPartToGemini } =
  await import("../../open-sse/translator/helpers/mediaContentParts.ts");

test("remote video_url MIME comes from the URL path, not the query", () => {
  const mime = (url: string) =>
    (videoPartToGemini({ type: "video_url", video_url: { url } })?.fileData as Part).mimeType;
  assert.equal(mime("https://cdn.example.com/clip.mov?token=abc"), "video/quicktime");
  assert.equal(mime("https://cdn.example.com/clip.mp4?download=clip.webm"), "video/mp4");
  assert.equal(mime("https://cdn.example.com/clip.webm"), "video/webm");
  assert.equal(mime("https://cdn.example.com/clip.m4v"), "video/x-m4v");
  assert.equal(mime("https://cdn.example.com/poster.png"), "video/mp4");
});
