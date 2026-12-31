import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Same DATA_DIR handling as wavespeed-provider.test.ts: keep the suite preload's
// directory, create (and remove) a private one only when no preload set one.
const OWN_DATA_DIR = process.env.DATA_DIR
  ? null
  : mkdtempSync(join(tmpdir(), "omniroute-imagineart-"));
if (OWN_DATA_DIR) process.env.DATA_DIR = OWN_DATA_DIR;

const { buildImagineArtImageInput, handleImagineArtImageGeneration } =
  await import("../../open-sse/handlers/imageGeneration/providers/imagineart.ts");
const { SINGLE_IMAGE_FANOUT_FORMATS, fanOutSingleImageCalls } =
  await import("../../open-sse/handlers/imageGeneration/fanOut.ts");
const {
  buildImagineArtVideoInput,
  imagineArtAspectRatio,
  isRetryableImagineArtPollStatus,
  readImagineArtFailure,
} = await import("../../open-sse/handlers/mediaGeneration/imagineart.ts");
const { getVideoJobPreset, handleVideoJobGeneration } =
  await import("../../open-sse/handlers/videoGeneration/job.ts");
const { computePollRetryDelayMs } =
  await import("../../open-sse/handlers/videoGeneration/pollRetry.ts");
const { IMAGE_PROVIDERS } = await import("../../open-sse/config/imageRegistryData.ts");
const { parseImageModel } = await import("../../open-sse/config/imageRegistry.ts");
const { getVideoProvider, parseVideoModel } =
  await import("../../open-sse/config/videoRegistry.ts");
const { getRegistryMediaKinds } = await import("../../open-sse/config/mediaServiceKinds.ts");
const { APIKEY_PROVIDERS_SPECIALTY } =
  await import("../../src/shared/constants/providers/apikey/specialty-media.ts");
const { IMAGE_ONLY_PROVIDER_IDS, VIDEO_PROVIDER_IDS } =
  await import("../../src/shared/constants/providers.ts");
const { validateImageProviderApiKey } = await import("../../src/lib/providers/imageValidation.ts");
const { setPinnedFetchTestOverride } = await import("../../src/shared/network/remoteImageFetch.ts");
const dbCore = await import("../../src/lib/db/core.ts");

test.after(() => {
  dbCore.resetDbInstance();
  if (OWN_DATA_DIR) {
    rmSync(OWN_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

const API = "https://api.imagine.art/v1";
const IMAGE_MODEL = "imagineart-2.0";
const VIDEO_MODEL = "happy-wan";
const CREDENTIALS = { apiKey: "ia-test-key" };

type Call = { url: string; method: string; auth: string | null; body: Record<string, unknown> };
type Responder = (call: Call, index: number) => Response;
type ImageResult = {
  success: boolean;
  status?: number;
  error?: string;
  submissionState?: string;
  data?: { data: Array<{ url?: string }> };
};
type VideoResult = {
  success: boolean;
  status?: number;
  error?: string;
  data?: { data: Array<{ url?: string }> };
};

function json(payload: unknown, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function envelope(data: Record<string, unknown>, status = 200) {
  return json({ status: "success", data }, status);
}

/** Installs a fetch that records every call and answers through `respond`. */
function mockImagineArt(respond: Responder) {
  const calls: Call[] = [];
  const impl = async (input: unknown, init: RequestInit = {}) => {
    const call: Call = {
      url: String(input),
      method: String(init.method ?? "GET"),
      auth: new Headers(init.headers).get("authorization"),
      body: init.body ? JSON.parse(String(init.body)) : {},
    };
    calls.push(call);
    return respond(call, calls.length - 1);
  };
  const originalFetch = globalThis.fetch;
  globalThis.fetch = impl as typeof fetch;
  setPinnedFetchTestOverride(impl as typeof fetch);
  return {
    calls,
    posts: () => calls.filter((call) => call.method === "POST"),
    restore: () => {
      globalThis.fetch = originalFetch;
      setPinnedFetchTestOverride(undefined);
    },
  };
}

function generateImage(body: Record<string, unknown>) {
  return handleImagineArtImageGeneration({
    model: IMAGE_MODEL,
    provider: "imagineart",
    providerConfig: IMAGE_PROVIDERS.imagineart,
    body: { model: `imagineart/${IMAGE_MODEL}`, poll_interval_ms: 1, ...body },
    credentials: CREDENTIALS,
    log: null,
  });
}

test("imagineart is registered as an API-key image and video provider", () => {
  const entry = APIKEY_PROVIDERS_SPECIALTY.imagineart;
  assert.equal(entry.id, "imagineart");
  assert.equal(entry.alias, "imagineart");
  assert.equal(entry.name, "ImagineArt");
  assert.equal(entry.website, "https://www.imagine.art");
  assert.deepEqual(entry.serviceKinds, []);
  assert.ok(IMAGE_ONLY_PROVIDER_IDS.has("imagineart"));
  assert.ok(VIDEO_PROVIDER_IDS.has("imagineart"));
  assert.deepEqual(getRegistryMediaKinds("imagineart").sort(), ["image", "video"]);

  const image = IMAGE_PROVIDERS.imagineart;
  const video = getVideoProvider("imagineart");
  for (const config of [image, video]) {
    assert.equal(config.baseUrl, API);
    assert.equal(config.authType, "apikey");
    assert.equal(config.authHeader, "bearer");
  }
  assert.equal(image.format, "imagineart-image");
  assert.deepEqual(
    image.models.map((model) => model.id),
    [IMAGE_MODEL]
  );
  assert.equal(video.format, "imagineart-video-job");
  assert.ok(getVideoJobPreset(video.format), "video format must resolve to a job preset");
  assert.deepEqual(
    video.models.map((model) => model.id),
    [VIDEO_MODEL]
  );
  assert.deepEqual(parseImageModel(`imagineart/${IMAGE_MODEL}`), {
    provider: "imagineart",
    model: IMAGE_MODEL,
  });
  assert.deepEqual(parseVideoModel(`imagineart/${VIDEO_MODEL}`), {
    provider: "imagineart",
    model: VIDEO_MODEL,
  });
  // One generation yields one image, so `n` is served by fanning out single calls.
  assert.ok(SINGLE_IMAGE_FANOUT_FORMATS.has("imagineart-image"));
});

test("image input: size becomes aspect_ratio, native fields pass, gateway fields drop", () => {
  assert.deepEqual(
    buildImagineArtImageInput({ prompt: "a cat", size: "1792x1024", n: 4, user: "u1" }),
    { prompt: "a cat", aspect_ratio: "16:9" }
  );
  assert.deepEqual(
    buildImagineArtImageInput({ prompt: "a cat", size: "1024x1024", aspect_ratio: "4:5" }),
    { prompt: "a cat", aspect_ratio: "4:5" }
  );
  assert.deepEqual(buildImagineArtImageInput({ prompt: "a cat", style: "vivid" }), {
    prompt: "a cat",
    style: "vivid",
  });
});

test("video input: prompt/duration join native fields, resolution is normalized", () => {
  assert.deepEqual(
    buildImagineArtVideoInput({
      prompt: "waves",
      duration: 5,
      extras: { resolution: "720p", aspect_ratio: "16:9", generate_audio: true, seed: 7 },
    }),
    { prompt: "waves", duration: 5, resolution: "720P", aspect_ratio: "16:9", generate_audio: true }
  );
  assert.deepEqual(
    buildImagineArtVideoInput({ prompt: "waves", extras: { seconds: 10, size: "1280x720" } }),
    { prompt: "waves", duration: 10, aspect_ratio: "16:9" }
  );
  // OpenAI clients also send seconds as a numeric string.
  assert.deepEqual(buildImagineArtVideoInput({ prompt: "waves", extras: { seconds: "10" } }), {
    prompt: "waves",
    duration: 10,
  });
  assert.deepEqual(buildImagineArtVideoInput({ prompt: "waves", extras: { seconds: "ten" } }), {
    prompt: "waves",
  });
});

test("readImagineArtFailure reads error envelopes and failed generations", () => {
  assert.deepEqual(readImagineArtFailure({ status: "error", code: 401, message: "bad key" }), {
    status: 401,
    code: 401,
    message: "bad key",
    transient: false,
  });
  assert.deepEqual(readImagineArtFailure({ status: "error", code: 1000, message: "no key" }), {
    status: 502,
    code: 1000,
    message: "no key",
    transient: false,
  });
  assert.equal(isRetryableImagineArtPollStatus(503), true);
  assert.equal(isRetryableImagineArtPollStatus(599), true);
  assert.equal(isRetryableImagineArtPollStatus(600), false);
  assert.equal(isRetryableImagineArtPollStatus(1000), false);
  assert.deepEqual(
    readImagineArtFailure({ status: "success", data: { status: "failed", message: "refunded" } }),
    { status: 502, message: "refunded", transient: false }
  );
  assert.equal(readImagineArtFailure({ status: "success", data: { status: "processing" } }), null);
});

test("image generation submits once, polls to completion and returns the output URL", async () => {
  const api = mockImagineArt((call) => {
    if (call.method === "POST") return envelope({ id: "gen-1", status: "queued" }, 202);
    if (api.calls.length === 2) return envelope({ id: "gen-1", status: "processing" });
    return envelope({
      id: "gen-1",
      status: "completed",
      images: [{ url: "https://cdn.example/cat.png" }],
    });
  });
  try {
    const result = (await generateImage({
      prompt: "a cat",
      size: "1024x1792",
    })) as unknown as ImageResult;
    assert.equal(result.success, true);
    assert.equal(result.data?.data[0].url, "https://cdn.example/cat.png");
    assert.equal(api.posts().length, 1);
    assert.equal(api.posts()[0].url, `${API}/image/generate`);
    assert.equal(api.posts()[0].auth, "Bearer ia-test-key");
    assert.deepEqual(api.posts()[0].body, {
      model: IMAGE_MODEL,
      input: { prompt: "a cat", aspect_ratio: "9:16" },
    });
    assert.equal(api.calls[1].url, `${API}/generations/gen-1/status`);
  } finally {
    api.restore();
  }
});

test("a rejected submit is reported with the upstream status and is not polled", async () => {
  const api = mockImagineArt(() =>
    json({ status: "error", code: 401, message: "invalid key" }, 401)
  );
  try {
    const result = (await generateImage({ prompt: "a cat" })) as unknown as ImageResult;
    assert.equal(result.success, false);
    assert.equal(result.status, 401);
    assert.match(result.error ?? "", /invalid key/);
    assert.equal(result.submissionState, undefined);
    assert.equal(api.calls.length, 1);
  } finally {
    api.restore();
  }
});

test("a failed generation surfaces its reason without resubmitting", async () => {
  const api = mockImagineArt((call) =>
    call.method === "POST"
      ? envelope({ id: "gen-2", status: "queued" }, 202)
      : envelope({ id: "gen-2", status: "failed", message: "content rejected" })
  );
  try {
    const result = (await generateImage({ prompt: "a cat" })) as unknown as ImageResult;
    assert.equal(result.success, false);
    assert.match(result.error ?? "", /content rejected/);
    assert.equal(api.posts().length, 1);
  } finally {
    api.restore();
  }
});

test("a throttled status read keeps polling the same generation", async () => {
  let reads = 0;
  const api = mockImagineArt((call) => {
    if (call.method === "POST") return envelope({ id: "gen-3", status: "queued" }, 202);
    reads += 1;
    if (reads === 1) return json({ status: "error", code: 429, message: "slow down" }, 429);
    return envelope({ id: "gen-3", status: "completed", images: ["https://cdn.example/a.png"] });
  });
  try {
    const result = (await generateImage({ prompt: "a cat" })) as unknown as ImageResult;
    assert.equal(result.success, true);
    assert.equal(api.posts().length, 1);
    assert.equal(reads, 2);
  } finally {
    api.restore();
  }
});

test("polling stops at the deadline with 504 and never resubmits", async () => {
  const api = mockImagineArt((call) =>
    call.method === "POST"
      ? envelope({ id: "gen-4", status: "queued" }, 202)
      : envelope({ id: "gen-4", status: "processing" })
  );
  try {
    const result = (await generateImage({
      prompt: "a cat",
      timeout_ms: 30,
    })) as unknown as ImageResult;
    assert.equal(result.success, false);
    assert.equal(result.status, 504);
    assert.equal(api.posts().length, 1);
  } finally {
    api.restore();
  }
});

test("image generation without a key fails before any request", async () => {
  const api = mockImagineArt(() => envelope({}));
  try {
    const result = (await handleImagineArtImageGeneration({
      model: IMAGE_MODEL,
      provider: "imagineart",
      providerConfig: IMAGE_PROVIDERS.imagineart,
      body: { prompt: "a cat" },
      credentials: {},
      log: null,
    })) as unknown as ImageResult;
    assert.equal(result.success, false);
    assert.equal(result.status, 401);
    assert.equal(api.calls.length, 0);
  } finally {
    api.restore();
  }
});

test("video preset submits { model, input } and returns the output URL", async () => {
  const api = mockImagineArt((call) => {
    if (call.method === "POST") return envelope({ id: "vid-1", status: "queued" }, 202);
    return envelope({
      id: "vid-1",
      status: "completed",
      videos: [{ url: "https://cdn.example/clip.mp4" }],
    });
  });
  try {
    const result = (await handleVideoJobGeneration({
      model: VIDEO_MODEL,
      presetName: "imagineart-video-job",
      body: { prompt: "waves at dawn", duration: 5, resolution: "720p" },
      credentials: CREDENTIALS,
      log: null,
      pollIntervalMs: 1,
    })) as unknown as VideoResult;
    assert.equal(result.success, true);
    assert.equal(result.data?.data[0].url, "https://cdn.example/clip.mp4");
    assert.equal(api.posts().length, 1);
    assert.equal(api.posts()[0].url, `${API}/video/generate`);
    assert.deepEqual(api.posts()[0].body, {
      model: VIDEO_MODEL,
      input: { prompt: "waves at dawn", duration: 5, resolution: "720P" },
    });
    assert.equal(api.calls[1].url, `${API}/generations/vid-1/status`);
  } finally {
    api.restore();
  }
});

test("video preset reports a failed generation with its reason", async () => {
  const api = mockImagineArt((call) =>
    call.method === "POST"
      ? envelope({ id: "vid-2", status: "queued" }, 202)
      : envelope({ id: "vid-2", status: "failed", message: "render failed" })
  );
  try {
    const result = (await handleVideoJobGeneration({
      model: VIDEO_MODEL,
      presetName: "imagineart-video-job",
      body: { prompt: "waves" },
      credentials: CREDENTIALS,
      log: null,
      pollIntervalMs: 1,
    })) as unknown as VideoResult;
    assert.equal(result.success, false);
    assert.match(result.error ?? "", /render failed/);
    assert.equal(api.posts().length, 1);
  } finally {
    api.restore();
  }
});

test("video preset stops retrying a throttled read once the poll window is over", async (t) => {
  const realNow = Date.now;
  let skewMs = 0;
  t.mock.method(Date, "now", () => realNow() + skewMs);
  const api = mockImagineArt((call) => {
    if (call.method === "POST") return envelope({ id: "vid-3", status: "queued" }, 202);
    skewMs = 24 * 60 * 60 * 1000;
    return json({ status: "error", code: 429, message: "slow down" }, 429);
  });
  try {
    const result = (await handleVideoJobGeneration({
      model: VIDEO_MODEL,
      presetName: "imagineart-video-job",
      body: { prompt: "waves" },
      credentials: CREDENTIALS,
      log: null,
      pollIntervalMs: 1,
    })) as unknown as VideoResult;
    assert.equal(result.success, false);
    assert.equal(result.status, 429);
    assert.equal(api.posts().length, 1);
    assert.equal(api.calls.length, 2);
  } finally {
    api.restore();
  }
});

test("aspect ratio: uppercase size keeps orientation, huge dimensions do not recurse", () => {
  assert.equal(imagineArtAspectRatio("1792X1024"), "16:9");
  assert.equal(imagineArtAspectRatio("1280x720"), "16:9");
  assert.equal(imagineArtAspectRatio(`${"9".repeat(309)}x1`), null);
});

test("poll retry delay caps backoff and a server Retry-After at 30 seconds", () => {
  assert.equal(computePollRetryDelayMs(1000, 1, 60_000), 30_000);
  assert.equal(computePollRetryDelayMs(1000, 1, 8_000), 8_000);
  assert.equal(computePollRetryDelayMs(1000, 10, 0), 30_000);
});

test("fan-out marks a partially accepted batch ambiguous", async () => {
  let call = 0;
  const result = await fanOutSingleImageCalls({
    body: { prompt: "a cat" },
    count: 2,
    label: "imagineart",
    generateOne: async () => {
      call += 1;
      return call === 1
        ? { success: false, status: 401, error: "invalid key" }
        : { success: true, data: { data: [{ url: "https://cdn.example/a.png" }] } };
    },
  });
  assert.equal(result.success, false);
  assert.equal(result.submissionState, "ambiguous");
});

test("fan-out keeps account rotation when every call was rejected", async () => {
  const result = await fanOutSingleImageCalls({
    body: { prompt: "a cat" },
    count: 2,
    label: "imagineart",
    generateOne: async () => ({ success: false, status: 401, error: "invalid key" }),
  });
  assert.equal(result.success, false);
  assert.equal(result.status, 401);
  assert.equal(result.submissionState, undefined);
});

test("a definite envelope refusal on submit keeps account rotation", async () => {
  const api = mockImagineArt(() => json({ status: "error", code: 1000, message: "no key" }, 200));
  try {
    const result = (await generateImage({ prompt: "a cat" })) as unknown as ImageResult;
    assert.equal(result.success, false);
    assert.equal(result.status, 502);
    assert.match(result.error ?? "", /no key/);
    assert.equal(result.submissionState, undefined);
    assert.equal(api.calls.length, 1);
  } finally {
    api.restore();
  }
});

test("a status-read failure after acceptance is marked ambiguous", async () => {
  const api = mockImagineArt((call) =>
    call.method === "POST"
      ? envelope({ id: "gen-5", status: "queued" }, 202)
      : json({ status: "error", code: 401, message: "key revoked" }, 401)
  );
  try {
    const result = (await generateImage({ prompt: "a cat" })) as unknown as ImageResult;
    assert.equal(result.success, false);
    assert.equal(result.status, 401);
    assert.equal(result.submissionState, "ambiguous");
    assert.equal(api.posts().length, 1);
  } finally {
    api.restore();
  }
});

test("key validation reads the balance endpoint", async () => {
  const api = mockImagineArt((call) =>
    call.auth === "Bearer ia-test-key"
      ? envelope({ balance: 10 })
      : json({ status: "error", code: 401, message: "invalid key" }, 401)
  );
  try {
    const valid = await validateImageProviderApiKey({
      provider: "imagineart",
      apiKey: "ia-test-key",
    });
    assert.equal(valid.valid, true);
    const invalid = await validateImageProviderApiKey({ provider: "imagineart", apiKey: "nope" });
    assert.equal(invalid.valid, false);
    assert.equal(invalid.error, "Invalid API key");
    for (const call of api.calls) assert.equal(call.url, `${API}/usage/balance`);
  } finally {
    api.restore();
  }
});
