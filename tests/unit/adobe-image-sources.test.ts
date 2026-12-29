import assert from "node:assert/strict";
import test from "node:test";

import { extractAdobeSourceImageSources } from "../../open-sse/services/adobeFireflyUpload.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

test("extractAdobeSourceImageSources deduplicates nested inputs before limiting chat parts", () => {
  const body = {
    image_url: " first ",
    provider_options: { image_url: [{ url: "first" }, { image_url: { url: "second" } }] },
    images: [["null", "undefined"], { b64_json: "YQ==" }, { image_url: {}, base64: "ignored" }],
    messages: [
      {
        content: [
          { type: "text", url: "ignored" },
          { type: "image_url", image_url: { url: "fourth" } },
          { type: "image", image: "fifth" },
        ],
      },
    ],
  };
  assert.deepEqual(extractAdobeSourceImageSources(body), [
    "first",
    "second",
    "data:image/png;base64,YQ==",
    "fourth",
  ]);
});
