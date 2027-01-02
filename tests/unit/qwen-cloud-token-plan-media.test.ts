import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-qwen-token-plan-media-"));

const { IMAGE_PROVIDERS, parseImageModel } = await import("../../open-sse/config/imageRegistry.ts");
const { VIDEO_PROVIDERS, parseVideoModel } = await import("../../open-sse/config/videoRegistry.ts");
const { resolveProviderServiceKinds } = await import("../../open-sse/config/mediaServiceKinds.ts");
const { handleImageGeneration } = await import("../../open-sse/handlers/imageGeneration.ts");
const { handleVideoGeneration } = await import("../../open-sse/handlers/videoGeneration.ts");
const { resolveAlibabaProviderMediaBaseUrl } =
  await import("../../src/shared/constants/alibabaProviderRegions.ts");

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function immediateTimeout(callback, _ms, ...args) {
  if (typeof callback === "function") callback(...args);
  return 0;
}

test("Qwen Cloud Token Plan registers its image and video models", () => {
  assert.deepEqual(
    IMAGE_PROVIDERS["qwen-cloud-token-plan"].models.map((model) => model.id),
    ["qwen-image-3.5", "qwen-image-3.0-pro"]
  );
  assert.deepEqual(
    VIDEO_PROVIDERS["qwen-cloud-token-plan"].models.map((model) => model.id),
    ["happywan", "wan3.0-video", "happyhorse-1.1-i2v", "happyhorse-1.1-t2v", "happyhorse-1.1-r2v"]
  );
  assert.deepEqual(parseImageModel("bcp/wan2.7-image-pro"), {
    provider: "qwen-cloud-token-plan",
    model: "wan2.7-image-pro",
  });
  assert.deepEqual(parseVideoModel("bcp/happyhorse-1.1-t2v"), {
    provider: "qwen-cloud-token-plan",
    model: "happyhorse-1.1-t2v",
  });
  // "stt" and "tts" come from the Qwen Audio 3.0 entries of the audio registries.
  assert.deepEqual(resolveProviderServiceKinds("qwen-cloud-token-plan", ["llm"]).sort(), [
    "image",
    "llm",
    "stt",
    "tts",
    "video",
  ]);
});

test("Qwen Cloud Token Plan media URLs follow the saved region", () => {
  assert.equal(
    resolveAlibabaProviderMediaBaseUrl("qwen-cloud-token-plan", { region: "global-sg" }),
    "https://token-plan.maas.qwencloudapi.com/api/v1"
  );
  assert.equal(
    resolveAlibabaProviderMediaBaseUrl("qwen-cloud-token-plan", {
      region: "china-beijing",
    }),
    "https://token-plan.maas.qianwenaiapi.com/api/v1"
  );
});

test("Wan image generation uses the Token Plan multimodal endpoint and normalizes URLs", async () => {
  const originalFetch = globalThis.fetch;
  let captured;

  globalThis.fetch = async (url, options = {}) => {
    captured = {
      url: String(url),
      headers: options.headers,
      body: JSON.parse(String(options.body || "{}")),
    };
    return jsonResponse({
      output: {
        choices: [
          {
            message: {
              content: [
                { image: "https://cdn.example.com/wan-1.png" },
                { image: "https://cdn.example.com/wan-2.png" },
              ],
            },
          },
        ],
      },
    });
  };

  try {
    const result = await handleImageGeneration({
      body: {
        model: "qwen-cloud-token-plan/wan2.7-image-pro",
        prompt: "A watercolor horse",
        size: "2048x2048",
        n: 2,
      },
      credentials: {
        apiKey: "token-plan-key",
        providerSpecificData: { region: "china-beijing" },
      },
      log: null,
    });

    assert.equal(
      captured.url,
      "https://token-plan.maas.qianwenaiapi.com/api/v1/services/aigc/multimodal-generation/generation"
    );
    assert.equal(captured.headers.Authorization, "Bearer token-plan-key");
    assert.equal(captured.body.model, "wan2.7-image-pro");
    assert.deepEqual(captured.body.input.messages[0].content, [{ text: "A watercolor horse" }]);
    assert.deepEqual(captured.body.parameters, { size: "2048*2048", n: 2 });
    assert.equal(result.success, true);
    assert.deepEqual(
      result.data.data.map((item) => item.url),
      ["https://cdn.example.com/wan-1.png", "https://cdn.example.com/wan-2.png"]
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

async function captureHappyHorseRequest(body) {
  const originalFetch = globalThis.fetch;
  const originalSetTimeout = globalThis.setTimeout;
  let captured;

  globalThis.setTimeout = immediateTimeout;
  globalThis.fetch = async (url, options = {}) => {
    const stringUrl = String(url);
    if (stringUrl.endsWith("/services/aigc/video-generation/video-synthesis")) {
      captured = {
        url: stringUrl,
        headers: options.headers,
        body: JSON.parse(String(options.body || "{}")),
      };
      return jsonResponse({ output: { task_id: "happyhorse-task", task_status: "PENDING" } });
    }
    if (stringUrl.endsWith("/tasks/happyhorse-task")) {
      return jsonResponse({
        output: {
          task_status: "SUCCEEDED",
          video_url: "https://cdn.example.com/happyhorse.mp4",
        },
      });
    }
    throw new Error(`Unexpected URL: ${stringUrl}`);
  };

  try {
    const result = await handleVideoGeneration({
      body,
      credentials: {
        apiKey: "token-plan-key",
        providerSpecificData: { region: "global-sg" },
      },
      log: null,
    });
    return { captured, result };
  } finally {
    globalThis.fetch = originalFetch;
    globalThis.setTimeout = originalSetTimeout;
  }
}

test("HappyHorse T2V uses resolution, ratio, and async Token Plan polling", async () => {
  const { captured, result } = await captureHappyHorseRequest({
    model: "qwen-cloud-token-plan/happyhorse-1.1-t2v",
    prompt: "A horse running through clouds",
    size: "1920x1080",
    duration: 8,
    watermark: false,
  });

  assert.equal(
    captured.url,
    "https://token-plan.maas.qwencloudapi.com/api/v1/services/aigc/video-generation/video-synthesis"
  );
  assert.deepEqual(captured.body.input, { prompt: "A horse running through clouds" });
  assert.deepEqual(captured.body.parameters, {
    resolution: "1080P",
    ratio: "16:9",
    duration: 8,
    watermark: false,
  });
  assert.equal(result.success, true);
  assert.equal(result.data.data[0].url, "https://cdn.example.com/happyhorse.mp4");
});

test("HappyHorse I2V maps an image URL to a first-frame media item", async () => {
  const { captured } = await captureHappyHorseRequest({
    model: "qwen-cloud-token-plan/happyhorse-1.1-i2v",
    prompt: "The horse starts running",
    image_url: "https://cdn.example.com/horse.png",
    resolution: "720p",
    aspect_ratio: "16:9",
    duration: 5,
  });

  assert.deepEqual(captured.body.input.media, [
    { type: "first_frame", url: "https://cdn.example.com/horse.png" },
  ]);
  assert.deepEqual(captured.body.parameters, {
    resolution: "720P",
    duration: 5,
  });
});

test("Wan 3.0 and HappyWan take text, frames or references in one format", async () => {
  const url = (name) => `https://cdn.example.com/${name}`;
  const request = (body) =>
    captureHappyHorseRequest({ model: "qwen-cloud-token-plan/wan3.0-video", ...body });

  const text = await request({ prompt: "A kitten runs", resolution: "480p", audio: false });
  assert.deepEqual(text.captured.body, {
    model: "wan3.0-video",
    input: { prompt: "A kitten runs" },
    parameters: { resolution: "480P", audio: false },
  });

  for (const field of ["image", "image_url"]) {
    const frame = await request({ [field]: url("first.png"), duration: 5 });
    assert.deepEqual(frame.captured.body.input, {
      media: [{ type: "first_frame", url: url("first.png") }],
    });
  }
  // An empty list, or one without an address, is not a reference.
  for (const empty of [{ media: [] }, { reference_images: [] }, { media: [{}] }]) {
    const frame = await request({ image_url: url("first.png"), ...empty });
    assert.deepEqual(
      frame.captured.body.input.media,
      [{ type: "first_frame", url: url("first.png") }],
      JSON.stringify(empty)
    );
  }
  const reference = await request({ prompt: "Image 1 waves", reference_images: [url("a.png")] });
  assert.deepEqual(reference.captured.body.input.media, [
    { type: "reference_image", url: url("a.png") },
  ]);

  const frames = [
    { type: "first_frame", url: url("first.png") },
    { type: "last_frame", url: url("last.png") },
  ];
  const both = await request({ prompt: "A pumpkin opens", media: frames });
  assert.deepEqual(both.captured.body.input.media, frames);

  // Upstream refuses frames next to references.
  const references = await captureHappyHorseRequest({
    model: "qwen-cloud-token-plan/happywan",
    prompt: "Image 1 sings in Video 1",
    image_url: url("singer.png"),
    video_url: url("stage.mp4"),
    audio_url: url("voice.mp3"),
    reference_task_type: "reference",
  });
  assert.deepEqual(references.captured.body, {
    model: "happywan",
    input: {
      prompt: "Image 1 sings in Video 1",
      media: [
        { type: "reference_image", url: url("singer.png") },
        { type: "reference_video", url: url("stage.mp4") },
        { type: "reference_audio", url: url("voice.mp3") },
      ],
    },
    parameters: { reference_task_type: "reference" },
  });

  const empty = await request({});
  assert.equal(empty.captured, undefined);
  assert.equal(empty.result.status, 400);
  assert.match(empty.result.error, /prompt or a media input is required/);
});

test("HappyHorse R2V maps reference images in order", async () => {
  const { captured } = await captureHappyHorseRequest({
    model: "qwen-cloud-token-plan/happyhorse-1.1-r2v",
    prompt: "[Image 1] rides beside [Image 2]",
    reference_images: ["https://cdn.example.com/horse.png", "https://cdn.example.com/rider.png"],
    ratio: "4:3",
    duration: 6,
  });

  assert.deepEqual(captured.body.input.media, [
    { type: "reference_image", url: "https://cdn.example.com/horse.png" },
    { type: "reference_image", url: "https://cdn.example.com/rider.png" },
  ]);
  assert.equal(captured.body.parameters.ratio, "4:3");
});

test("HappyHorse I2V and R2V reject missing image input before calling upstream", async () => {
  for (const model of ["happyhorse-1.1-i2v", "happyhorse-1.1-r2v"]) {
    const result = await handleVideoGeneration({
      body: {
        model: `qwen-cloud-token-plan/${model}`,
        prompt: "missing input",
      },
      credentials: { apiKey: "token-plan-key" },
      log: null,
    });

    assert.equal(result.success, false);
    assert.equal(result.status, 400);
    assert.match(result.error, /image input is required/i);
  }
});
