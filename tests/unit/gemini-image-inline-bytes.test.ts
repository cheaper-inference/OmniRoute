import assert from "node:assert/strict";
import test from "node:test";

import {
  geminiInlineImagePart,
  geminiReferenceImageError,
  resolveGeminiReferenceParts,
} from "../../open-sse/handlers/imageGeneration/providers/geminiInline.ts";

test("legacy bytes take precedence over string references when the binary list is empty", () => {
  for (const imageBytes of [Buffer.from([0, 255, 128]), "AP+A"]) {
    const body = {
      referenceImages: [],
      imageBytes,
      imageMime: "image/webp",
      image: "data:image/png;base64,YQ==",
    };
    assert.deepEqual(resolveGeminiReferenceParts(body), {
      parts: [{ inlineData: { mimeType: "image/webp", data: "AP+A" } }],
    });
  }
});

test("raw base64 references trim padding whitespace and default to PNG", () => {
  const data = Buffer.alloc(78, 255).toString("base64");
  const body = { imageUrls: [`  ${data}\n`] };
  assert.deepEqual(geminiInlineImagePart(body), { inlineData: { mimeType: "image/png", data } });
  assert.equal(geminiReferenceImageError(body), null);
});

test("an unreadable inline reference is distinguished from a missing request", () => {
  assert.equal(geminiInlineImagePart(null), null);
  assert.equal(geminiReferenceImageError(null), null);
  assert.deepEqual(resolveGeminiReferenceParts(null), { parts: [] });
  const body = { images: ["invalid image data"] };
  assert.equal(geminiInlineImagePart(body), null);
  assert.match(geminiReferenceImageError(body) ?? "", /reference image could not be read/);
});

test("binary references keep their order and use the request MIME only as a fallback", () => {
  const first = { bytes: Buffer.from("a"), mime: "image/png" };
  const second = { bytes: Buffer.from("b") };
  assert.deepEqual(
    resolveGeminiReferenceParts({
      imageMime: "image/jpeg",
      referenceImages: [first, second],
    }),
    {
      parts: [
        { inlineData: { mimeType: "image/png", data: "YQ==" } },
        { inlineData: { mimeType: "image/jpeg", data: "Yg==" } },
      ],
    }
  );
  assert.deepEqual(
    resolveGeminiReferenceParts({
      referenceImages: [first, { bytes: Buffer.alloc(0) }],
    }),
    { error: "Invalid reference image 2" }
  );
});
