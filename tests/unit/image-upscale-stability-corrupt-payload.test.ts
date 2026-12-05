import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "stability-upscale-corrupt-"));

const { handleStabilityImageUpscale } =
  await import("../../open-sse/handlers/imageUpscale/stability.ts");

const PNG_1X1 = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64"
);
const PNG_DATA_URL = `data:image/png;base64,${PNG_1X1.toString("base64")}`;
const JPEG_HEAD = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0]);

const json = (payload: unknown) =>
  new Response(JSON.stringify(payload), {
    status: 200,
    headers: { "content-type": "application/json" },
  });

async function upscale(finalBody: unknown, outputFormat?: string) {
  return handleStabilityImageUpscale({
    model: "fast",
    provider: "stability-ai",
    providerConfig: { baseUrl: "https://api.stability.ai" },
    body: {
      image: PNG_DATA_URL,
      response_format: "b64_json",
      ...(outputFormat ? { output_format: outputFormat } : {}),
    },
    credentials: { apiKey: "test-key" },
    fetchImpl: (async () => json(finalBody)) as unknown as typeof fetch,
  } as unknown as Parameters<typeof handleStabilityImageUpscale>[0]);
}

test("a valid base64 PNG is a success", async () => {
  const result = await upscale({ finish_reason: "SUCCESS", image: PNG_1X1.toString("base64") });
  assert.equal(result.success, true);
});

test("a valid base64 JPEG is a success when jpeg was requested", async () => {
  const result = await upscale(
    { finish_reason: "SUCCESS", image: JPEG_HEAD.toString("base64") },
    "jpeg"
  );
  assert.equal(result.success, true);
});

test("an image string that is not base64 is a 502, not a success", async () => {
  const result = await upscale({ finish_reason: "SUCCESS", image: "!!!not-base64!!!" });
  assert.equal(result.success, false);
  assert.equal((result as { status?: number }).status, 502);
});

test("base64 that decodes to bytes of no image format is a 502, not a success", async () => {
  const result = await upscale({
    finish_reason: "SUCCESS",
    image: Buffer.from("this is not an image at all").toString("base64"),
  });
  assert.equal(result.success, false);
  assert.equal((result as { status?: number }).status, 502);
});
