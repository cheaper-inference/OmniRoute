import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import type { UpscaleHandlerResult } from "../../open-sse/handlers/imageUpscale/shared.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "stability-upscale-corrupt-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { handleStabilityImageUpscale } =
  await import("../../open-sse/handlers/imageUpscale/stability.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** Complete 1x1 PNG (signature, IHDR, IDAT, IEND). */
const PNG_1X1 = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64"
);
/** Complete 1x1 JPEG (SOI through EOI, with a SOF frame). */
const JPEG_1X1 = Buffer.from(
  "/9j/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAL/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAQP/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCQAo//2Q==",
  "base64"
);
/** Complete 1x1 lossless WebP (RIFF size matches the file, one VP8L chunk). */
const WEBP_1X1 = Buffer.from("UklGRhwAAABXRUJQVlA4TA8AAAAvAAAAAAfQ/4j+ByKi/wEA", "base64");
const PNG_DATA_URL = `data:image/png;base64,${PNG_1X1.toString("base64")}`;
/** JFIF header only: SOI plus a short APP0, no SOF and no EOI. */
const JPEG_HEAD = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0]);

const json = (payload: unknown) =>
  new Response(JSON.stringify(payload), {
    status: 200,
    headers: { "content-type": "application/json" },
  });

async function upscale(
  finalBody: unknown,
  options?: { outputFormat?: string; responseFormat?: string }
): Promise<UpscaleHandlerResult> {
  const fetchImpl = (async () => json(finalBody)) as unknown as typeof fetch;
  return handleStabilityImageUpscale({
    model: "fast",
    provider: "stability-ai",
    providerConfig: { baseUrl: "https://api.stability.ai" },
    body: {
      image: PNG_DATA_URL,
      response_format: options?.responseFormat ?? "b64_json",
      ...(options?.outputFormat ? { output_format: options.outputFormat } : {}),
    },
    credentials: { apiKey: "test-key" },
    fetchImpl,
  });
}

function imageUrl(result: UpscaleHandlerResult): string {
  const data = result.data as { data?: Array<{ url?: string }> } | undefined;
  return String(data?.data?.[0]?.url ?? "");
}

function assertRejected(result: UpscaleHandlerResult) {
  assert.equal(result.success, false);
  assert.equal(result.status, 502);
  assert.equal(result.error, "Stability AI upscale returned an image that is not valid");
}

test("a valid base64 PNG is a success", async () => {
  const result = await upscale({ finish_reason: "SUCCESS", image: PNG_1X1.toString("base64") });
  assert.equal(result.success, true);
});

test("a valid base64 JPEG is a success when jpeg was requested", async () => {
  const result = await upscale(
    { finish_reason: "SUCCESS", image: JPEG_1X1.toString("base64") },
    { outputFormat: "jpeg", responseFormat: "url" }
  );
  assert.equal(result.success, true);
  assert.match(imageUrl(result), /^data:image\/jpeg;base64,/);
});

test("an image string that is not base64 is a 502, not a success", async () => {
  const result = await upscale({ finish_reason: "SUCCESS", image: "!!!not-base64!!!" });
  assertRejected(result);
});

test("base64 that decodes to bytes of no image format is a 502, not a success", async () => {
  const result = await upscale({
    finish_reason: "SUCCESS",
    image: Buffer.from("this is not an image at all").toString("base64"),
  });
  assertRejected(result);
});

test("unpadded base64 of a complete PNG is a success", async () => {
  const unpadded = PNG_1X1.toString("base64").replace(/=+$/, "");
  const result = await upscale({ finish_reason: "SUCCESS", image: unpadded });
  assert.equal(result.success, true);
});

test("ASCII space, tab, CR and LF inside base64 are ignored", async () => {
  const raw = PNG_1X1.toString("base64");
  const wrapped = `  ${raw.slice(0, 16)}\r\n\t${raw.slice(16)}  `;
  const result = await upscale({ finish_reason: "SUCCESS", image: wrapped });
  assert.equal(result.success, true);
});

test("whitespace between the padding characters of a complete group is ignored", async () => {
  const unpadded = PNG_1X1.toString("base64").replace(/=+$/, "");
  const result = await upscale({ finish_reason: "SUCCESS", image: `${unpadded}=\n=` });
  assert.equal(result.success, true);
});

test("a single padding character that does not finish the last group is a 502", async () => {
  const onePad = PNG_1X1.toString("base64").slice(0, -1);
  const result = await upscale({ finish_reason: "SUCCESS", image: onePad });
  assertRejected(result);
});

test("base64 whose data length modulo 4 is 1 is a 502", async () => {
  const broken = PNG_1X1.toString("base64").replace(/=+$/, "").slice(0, -1);
  assert.equal(broken.length % 4, 1);
  const result = await upscale({ finish_reason: "SUCCESS", image: broken });
  assertRejected(result);
});

test("a Unicode space inside base64 is a 502", async () => {
  const raw = PNG_1X1.toString("base64");
  const result = await upscale({
    finish_reason: "SUCCESS",
    image: `${raw.slice(0, 8)}\u00a0${raw.slice(8)}`,
  });
  assertRejected(result);
});

test("alphabet characters after the padding are a 502", async () => {
  const result = await upscale({
    finish_reason: "SUCCESS",
    image: `${PNG_1X1.toString("base64")}A`,
  });
  assertRejected(result);
});

test("a PNG signature without the rest of the container is a 502", async () => {
  const signature = PNG_1X1.subarray(0, 8);
  const result = await upscale({ finish_reason: "SUCCESS", image: signature.toString("base64") });
  assertRejected(result);
});

test("half of a PNG signature padded out to eight bytes is a 502", async () => {
  const half = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0, 0, 0, 0]);
  const result = await upscale({ finish_reason: "SUCCESS", image: half.toString("base64") });
  assertRejected(result);
});

test("a JPEG header without a frame is a 502 when jpeg was requested", async () => {
  const result = await upscale(
    { finish_reason: "SUCCESS", image: JPEG_HEAD.toString("base64") },
    { outputFormat: "jpeg" }
  );
  assertRejected(result);
});

test("a complete WebP is a success and the url mime is image/webp", async () => {
  const result = await upscale(
    { finish_reason: "SUCCESS", image: WEBP_1X1.toString("base64") },
    { outputFormat: "webp", responseFormat: "url" }
  );
  assert.equal(result.success, true);
  assert.ok(imageUrl(result).startsWith(`data:image/webp;base64,${WEBP_1X1.toString("base64")}`));
});

test("a WebP RIFF prefix without a complete chunk is a 502", async () => {
  const prefix = WEBP_1X1.subarray(0, 16);
  const result = await upscale(
    { finish_reason: "SUCCESS", image: prefix.toString("base64") },
    { outputFormat: "webp" }
  );
  assertRejected(result);
});

test("a complete PNG is a 502 when jpeg was requested", async () => {
  const result = await upscale(
    { finish_reason: "SUCCESS", image: PNG_1X1.toString("base64") },
    { outputFormat: "jpeg", responseFormat: "url" }
  );
  assertRejected(result);
});

test("a complete JPEG is a 502 when webp was requested", async () => {
  const result = await upscale(
    { finish_reason: "SUCCESS", image: JPEG_1X1.toString("base64") },
    { outputFormat: "webp", responseFormat: "url" }
  );
  assertRejected(result);
});

test("a complete WebP is a 502 when png was requested", async () => {
  const result = await upscale(
    { finish_reason: "SUCCESS", image: WEBP_1X1.toString("base64") },
    { outputFormat: "png", responseFormat: "url" }
  );
  assertRejected(result);
});

/** Complete 2x2 progressive JPEG: several SOS scans with DHT segments between them. */
const JPEG_PROGRESSIVE_2X2 = Buffer.from(
  "/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wgARCAACAAIDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAX/xAAUAQEAAAAAAAAAAAAAAAAAAAAF/9oADAMBAAIQAxAAAAGOEzv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oACAEBAAEFAn//xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oACAEDAQE/AX//xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oACAECAQE/AX//xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oACAEBAAY/An//xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oACAEBAAE/IX//2gAMAwEAAgADAAAAEPv/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oACAEDAQE/EH//xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oACAECAQE/EH//xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oACAEBAAE/EH//2Q==",
  "base64"
);

test("a complete progressive JPEG is a success when jpeg was requested", async () => {
  const result = await upscale(
    { finish_reason: "SUCCESS", image: JPEG_PROGRESSIVE_2X2.toString("base64") },
    { outputFormat: "jpeg", responseFormat: "url" }
  );
  assert.equal(result.success, true, String(result.error));
  assert.match(imageUrl(result), /^data:image\/jpeg;base64,/);
});

test("a progressive JPEG cut before its last scan ends is rejected", async () => {
  const cut = JPEG_PROGRESSIVE_2X2.subarray(0, JPEG_PROGRESSIVE_2X2.length - 12);
  assertRejected(
    await upscale(
      { finish_reason: "SUCCESS", image: cut.toString("base64") },
      { outputFormat: "jpeg" }
    )
  );
});

test("conservative upscale sends trimmed multipart fields and keeps a zero seed", async () => {
  let fields: [string, string][] = [];
  const result = await handleStabilityImageUpscale({
    model: "conservative",
    provider: "stability-ai",
    providerConfig: { baseUrl: "https://example.invalid" },
    credentials: { apiKey: "test-key" },
    body: {
      image: PNG_DATA_URL,
      prompt: "  subject ",
      negative_prompt: " blur ",
      creativity: "50%",
      seed: 0,
      style_preset: " vivid ",
    },
    fetchImpl: (async (_url, init) => {
      const data = init?.body as FormData;
      fields = Array.from(
        data.entries(),
        ([key, value]) => [key, typeof value === "string" ? value : value.type] as [string, string]
      );
      return json({ image: PNG_1X1.toString("base64"), seed: 0 });
    }) as typeof fetch,
  });
  assert.equal(result.success, true);
  assert.deepEqual(fields, [
    ["image", "image/png"],
    ["output_format", "png"],
    ["prompt", "subject"],
    ["negative_prompt", "blur"],
    ["creativity", "0.35"],
    ["seed", "0"],
    ["style_preset", "vivid"],
  ]);
});

test("filtered results take precedence over a malformed image", async () => {
  const result = await upscale({ finish_reason: "content_filtered", image: "bad" });
  assert.equal(result.status, 400);
  assert.equal(result.error, "Stability AI filtered the upscale result (CONTENT_FILTERED)");
});
