import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// mediaStore resolves its directory from DATA_DIR at load time, so point it at a
// throwaway dir before any project module is imported (direct single-file runs
// skip the tests/_setup/isolateDataDir.ts preload).
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-yir-provider-"));
process.env.DATA_DIR = dataDir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const { getVideoJobPreset, handleVideoJobGeneration } =
  await import("../../open-sse/handlers/videoGeneration/job.ts");
const { handleImageGeneration } = await import("../../open-sse/handlers/imageGeneration.ts");
const { createMediaSink, readMediaFile } = await import("../../src/lib/media/mediaStore.ts");
const { getVideoProvider, parseVideoModel } =
  await import("../../open-sse/config/videoRegistry.ts");
const { IMAGE_PROVIDERS } = await import("../../open-sse/config/imageRegistryData.ts");
const { parseImageModel } = await import("../../open-sse/config/imageRegistry.ts");
const { getRegistryMediaKinds } = await import("../../open-sse/config/mediaServiceKinds.ts");
const { APIKEY_PROVIDERS_SPECIALTY } =
  await import("../../src/shared/constants/providers/apikey/specialty-media.ts");
const { IMAGE_ONLY_PROVIDER_IDS, VIDEO_PROVIDER_IDS } =
  await import("../../src/shared/constants/providers.ts");
const { APP_CONFIG } = await import("../../src/shared/constants/appConfig.ts");
const CLIENT_UA = `OmniRoute/${APP_CONFIG.version}`;

const GATEWAY = "https://gateway.yir.ai/openai/v1";
const API_KEY = "yir_sk_test";

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

test("yir has an API-key catalog entry in the specialty-media family", () => {
  const entry = APIKEY_PROVIDERS_SPECIALTY.yir;
  assert.ok(entry, "yir catalog entry should exist");
  assert.equal(entry.id, "yir");
  assert.equal(entry.alias, "yir");
  assert.equal(entry.website, "https://yir.ai");
  // Media kinds come from the registries, not from a hand-kept list.
  assert.deepEqual(entry.serviceKinds, []);
  assert.ok(IMAGE_ONLY_PROVIDER_IDS.has("yir"));
  assert.ok(VIDEO_PROVIDER_IDS.has("yir"));
  assert.deepEqual(getRegistryMediaKinds("yir").sort(), ["image", "video"]);
});

test("yir image and video entries target the OpenAI-compatible gateway with bearer auth", () => {
  const image = IMAGE_PROVIDERS.yir;
  const video = getVideoProvider("yir");
  assert.ok(video);
  assert.equal(image.baseUrl, `${GATEWAY}/images/generations`);
  assert.equal(video.baseUrl, `${GATEWAY}/videos`);
  for (const entry of [image, video]) {
    assert.equal(entry.id, "yir");
    assert.equal(entry.authType, "apikey");
    assert.equal(entry.authHeader, "bearer");
    // Yir catalog ids are vendor-prefixed (openai/gpt-image-2, google/veo-3.1-…).
    for (const model of entry.models) assert.match(model.id, /^[a-z0-9-]+\/[a-z0-9.-]+$/);
  }
  assert.equal(image.format, "openai");
  assert.equal(video.format, "yir-video-job");
  assert.ok(getVideoJobPreset("yir-video-job"), "video format must resolve to a job preset");
});

test("yir/<vendor>/<model> resolves to Yir with the vendor-prefixed id intact", () => {
  assert.deepEqual(parseImageModel("yir/openai/gpt-image-2"), {
    provider: "yir",
    model: "openai/gpt-image-2",
  });
  assert.deepEqual(parseVideoModel("yir/google/veo-3.1-fast-generate-001"), {
    provider: "yir",
    model: "google/veo-3.1-fast-generate-001",
  });
  // A vendor-prefixed id without the yir/ prefix stays with that vendor's own provider.
  assert.equal(parseImageModel("openai/gpt-image-2").provider, "openai");
});

test("yir image generation sends the catalog id and parses a response after keep-alive newlines", async () => {
  const originalFetch = globalThis.fetch;
  const calls: Array<{
    url: string;
    auth: string | null;
    ua: string | null;
    body: Record<string, unknown>;
  }> = [];
  globalThis.fetch = async (input, init) => {
    const headers = new Headers(init?.headers);
    calls.push({
      url: String(input),
      auth: headers.get("authorization"),
      ua: headers.get("user-agent"),
      body: JSON.parse(String(init?.body ?? "{}")),
    });
    // The gateway holds the connection open with a newline every 10 s until the image is ready.
    return new Response(
      `\n\n${JSON.stringify({ created: 1, data: [{ url: "https://cdn.example/out.png" }] })}`,
      { status: 200, headers: { "content-type": "application/json" } }
    );
  };

  try {
    const result = await handleImageGeneration({
      body: { model: "yir/openai/gpt-image-2", prompt: "a paper boat", size: "1024x1024", n: 1 },
      credentials: { apiKey: API_KEY },
      log: null,
    });
    assert.equal(result.success, true);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, `${GATEWAY}/images/generations`);
    assert.equal(calls[0].auth, `Bearer ${API_KEY}`);
    assert.equal(calls[0].ua, CLIENT_UA);
    assert.equal(calls[0].body.model, "openai/gpt-image-2");
    assert.equal(calls[0].body.size, "1024x1024");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("yir video preset submits, polls and downloads the key-gated /content result", async () => {
  const originalFetch = globalThis.fetch;
  const calls: Array<{
    url: string;
    method: string;
    body: string;
    auth: string | null;
    ua: string | null;
  }> = [];
  const videoBytes = new Uint8Array([0, 0, 0, 24, 102, 116, 121, 112, 109, 112, 52, 50]);
  let polls = 0;
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    const method = String(init?.method ?? "GET");
    const headers = new Headers(init?.headers);
    calls.push({
      url,
      method,
      body: String(init?.body ?? ""),
      auth: headers.get("authorization"),
      ua: headers.get("user-agent"),
    });
    if (method === "POST") {
      return jsonResponse({ id: "123", object: "video", status: "queued", progress: 0 });
    }
    if (url.endsWith("/content")) {
      return new Response(videoBytes, { status: 200, headers: { "content-type": "video/mp4" } });
    }
    polls += 1;
    return jsonResponse({
      id: "123",
      object: "video",
      status: polls === 1 ? "in_progress" : "completed",
      progress: polls === 1 ? 50 : 100,
    });
  };

  try {
    const result = await handleVideoJobGeneration({
      model: "google/veo-3.1-fast-generate-001",
      presetName: "yir-video-job",
      body: {
        prompt: "a paper boat",
        duration: 4,
        size: "1280x720",
        input_reference: { image_url: "https://cdn.example/first.png" },
      },
      credentials: { apiKey: API_KEY },
      pollIntervalMs: 1,
      mediaSink: createMediaSink({ origin: "https://gw.example", ownerId: null }),
    });

    assert.equal(result.success, true);
    const payload = (result.data as { data: Array<{ url?: string; format: string }> }).data;
    assert.equal(payload.length, 1);
    assert.equal(payload[0].format, "mp4");
    assert.equal(readMediaFile(payload[0].url!.split("/").pop()!)?.length, videoBytes.length);

    assert.deepEqual(
      calls.map((c) => `${c.method} ${c.url}`),
      [
        `POST ${GATEWAY}/videos`,
        `GET ${GATEWAY}/videos/123`,
        `GET ${GATEWAY}/videos/123`,
        `GET ${GATEWAY}/videos/123/content`,
      ]
    );
    for (const call of calls) {
      assert.equal(call.auth, `Bearer ${API_KEY}`);
      assert.equal(call.ua, CLIENT_UA);
    }

    // `seconds` is a string in the Sora contract; size and the first frame pass through.
    const submitBody = JSON.parse(calls[0].body);
    assert.equal(submitBody.model, "google/veo-3.1-fast-generate-001");
    assert.equal(submitBody.seconds, "4");
    assert.equal(submitBody.duration, undefined);
    assert.equal(submitBody.size, "1280x720");
    assert.deepEqual(submitBody.input_reference, { image_url: "https://cdn.example/first.png" });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("yir video preset reports a failed job instead of downloading", async () => {
  const originalFetch = globalThis.fetch;
  const urls: string[] = [];
  globalThis.fetch = async (input, init) => {
    urls.push(String(input));
    if (String(init?.method ?? "GET") === "POST") {
      return jsonResponse({ id: "124", status: "queued" });
    }
    // Failed and cancelled jobs both answer 200 with status "failed" and an error object.
    return jsonResponse({
      id: "124",
      status: "failed",
      error: { code: "YIR_EXECUTION_FAILED", message: "The video generation failed." },
    });
  };

  try {
    const result = await handleVideoJobGeneration({
      model: "klingai/kling-3.0",
      presetName: "yir-video-job",
      body: { prompt: "a paper boat" },
      credentials: { apiKey: API_KEY },
      pollIntervalMs: 1,
      mediaSink: createMediaSink({ origin: "https://gw.example", ownerId: null }),
    });

    assert.equal(result.success, false);
    assert.equal(result.success === false && result.status, 502);
    assert.ok(!urls.some((url) => url.endsWith("/content")), "a failed job must not be downloaded");
  } finally {
    globalThis.fetch = originalFetch;
  }
});
