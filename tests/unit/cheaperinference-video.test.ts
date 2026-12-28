import test, { mock } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const TEST_DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-cinf-video-"));
process.env.DATA_DIR = TEST_DATA_DIR;

test.after(async () => {
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  resetDbInstance();
  rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const { VIDEO_PROVIDERS, getAllVideoModels, parseVideoModel } =
  await import("../../open-sse/config/videoRegistry.ts");
const { handleVideoGeneration } = await import("../../open-sse/handlers/videoGeneration.ts");
const { resolveProviderServiceKinds } = await import("../../open-sse/config/mediaServiceKinds.ts");
const { FetchTimeoutError } = await import("../../open-sse/utils/fetchTimeout.ts");
const {
  CHEAPERINFERENCE_VIDEO_DEFAULT_DURATION_SECONDS,
  buildCheaperInferenceVideoRequestBody,
  normalizeCheaperInferenceVideoResponse,
} = await import("../../open-sse/handlers/videoGeneration/cheaperinferenceVideo.ts");

const ENDPOINT = "https://api.cheaperinference.com/v1/videos/generations";

test("cheaperinference is registered as a video provider with the advertised video models", () => {
  const provider = VIDEO_PROVIDERS.cheaperinference;
  assert.ok(provider, "cheaperinference missing from VIDEO_PROVIDERS");
  assert.equal(provider.alias, "cinf");
  assert.equal(provider.baseUrl, ENDPOINT);
  assert.equal(provider.authType, "apikey");
  assert.equal(provider.authHeader, "bearer");
  assert.equal(provider.format, "cheaperinference-video");
  assert.equal(provider.models.length, 87);
  const ids = new Set(provider.models.map((model) => model.id));
  for (const expected of [
    "cosmos-predict",
    "grok-imagine-video-1.5",
    "seedance-2.5",
    "veo-3.1-generate-001",
    "wan-v2.7-t2v",
  ]) {
    assert.ok(ids.has(expected), `missing Cheaper Inference video model ${expected}`);
  }
});

test("prefixed Cheaper Inference ids resolve to it while bare shared ids keep existing owners", () => {
  assert.deepEqual(parseVideoModel("cheaperinference/seedance-2.5"), {
    provider: "cheaperinference",
    model: "seedance-2.5",
  });
  assert.deepEqual(parseVideoModel("cinf/seedance-2.5"), {
    provider: "cheaperinference",
    model: "seedance-2.5",
  });
  // Registered last in VIDEO_PROVIDERS so existing bare-id owners do not move.
  assert.equal(parseVideoModel("seedance-2.0").provider, "uc");
  assert.equal(parseVideoModel("grok-imagine-video").provider, "xai");
  assert.equal(parseVideoModel("veo-3.1-generate-001").provider, "vertex");
  assert.equal(parseVideoModel("cosmos-predict").provider, "uc");
  // No other provider lists this id, so its bare name reaches Cheaper Inference.
  assert.equal(parseVideoModel("seedance-2.5").provider, "cheaperinference");
});

test("every Cheaper Inference video model is advertised under both provider and alias prefixes", () => {
  const advertised = getAllVideoModels().filter((model) => model.provider === "cheaperinference");
  const provider = VIDEO_PROVIDERS.cheaperinference;
  assert.equal(advertised.length, provider.models.length * 2);
  const ids = new Set(advertised.map((model) => model.id));
  assert.ok(ids.has("cheaperinference/seedance-2.5"));
  assert.ok(ids.has("cinf/seedance-2.5"));
});

test("Cheaper Inference surfaces as a video provider in derived media serviceKinds", () => {
  const kinds = resolveProviderServiceKinds("cheaperinference", ["llm"]);
  assert.ok(kinds.includes("video"));
  assert.ok(kinds.includes("llm"));
});

test("buildCheaperInferenceVideoRequestBody maps duration aliases and documented options", () => {
  assert.deepEqual(
    buildCheaperInferenceVideoRequestBody("seedance-2.5", {
      prompt: "a paper boat",
      duration: 6,
      resolution: "720p",
      aspect_ratio: "16:9",
      audio: true,
      image_url: "https://example.test/frame.png",
      input_references: ["https://example.test/ref-1.png", " "],
      n: 2,
      zdr: true,
      min_discount_percent: 25,
      stream: true,
      unknown_field: "dropped",
    }),
    {
      model: "seedance-2.5",
      prompt: "a paper boat",
      duration: 6,
      resolution: "720p",
      aspect_ratio: "16:9",
      audio: true,
      image_url: "https://example.test/frame.png",
      input_references: ["https://example.test/ref-1.png"],
      n: 2,
      zdr: true,
      min_discount_percent: 25,
    }
  );

  assert.equal(
    buildCheaperInferenceVideoRequestBody("seedance-2.5", {
      prompt: "x",
      duration_seconds: 8,
      first_frame_image: "https://example.test/first.png",
      aspectRatio: "9:16",
    }).duration_seconds,
    8
  );
  assert.equal(
    buildCheaperInferenceVideoRequestBody("seedance-2.5", { prompt: "x", durationSeconds: 4 })
      .duration_seconds,
    4
  );
  assert.equal(
    buildCheaperInferenceVideoRequestBody("seedance-2.5", { prompt: "x", seconds: "3s" }).duration,
    3
  );
  assert.equal(
    buildCheaperInferenceVideoRequestBody("seedance-2.5", {
      prompt: "x",
      first_frame_image: "https://example.test/first.png",
    }).image_url,
    "https://example.test/first.png"
  );
});

test("buildCheaperInferenceVideoRequestBody defaults the required duration for prompt-only calls", () => {
  const body = buildCheaperInferenceVideoRequestBody("seedance-2.5", { prompt: "a lake" });
  assert.deepEqual(body, {
    model: "seedance-2.5",
    prompt: "a lake",
    duration: CHEAPERINFERENCE_VIDEO_DEFAULT_DURATION_SECONDS,
  });
});

test("normalizeCheaperInferenceVideoResponse maps urls and base64 clips to the OpenAI-like shape", () => {
  const urlResult = normalizeCheaperInferenceVideoResponse({
    id: "vid_1",
    status: "completed",
    videos: [{ url: "https://cdn.example.test/clip.mp4", duration_seconds: 5 }],
  });
  assert.equal(urlResult.success, true);
  if (urlResult.success) {
    assert.deepEqual(urlResult.data.data, [
      { url: "https://cdn.example.test/clip.mp4", format: "mp4" },
    ]);
    assert.equal(typeof urlResult.data.created, "number");
  }

  const base64Result = normalizeCheaperInferenceVideoResponse({
    id: "vid_2",
    status: "succeeded",
    videos: [{ b64_video: "data:video/mp4;base64,AAAA" }],
  });
  assert.equal(base64Result.success, true);
  if (base64Result.success) {
    assert.deepEqual(base64Result.data.data, [{ b64_json: "AAAA", format: "mp4" }]);
  }

  const empty = normalizeCheaperInferenceVideoResponse({
    id: "vid_3",
    status: "completed",
    videos: [],
  });
  assert.equal(empty.success, false);
  if (!empty.success) {
    assert.equal(empty.status, 502);
    assert.match(empty.error, /no videos/i);
  }
});

test("handleVideoGeneration dispatches cheaperinference-video and normalizes the finished clip", async () => {
  const originalFetch = globalThis.fetch;
  let captured: { url: string; init: RequestInit } | null = null;
  globalThis.fetch = (async (input: RequestInfo | URL, init: RequestInit = {}) => {
    captured = { url: String(input), init };
    return new Response(
      JSON.stringify({
        id: "vid_1",
        status: "completed",
        duration_seconds: 6,
        videos: [{ url: "https://cdn.ci.test/clip.mp4", duration_seconds: 6 }],
        request_id: "req_1",
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  }) as typeof fetch;

  try {
    const result = await handleVideoGeneration({
      body: {
        model: "cheaperinference/seedance-2.5",
        prompt: "a paper boat crossing a puddle",
        duration: 6,
        resolution: "720p",
        aspect_ratio: "16:9",
        audio: true,
      },
      credentials: { apiKey: "test-ci-key" },
      log: null,
    });

    assert.ok(captured);
    assert.equal(captured.url, ENDPOINT);
    assert.equal(captured.init.method, "POST");
    const headers = new Headers(captured.init.headers);
    assert.equal(headers.get("authorization"), "Bearer test-ci-key");
    assert.equal(headers.get("content-type"), "application/json");
    assert.deepEqual(JSON.parse(String(captured.init.body)), {
      model: "seedance-2.5",
      prompt: "a paper boat crossing a puddle",
      duration: 6,
      resolution: "720p",
      aspect_ratio: "16:9",
      audio: true,
    });
    assert.equal(result.success, true);
    if (result.success) {
      const data = result.data as { created: number; data: unknown[] };
      assert.equal(typeof data.created, "number");
      assert.deepEqual(data.data, [{ url: "https://cdn.ci.test/clip.mp4", format: "mp4" }]);
      assert.equal((result as { billingDurationSeconds?: number }).billingDurationSeconds, 6);
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleVideoGeneration accepts the cinf alias and maps a base64 response", async () => {
  const originalFetch = globalThis.fetch;
  let capturedBody: Record<string, unknown> | null = null;
  globalThis.fetch = (async (_input: RequestInfo | URL, init: RequestInit = {}) => {
    capturedBody = JSON.parse(String(init.body ?? "{}"));
    return new Response(
      JSON.stringify({
        id: "vid_2",
        status: "succeeded",
        videos: [{ b64_video: "AAAA" }],
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  }) as typeof fetch;

  try {
    const result = await handleVideoGeneration({
      body: { model: "cinf/seedance-2.5", prompt: "a single candle" },
      credentials: { apiKey: "test-ci-key" },
      log: null,
    });

    assert.deepEqual(capturedBody, {
      model: "seedance-2.5",
      prompt: "a single candle",
      duration: CHEAPERINFERENCE_VIDEO_DEFAULT_DURATION_SECONDS,
    });
    assert.equal(result.success, true);
    if (result.success) {
      const data = result.data as { data: unknown[] };
      assert.deepEqual(data.data, [{ b64_json: "AAAA", format: "mp4" }]);
      assert.equal(
        (result as { billingDurationSeconds?: number }).billingDurationSeconds,
        CHEAPERINFERENCE_VIDEO_DEFAULT_DURATION_SECONDS
      );
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleVideoGeneration surfaces Cheaper Inference upstream errors with their status", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify({
        error: {
          message: "Insufficient wallet balance",
          type: "invalid_request_error",
          code: "insufficient_balance",
        },
      }),
      { status: 402, headers: { "content-type": "application/json" } }
    )) as typeof fetch;

  try {
    const result = await handleVideoGeneration({
      body: { model: "cheaperinference/seedance-2.5", prompt: "a boat" },
      credentials: { apiKey: "test-ci-key" },
      log: null,
    });

    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.status, 402);
      assert.match(result.error, /Insufficient wallet balance/);
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleVideoGeneration rejects missing credentials and a blank prompt before calling upstream", async () => {
  const originalFetch = globalThis.fetch;
  let fetchCalls = 0;
  globalThis.fetch = (async () => {
    fetchCalls += 1;
    return new Response("{}", { status: 200 });
  }) as typeof fetch;

  try {
    const noKey = await handleVideoGeneration({
      body: { model: "cheaperinference/seedance-2.5", prompt: "a boat" },
      credentials: {},
      log: null,
    });
    assert.equal(noKey.success, false);
    if (!noKey.success) {
      assert.equal(noKey.status, 401);
      assert.match(noKey.error, /API key is required/i);
    }

    const blankPrompt = await handleVideoGeneration({
      body: { model: "cheaperinference/seedance-2.5", prompt: "   " },
      credentials: { apiKey: "test-ci-key" },
      log: null,
    });
    assert.equal(blankPrompt.success, false);
    if (!blankPrompt.success) {
      assert.equal(blankPrompt.status, 400);
      assert.match(blankPrompt.error, /Prompt is required/i);
    }
    assert.equal(fetchCalls, 0);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleVideoGeneration maps Cheaper Inference timeouts to 504", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => {
    throw new FetchTimeoutError("request timed out", 800_000, ENDPOINT);
  }) as typeof fetch;

  try {
    const result = await handleVideoGeneration({
      body: { model: "cheaperinference/seedance-2.5", prompt: "a boat" },
      credentials: { apiKey: "test-ci-key" },
      log: null,
    });
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.status, 504);
      assert.match(result.error, /timed out/i);
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleVideoGeneration maps transport timeout expirations to 504", async () => {
  const originalFetch = globalThis.fetch;
  for (const error of [
    Object.assign(new Error("Headers Timeout Error"), { name: "HeadersTimeoutError" }),
    Object.assign(new Error("fetch failed"), {
      cause: Object.assign(new Error("body timeout"), { code: "UND_ERR_BODY_TIMEOUT" }),
    }),
    Object.assign(new Error("Relay timed out after 800000ms"), { code: "RELAY_TIMEOUT" }),
  ]) {
    globalThis.fetch = (async () => {
      throw error;
    }) as typeof fetch;
    try {
      const result = await handleVideoGeneration({
        body: { model: "cheaperinference/seedance-2.5", prompt: "a boat" },
        credentials: { apiKey: "test-ci-key" },
        log: null,
      });
      assert.equal(result.success, false);
      if (!result.success) {
        assert.equal(result.status, 504);
        assert.match(result.error, /timed out/i);
      }
    } finally {
      globalThis.fetch = originalFetch;
    }
  }
});

test("handleVideoGeneration returns 502 for a network failure without echoing raw internals", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => {
    throw new Error("connect ECONNREFUSED 127.0.0.1:443");
  }) as typeof fetch;

  try {
    const result = await handleVideoGeneration({
      body: { model: "cheaperinference/seedance-2.5", prompt: "a boat" },
      credentials: { apiKey: "test-ci-key" },
      log: null,
    });
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.status, 502);
      assert.match(result.error, /Cheaper Inference video generation failed/);
      assert.doesNotMatch(result.error, /\bat\s+.*:\d+:\d+/);
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleVideoGeneration returns 499 when the client aborts the upstream request", async () => {
  const originalFetch = globalThis.fetch;
  const controller = new AbortController();
  globalThis.fetch = ((_input: RequestInfo | URL, init: RequestInit = {}) =>
    new Promise<Response>((_resolve, reject) => {
      const abortError = Object.assign(new Error("aborted"), { name: "AbortError" });
      const signal = init.signal;
      if (signal?.aborted) reject(abortError);
      else signal?.addEventListener("abort", () => reject(abortError), { once: true });
    })) as typeof fetch;

  try {
    const pending = handleVideoGeneration({
      body: { model: "cheaperinference/seedance-2.5", prompt: "a boat" },
      credentials: { apiKey: "test-ci-key" },
      log: null,
      signal: controller.signal,
    });
    controller.abort();
    const result = await pending;
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.status, 499);
      assert.match(result.error, /aborted/i);
    }
    const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
    const { getDbInstance } = await import("../../src/lib/db/core.ts");
    await waitForCallLogSaves(5_000);
    const row = getDbInstance()
      .prepare("SELECT status FROM call_logs WHERE model = ? ORDER BY timestamp DESC LIMIT 1")
      .get("cheaperinference/seedance-2.5") as { status?: number } | undefined;
    assert.equal(row?.status, 499, "post-dispatch abort must leave a call log row");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleVideoGeneration maps malformed and empty upstream payloads to 502", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response("not-json", {
      status: 200,
      headers: { "content-type": "application/json" },
    })) as typeof fetch;

  try {
    const malformed = await handleVideoGeneration({
      body: { model: "cheaperinference/seedance-2.5", prompt: "a boat" },
      credentials: { apiKey: "test-ci-key" },
      log: null,
    });
    assert.equal(malformed.success, false);
    if (!malformed.success) {
      assert.equal(malformed.status, 502);
      assert.match(malformed.error, /invalid response/i);
    }

    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ id: "vid_empty", status: "completed", videos: [] }), {
        status: 200,
        headers: { "content-type": "application/json" },
      })) as typeof fetch;
    const empty = await handleVideoGeneration({
      body: { model: "cheaperinference/seedance-2.5", prompt: "a boat" },
      credentials: { apiKey: "test-ci-key" },
      log: null,
    });
    assert.equal(empty.success, false);
    if (!empty.success) {
      assert.equal(empty.status, 502);
      assert.match(empty.error, /no videos/i);
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleVideoGeneration keeps a non-JSON upstream error behind a generic status message", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response("<html>upstream failure</html>", { status: 503 })) as typeof fetch;

  try {
    const result = await handleVideoGeneration({
      body: { model: "cheaperinference/seedance-2.5", prompt: "a boat" },
      credentials: { apiKey: "test-ci-key" },
      log: null,
    });
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.status, 503);
      assert.equal(result.error, "Cheaper Inference video generation failed (HTTP 503)");
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleVideoGeneration reports the effective duration used for billing", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify({
        id: "vid_bill",
        status: "completed",
        videos: [{ url: "https://cdn.ci.test/clip.mp4" }],
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    )) as typeof fetch;

  try {
    const promptOnly = await handleVideoGeneration({
      body: { model: "cheaperinference/seedance-2.5", prompt: "a boat" },
      credentials: { apiKey: "test-ci-key" },
      log: null,
    });
    assert.equal(
      (promptOnly as { billingDurationSeconds?: number }).billingDurationSeconds,
      CHEAPERINFERENCE_VIDEO_DEFAULT_DURATION_SECONDS
    );

    const aliased = await handleVideoGeneration({
      body: {
        model: "cheaperinference/seedance-2.5",
        prompt: "a boat",
        duration_seconds: 8,
      },
      credentials: { apiKey: "test-ci-key" },
      log: null,
    });
    assert.equal((aliased as { billingDurationSeconds?: number }).billingDurationSeconds, 8);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleVideoGeneration bills every delivered video when n > 1", async () => {
  const originalFetch = globalThis.fetch;
  let sentBody: Record<string, unknown> | null = null;
  let deliveredCount = 4;
  globalThis.fetch = (async (_input: RequestInfo | URL, init: RequestInit = {}) => {
    sentBody = JSON.parse(String(init.body ?? "{}"));
    return new Response(
      JSON.stringify({
        id: "vid_multi",
        status: "completed",
        videos: Array.from({ length: deliveredCount }, (_, index) => ({
          url: `https://cdn.ci.test/clip-${index}.mp4`,
        })),
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  }) as typeof fetch;

  try {
    const four = await handleVideoGeneration({
      body: {
        model: "cheaperinference/seedance-2.5",
        prompt: "four paper boats",
        duration: 6,
        n: 4,
      },
      credentials: { apiKey: "test-ci-key" },
      log: null,
    });
    assert.deepEqual(sentBody, {
      model: "seedance-2.5",
      prompt: "four paper boats",
      duration: 6,
      n: 4,
    });
    assert.equal(four.success, true);
    if (four.success) {
      assert.equal((four.data as { data: unknown[] }).data.length, 4);
      assert.equal((four as { billingDurationSeconds?: number }).billingDurationSeconds, 24);
    }

    deliveredCount = 2;
    const partial = await handleVideoGeneration({
      body: {
        model: "cheaperinference/seedance-2.5",
        prompt: "two of four",
        duration: 6,
        n: 4,
      },
      credentials: { apiKey: "test-ci-key" },
      log: null,
    });
    assert.equal(partial.success, true);
    assert.equal((partial as { billingDurationSeconds?: number }).billingDurationSeconds, 12);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleVideoGeneration keeps its deadline active while reading the response body", async () => {
  const originalFetch = globalThis.fetch;
  const encoder = new TextEncoder();
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    globalThis.fetch = (async (_input: RequestInfo | URL, init: RequestInit = {}) => {
      const signal = init.signal;
      const stream = new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(encoder.encode('{"id":"vid_slow","videos":['));
          signal?.addEventListener(
            "abort",
            () => controller.error(new DOMException("Aborted", "AbortError")),
            { once: true }
          );
        },
      });
      return new Response(stream, {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }) as typeof fetch;

    const pending = handleVideoGeneration({
      body: { model: "cheaperinference/seedance-2.5", prompt: "a boat" },
      credentials: { apiKey: "test-ci-key" },
      log: null,
    });
    await new Promise((resolve) => setImmediate(resolve));
    mock.timers.tick(800_000);
    const result = await pending;
    assert.equal(result.success, false);
    if (!result.success) {
      assert.equal(result.status, 504);
      assert.match(result.error, /timed out/i);
    }
  } finally {
    mock.timers.reset();
    globalThis.fetch = originalFetch;
  }
});
