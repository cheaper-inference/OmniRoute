import test from "node:test";
import assert from "node:assert/strict";
import dns from "node:dns";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-fal-images-"));

const lookup = test.mock.method(
  dns.promises,
  "lookup",
  async (_hostname: string, options?: number | dns.LookupOptions) => {
    const record = { address: "203.0.113.1", family: 4 };
    return typeof options === "object" && options?.all ? [record] : record;
  }
);
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
test.after(() => {
  lookup.mock.restore();
  resetDbInstance();
});

const { handleFalAIImageEdit } =
  await import("../../open-sse/handlers/imageGeneration/providers/fal.ts");

function isUnknownArray(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

test("handleFalAIImageEdit forwards multiple references to the Fal edit endpoint", async () => {
  const originalFetch = globalThis.fetch;
  let captured: { headers?: HeadersInit; body: unknown } | undefined;
  globalThis.fetch = async (url: Parameters<typeof fetch>[0], options: RequestInit = {}) => {
    const stringUrl = String(url);
    if (stringUrl === "https://fal.run/fal-ai/flux-2-flex/edit") {
      captured = {
        headers: options.headers,
        body: JSON.parse(String(options.body || "{}")),
      };
      return new Response(JSON.stringify({ images: [{ url: "data:image/png;base64,CAkK" }] }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }
    throw new Error(`Unexpected URL: ${stringUrl}`);
  };

  try {
    const result: unknown = await handleFalAIImageEdit({
      model: "fal-ai/flux-2-flex",
      provider: "fal-ai",
      providerConfig: { baseUrl: "https://fal.run" },
      body: { prompt: "make the dog match the reference" },
      images: [
        { bytes: Buffer.from([1, 2, 3]), mime: "image/png" },
        { bytes: Buffer.from([4, 5, 6]), mime: "image/jpeg" },
      ],
      credentials: { apiKey: "fal-key" },
      log: null,
    });

    assert.ok(result && typeof result === "object" && "success" in result);
    assert.equal(result.success, true);
    assert.ok(captured);
    assert.ok(
      captured.headers && !Array.isArray(captured.headers) && !(captured.headers instanceof Headers)
    );
    assert.ok(
      captured.body &&
        typeof captured.body === "object" &&
        "image_urls" in captured.body &&
        "prompt" in captured.body
    );
    assert.equal(captured.headers.Authorization, "Key fal-key");
    assert.deepEqual(captured.body.image_urls, [
      "data:image/png;base64,AQID",
      "data:image/jpeg;base64,BAUG",
    ]);
    assert.equal(captured.body.prompt, "make the dog match the reference");
    assert.ok(
      "data" in result && result.data && typeof result.data === "object" && "data" in result.data
    );
    const images = result.data.data;
    assert.ok(isUnknownArray(images));
    const image = images[0];
    assert.ok(image && typeof image === "object" && "b64_json" in image);
    assert.equal(image.b64_json, "CAkK");
  } finally {
    globalThis.fetch = originalFetch;
  }
});
