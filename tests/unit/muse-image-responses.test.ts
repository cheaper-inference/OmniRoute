import assert from "node:assert/strict";
import { test } from "node:test";

import { handleMuseImageGeneration } from "../../open-sse/handlers/imageGeneration/providers/museImage.ts";

function generate(payload: unknown, status = 200, image?: string) {
  return handleMuseImageGeneration({
    model: "fixture",
    provider: "muse",
    body: { prompt: "sample", response_format: "url", image },
    credentials: { apiKey: "fixture" },
    deps: {
      fetchWithTimeout: async () => Response.json(payload, { status }),
      fetchRemoteImage: async () => Promise.reject("unavailable"),
      saveCallLog: async () => undefined,
      isTimeoutError: () => false,
    },
  });
}

test("mixed image entries keep valid fields in upstream order", async () => {
  const url = "https://example.invalid/sample.png";
  const data = [null, 8, [], { url: 1 }, "YQ==", url, { b64_json: "Yg==", revised_prompt: "new" }];
  assert.deepEqual(await generate({ created: 123, data }), {
    success: true,
    data: {
      created: 123,
      data: [{ b64_json: "YQ==" }, { url }, { b64_json: "Yg==", revised_prompt: "new" }],
    },
  });
});

test("non-array image data yields the empty result error", async () => {
  assert.deepEqual(await generate({ data: { url: "ignored" } }), {
    success: false,
    status: 502,
    error: "No images returned from Muse Image",
  });
});

test("nested error messages preserve the upstream status", async () => {
  assert.deepEqual(await generate({ error: { message: "busy" } }, 429), {
    success: false,
    status: 429,
    error: "busy",
  });
});

test("non-Error reference failures become a client error", async () => {
  assert.deepEqual(await generate({}, 200, "https://example.invalid/input.png"), {
    success: false,
    status: 400,
    error: "Reference image could not be loaded: unavailable",
  });
});
