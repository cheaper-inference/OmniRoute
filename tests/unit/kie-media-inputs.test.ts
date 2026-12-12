import test, { after } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-kie-media-inputs-"));
process.env.DATA_DIR = dataDir;

const { handleImageGeneration } = await import("../../open-sse/handlers/imageGeneration.ts");
const { handleVideoGeneration } = await import("../../open-sse/handlers/videoGeneration.ts");
const { shutdownDbInstance } = await import("../../src/lib/db/core.ts");

after(async () => {
  await shutdownDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

const PNG_DATA_URL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==";

function json(body: unknown) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

function immediateTimeout(callback: unknown, _ms?: number, ...args: unknown[]) {
  if (typeof callback === "function") callback(...args);
  return 0;
}

interface Captured {
  create?: Record<string, unknown>;
  uploads: Array<Record<string, unknown>>;
}

async function capture(run: () => Promise<unknown>, resultUrl: string): Promise<Captured> {
  const originalFetch = globalThis.fetch;
  const originalSetTimeout = globalThis.setTimeout;
  const captured: Captured = { uploads: [] };
  globalThis.setTimeout = immediateTimeout as typeof globalThis.setTimeout;
  globalThis.fetch = (async (url: unknown, options: { body?: unknown } = {}) => {
    const u = String(url);
    if (u === "https://kieai.redpandaai.co/api/file-base64-upload") {
      const body = JSON.parse(String(options.body ?? "{}"));
      captured.uploads.push(body);
      return json({
        success: true,
        code: 200,
        data: { downloadUrl: `https://tempfile.redpandaai.co/x/${body.fileName}` },
      });
    }
    if (u.endsWith("/api/v1/jobs/createTask") || u.endsWith("/api/v1/flux/kontext/generate")) {
      captured.create = JSON.parse(String(options.body ?? "{}"));
      return json({ code: 200, data: { taskId: "kie-task" } });
    }
    if (u.includes("/api/v1/jobs/recordInfo") || u.includes("/flux/kontext/record-info")) {
      return json({
        code: 200,
        data: { state: "success", resultJson: JSON.stringify({ resultUrls: [resultUrl] }) },
      });
    }
    throw new Error(`Unexpected URL: ${u}`);
  }) as typeof globalThis.fetch;
  try {
    await run();
    return captured;
  } finally {
    globalThis.fetch = originalFetch;
    globalThis.setTimeout = originalSetTimeout;
  }
}

const image = (body: Record<string, unknown>) =>
  capture(
    () =>
      handleImageGeneration({
        body: { prompt: "keep the face", size: "1024x1024", n: 1, ...body },
        credentials: { apiKey: "kie-test-key" },
        log: null,
      }),
    "https://cdn.example.com/out.png"
  );

const video = (body: Record<string, unknown>) =>
  capture(
    () =>
      handleVideoGeneration({
        body: { prompt: "idle loop", ...body },
        credentials: { apiKey: "kie-test-key" },
        log: null,
      }),
    "https://cdn.example.com/out.mp4"
  );

const SRC = "https://cdn.example.com/source.png";

test("Seedream 4.5 Edit sends input.image_urls (docs.kie.ai/market/seedream/4-5-edit)", async () => {
  const { create } = await image({ model: "kie/seedream/4.5-edit", image_url: SRC });
  const input = create?.input as Record<string, unknown>;
  assert.deepEqual(input.image_urls, [SRC]);
  assert.equal("image_url" in input, false);
});

test("Nano Banana 2 sends input.image_input", async () => {
  const { create } = await image({
    model: "kie/google-imagen/nano-banana-2",
    image_urls: [SRC, "https://cdn.example.com/b.png"],
  });
  assert.equal(create?.model, "nano-banana-2");
  assert.deepEqual((create?.input as Record<string, unknown>).image_input, [
    SRC,
    "https://cdn.example.com/b.png",
  ]);
});

test("GPT Image 2 I2I and Flux 2 send input.input_urls", async () => {
  for (const model of ["kie/gpt/gpt-image-2-image-to-image", "kie/flux/2-pro-image-to-image"]) {
    const { create } = await image({ model, image: SRC });
    assert.deepEqual((create?.input as Record<string, unknown>).input_urls, [SRC], model);
  }
});

test("Ideogram v3 Edit sends image_url and mask_url strings", async () => {
  const { create } = await image({
    model: "kie/ideogram/v3-edit",
    image_url: SRC,
    mask_url: "https://cdn.example.com/mask.png",
  });
  const input = create?.input as Record<string, unknown>;
  assert.equal(input.image_url, SRC);
  assert.equal(input.mask_url, "https://cdn.example.com/mask.png");
});

test("Qwen2 Edit sends its documented array under image_url, capped at 3", async () => {
  const urls = [1, 2, 3, 4].map((n) => `https://cdn.example.com/${n}.png`);
  const { create } = await image({ model: "kie/qwen2/image-edit", image_urls: urls });
  assert.deepEqual((create?.input as Record<string, unknown>).image_url, urls.slice(0, 3));
});

test("text-to-image models get no source-picture field", async () => {
  const { create } = await image({ model: "kie/seedream/4.5-text-to-image", image_url: SRC });
  const input = create?.input as Record<string, unknown>;
  assert.equal("image_url" in input || "image_urls" in input, false);
});

test("edit bytes and data URLs are uploaded to KIE first", async () => {
  const { create, uploads } = await image({
    model: "kie/seedream/4.5-edit",
    referenceImages: [{ bytes: Buffer.from("png-bytes"), mime: "image/png" }],
  });
  assert.equal(uploads.length, 1);
  assert.match(String(uploads[0].base64Data), /^data:image\/png;base64,/);
  const sent = (create?.input as Record<string, unknown>).image_urls as string[];
  assert.match(sent[0], /^https:\/\/tempfile\.redpandaai\.co\/x\/omniroute-.*\.png$/);
});

test("Flux Kontext uploads a data URL before sending inputImage", async () => {
  const { create, uploads } = await image({ model: "kie/flux/kontext", image: PNG_DATA_URL });
  assert.equal(uploads.length, 1);
  assert.match(String(create?.inputImage), /^https:\/\/tempfile\.redpandaai\.co\//);
});

test("caller input object passes documented options through", async () => {
  const { create } = await image({
    model: "kie/google-imagen/nano-banana-edit",
    image_url: SRC,
    input: { image_size: "9:16" },
  });
  const input = create?.input as Record<string, unknown>;
  assert.equal(input.image_size, "9:16");
  assert.deepEqual(input.image_urls, [SRC]);
});

test("Grok Imagine I2V forwards the start frame as input.image_urls", async () => {
  const { create } = await video({ model: "kie/grok-imagine/image-to-video", image_url: SRC });
  assert.deepEqual((create?.input as Record<string, unknown>).image_urls, [SRC]);
});

test("Hailuo 2.3 Pro I2V sends input.image_url (string)", async () => {
  const { create } = await video({ model: "kie/hailuo/2-3-image-to-video-pro", image: SRC });
  assert.equal((create?.input as Record<string, unknown>).image_url, SRC);
});

test("Wan 2.7 I2V sends first/last frame and driving audio in its own fields", async () => {
  const { create } = await video({
    model: "kie/wan/2-7-image-to-video",
    image_urls: [SRC, "https://cdn.example.com/last.png"],
    audio_url: "https://cdn.example.com/voice.mp3",
  });
  const input = create?.input as Record<string, unknown>;
  assert.equal(input.first_frame_url, SRC);
  assert.equal(input.last_frame_url, "https://cdn.example.com/last.png");
  assert.equal(input.driving_audio_url, "https://cdn.example.com/voice.mp3");
  assert.equal("image_urls" in input, false);
});

test("Seedance 2 sends first_frame_url and reference videos", async () => {
  const { create } = await video({
    model: "kie/bytedance/seedance-2",
    image_url: SRC,
    video_url: "https://cdn.example.com/ref.mp4",
  });
  const input = create?.input as Record<string, unknown>;
  assert.equal(input.first_frame_url, SRC);
  assert.deepEqual(input.reference_video_urls, ["https://cdn.example.com/ref.mp4"]);
});

test("Kling 3.0 puts an explicit last frame after the first frame in image_urls", async () => {
  const { create } = await video({
    model: "kie/kling-3.0/video",
    image_url: SRC,
    last_frame_url: "https://cdn.example.com/last.png",
  });
  assert.deepEqual((create?.input as Record<string, unknown>).image_urls, [
    SRC,
    "https://cdn.example.com/last.png",
  ]);
});

test("Veo 3.1 uses KIE's veo-3-1 model with the tier in input.model", async () => {
  const { create } = await video({ model: "kie/veo/veo-3-1-fast", image_url: SRC, duration: 8 });
  const input = create?.input as Record<string, unknown>;
  assert.equal(create?.model, "veo-3-1");
  assert.equal(input.model, "veo3_fast");
  assert.equal(input.duration, 8);
  assert.equal(input.generation_type, "FIRST_AND_LAST_FRAMES_2_VIDEO");
  assert.deepEqual(input.image_urls, [SRC]);
  assert.equal("sound" in input, false);
});

test("Grok Imagine T2V sends only the options its docs list", async () => {
  const { create } = await video({ model: "kie/grok-imagine/text-to-video", duration: 6 });
  assert.deepEqual(create, {
    model: "grok-imagine/text-to-video",
    input: { prompt: "idle loop", duration: 6 },
  });
});

test("Wan 2.7 I2V gets an integer duration and no aspect_ratio or sound", async () => {
  const { create } = await video({
    model: "kie/wan/2-7-image-to-video",
    image_url: SRC,
    duration: "6",
    aspect_ratio: "9:16",
    sound: true,
  });
  const input = create?.input as Record<string, unknown>;
  assert.equal(input.duration, 6);
  assert.equal("aspect_ratio" in input || "ratio" in input || "sound" in input, false);
});

test("Wan 2.7 T2V names its aspect field ratio", async () => {
  const { create } = await video({ model: "kie/wan/2-7-text-to-video", aspect_ratio: "9:16" });
  assert.equal((create?.input as Record<string, unknown>).ratio, "9:16");
});

test("Kling 3.0 always sends its required mode, multi_shots, sound and duration", async () => {
  const { create } = await video({ model: "kie/kling-3.0/video", image_url: SRC });
  const input = create?.input as Record<string, unknown>;
  assert.equal(input.mode, "std");
  assert.equal(input.multi_shots, false);
  assert.equal(input.sound, false);
  assert.equal(input.duration, "5");
});

test("caller input overrides documented defaults", async () => {
  const { create } = await video({
    model: "kie/kling-3.0/video",
    image_url: SRC,
    input: { mode: "pro" },
  });
  assert.equal((create?.input as Record<string, unknown>).mode, "pro");
});

test("Seedance 2 maps sound to generate_audio", async () => {
  const { create } = await video({ model: "kie/bytedance/seedance-2", sound: false });
  assert.equal((create?.input as Record<string, unknown>).generate_audio, false);
});

test("models without a documented option contract keep the original payload", async () => {
  const { create } = await video({ model: "kie/sora-2-text-to-video" });
  assert.deepEqual(create, {
    model: "sora-2-text-to-video",
    input: { prompt: "idle loop", duration: "5", aspect_ratio: "16:9", sound: false },
  });
});
