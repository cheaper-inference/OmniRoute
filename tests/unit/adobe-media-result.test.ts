import assert from "node:assert/strict";
import test from "node:test";

import { extractAdobeMediaUrl } from "../../open-sse/services/adobeFireflyResponses.ts";

test("extractAdobeMediaUrl prefers the requested first output over earlier nested links", () => {
  const body = {
    preview: "https://example.test/preview.mp4",
    outputs: [
      {
        image: { presignedUrl: "https://example.test/still" },
        video: { presignedUrl: "https://example.test/movie" },
      },
    ],
  };
  assert.equal(extractAdobeMediaUrl(body, "video"), "https://example.test/movie");
  assert.equal(extractAdobeMediaUrl(body, "image"), "https://example.test/still");
});

test("extractAdobeMediaUrl falls back when the first output is malformed", () => {
  const body = { outputs: [null, { src: "https://example.test/second.webp" }] };
  assert.equal(extractAdobeMediaUrl(body, "image"), "https://example.test/second.webp");
  assert.equal(extractAdobeMediaUrl(body, "video"), null);
});
