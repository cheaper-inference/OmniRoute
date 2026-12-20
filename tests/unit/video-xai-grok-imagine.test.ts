import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-video-xai-"));

const { handleVideoGeneration } = await import("../../open-sse/handlers/videoGeneration.ts");
const { VIDEO_PROVIDERS } = await import("../../open-sse/config/videoRegistry.ts");

// Makes poll-interval waits resolve instantly so tests don't sleep.
function immediateTimeout(callback, _ms, ...args) {
  if (typeof callback === "function") callback(...args);
  return 0;
}

const CREATE_URL = "https://api.x.ai/v1/videos/generations";
const POLL_URL_PREFIX = "https://api.x.ai/v1/videos/";

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

test("VIDEO_PROVIDERS exposes the xai grok-imagine-video entry", () => {
  assert.ok(VIDEO_PROVIDERS.xai, "xai video provider is registered");
  assert.equal(VIDEO_PROVIDERS.xai.format, "xai-video");
  assert.ok(
    VIDEO_PROVIDERS.xai.models.some((m) => m.id === "grok-imagine-video"),
    "grok-imagine-video is listed"
  );
});

test("handleVideoGeneration creates + polls an xAI Grok Imagine video job and returns mp4 URL", async () => {
  const originalFetch = globalThis.fetch;
  const originalSetTimeout = globalThis.setTimeout;
  let createRequest;
  let pollRequestCount = 0;

  globalThis.setTimeout = immediateTimeout;
  globalThis.fetch = async (url, options = {}) => {
    const stringUrl = String(url);

    if (stringUrl === CREATE_URL) {
      createRequest = {
        url: stringUrl,
        headers: options.headers,
        body: JSON.parse(await new Response(options.body).text()),
      };
      return jsonResponse({ request_id: "xai-req-1", status: "pending" });
    }

    if (stringUrl === `${POLL_URL_PREFIX}xai-req-1`) {
      pollRequestCount += 1;
      if (pollRequestCount === 1) {
        return jsonResponse({ request_id: "xai-req-1", status: "processing", progress: 40 });
      }
      return jsonResponse({
        request_id: "xai-req-1",
        status: "done",
        progress: 100,
        video: { url: "https://videos.x.ai/xai-req-1.mp4" },
      });
    }

    throw new Error(`Unexpected URL: ${stringUrl}`);
  };

  try {
    const result = await handleVideoGeneration({
      body: {
        model: "xai/grok-imagine-video",
        prompt: "a cinematic tracking shot through a neon city at night",
        duration: 6,
      },
      credentials: { apiKey: "xai-key" },
      log: null,
    });

    // Create request shape
    assert.equal(createRequest.headers["Authorization"], "Bearer xai-key");
    assert.equal(createRequest.body.model, "grok-imagine-video");
    assert.equal(
      createRequest.body.prompt,
      "a cinematic tracking shot through a neon city at night"
    );
    assert.equal(createRequest.body.duration, 6);

    // Polled at least once past "processing" before terminal "done"
    assert.ok(pollRequestCount >= 2);

    // Response shape
    assert.equal(result.success, true);
    assert.equal(result.data.data[0].url, "https://videos.x.ai/xai-req-1.mp4");
    assert.equal(result.data.data[0].format, "mp4");
  } finally {
    globalThis.fetch = originalFetch;
    globalThis.setTimeout = originalSetTimeout;
  }
});

test("handleVideoGeneration rejects xAI video requests without credentials", async () => {
  const result = await handleVideoGeneration({
    body: { model: "xai/grok-imagine-video", prompt: "x" },
    credentials: null,
    log: null,
  });

  assert.equal(result.success, false);
  assert.equal(result.status, 401);
  assert.match(result.error, /xAI API key is required/);
});

test("handleVideoGeneration preserves an xAI authentication rejection without request_id", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => jsonResponse({ error: { message: "Invalid API key" } }, 401);

  try {
    const result = await handleVideoGeneration({
      body: { model: "xai/grok-imagine-video", prompt: "x" },
      credentials: { apiKey: "bad-key" },
      log: null,
    });

    assert.equal(result.success, false);
    assert.equal(result.status, 401);
    assert.equal(result.error, "Invalid API key");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleVideoGeneration surfaces a 502 when xAI returns no request_id", async () => {
  const originalFetch = globalThis.fetch;
  let pollCalls = 0;
  globalThis.fetch = async (url) => {
    if (String(url) === CREATE_URL) return jsonResponse({});
    pollCalls += 1;
    return jsonResponse({ status: "pending" });
  };

  try {
    const result = await handleVideoGeneration({
      body: { model: "xai/grok-imagine-video", prompt: "x" },
      credentials: { apiKey: "xai-key" },
      log: null,
    });

    assert.equal(result.success, false);
    assert.equal(result.status, 502);
    assert.match(result.error, /did not return request_id/);
    assert.equal(pollCalls, 0, "no poll is attempted without a request_id");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleVideoGeneration returns 502 when the xAI job status is failed", async () => {
  const originalFetch = globalThis.fetch;
  const originalSetTimeout = globalThis.setTimeout;
  globalThis.setTimeout = immediateTimeout;

  globalThis.fetch = async (url) => {
    const stringUrl = String(url);
    if (stringUrl === CREATE_URL) {
      return jsonResponse({ request_id: "xai-fail", status: "pending" });
    }
    if (stringUrl === `${POLL_URL_PREFIX}xai-fail`) {
      return jsonResponse({
        request_id: "xai-fail",
        status: "failed",
        error: "content policy violation",
      });
    }
    throw new Error(`Unexpected URL: ${stringUrl}`);
  };

  try {
    const result = await handleVideoGeneration({
      body: { model: "xai/grok-imagine-video", prompt: "x" },
      credentials: { apiKey: "xai-key" },
      log: null,
    });

    assert.equal(result.success, false);
    assert.equal(result.status, 502);
    assert.equal(result.error, "content policy violation");
  } finally {
    globalThis.fetch = originalFetch;
    globalThis.setTimeout = originalSetTimeout;
  }
});

test("handleVideoGeneration returns 504 when the xAI job never completes", async () => {
  const originalFetch = globalThis.fetch;
  const originalSetTimeout = globalThis.setTimeout;
  const originalNow = Date.now;
  globalThis.setTimeout = immediateTimeout;

  let nowCalls = 0;
  Date.now = () => {
    nowCalls += 1;
    return nowCalls === 1 ? 1000 : nowCalls === 2 ? 2000 : 1_000_000;
  };

  globalThis.fetch = async (url) => {
    const stringUrl = String(url);
    if (stringUrl === CREATE_URL) {
      return jsonResponse({ request_id: "xai-stuck", status: "pending" });
    }
    if (stringUrl === `${POLL_URL_PREFIX}xai-stuck`) {
      return jsonResponse({ request_id: "xai-stuck", status: "processing", progress: 10 });
    }
    throw new Error(`Unexpected URL: ${stringUrl}`);
  };

  try {
    const result = await handleVideoGeneration({
      body: {
        model: "xai/grok-imagine-video",
        prompt: "x",
        timeout_ms: 5000,
        poll_interval_ms: 1000,
      },
      credentials: { apiKey: "xai-key" },
      log: null,
    });

    assert.equal(result.success, false);
    assert.equal(result.status, 504);
    assert.match(result.error, /timed out/);
  } finally {
    globalThis.fetch = originalFetch;
    globalThis.setTimeout = originalSetTimeout;
    Date.now = originalNow;
  }
});

test("handleVideoGeneration never leaks a stack trace in xAI video error responses", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    throw new Error("connect ECONNREFUSED 127.0.0.1:443\n    at TCPConnectWrap.afterConnect");
  };

  try {
    const result = await handleVideoGeneration({
      body: { model: "xai/grok-imagine-video", prompt: "x" },
      credentials: { apiKey: "xai-key" },
      log: null,
    });

    assert.equal(result.success, false);
    assert.ok(!String(result.error).includes("at TCPConnectWrap"));
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleVideoGeneration sends the xAI start frame as { url } and forwards reference_images", async () => {
  const originalFetch = globalThis.fetch;
  const originalSetTimeout = globalThis.setTimeout;
  const createBodies = [];

  globalThis.setTimeout = immediateTimeout;
  globalThis.fetch = async (url, options = {}) => {
    const stringUrl = String(url);
    if (stringUrl === CREATE_URL) {
      createBodies.push(JSON.parse(await new Response(options.body).text()));
      return jsonResponse({ request_id: `xai-img-${createBodies.length}`, status: "pending" });
    }
    if (stringUrl.startsWith(POLL_URL_PREFIX)) {
      return jsonResponse({ status: "done", video: { url: "https://videos.x.ai/i2v.mp4" } });
    }
    throw new Error(`Unexpected URL: ${stringUrl}`);
  };

  const call = (extra) =>
    handleVideoGeneration({
      body: { model: "xai/grok-imagine-video", prompt: "animate it", ...extra },
      credentials: { apiKey: "xai-key" },
      log: null,
    });

  try {
    const fromString = await call({ image: "https://example.com/frame.jpg" });
    const fromObject = await call({
      image: { url: "data:image/jpeg;base64,AAAA" },
      reference_images: [{ url: "https://example.com/style.jpg" }],
    });
    await call({ image: 42 });

    assert.equal(fromString.success, true);
    assert.equal(fromObject.success, true);
    assert.deepEqual(createBodies[0].image, { url: "https://example.com/frame.jpg" });
    assert.deepEqual(createBodies[1].image, { url: "data:image/jpeg;base64,AAAA" });
    assert.deepEqual(createBodies[1].reference_images, [{ url: "https://example.com/style.jpg" }]);
    assert.equal(createBodies[2].image, undefined);
    assert.equal(createBodies[0].reference_images, undefined);
  } finally {
    globalThis.fetch = originalFetch;
    globalThis.setTimeout = originalSetTimeout;
  }
});

test("handleVideoGeneration routes a source video to xAI edits, or extensions with mode extend", async () => {
  const originalFetch = globalThis.fetch;
  const originalSetTimeout = globalThis.setTimeout;
  const creates = [];

  globalThis.setTimeout = immediateTimeout;
  globalThis.fetch = async (url, options = {}) => {
    const stringUrl = String(url);
    if (options.method === "POST") {
      creates.push({ url: stringUrl, body: JSON.parse(await new Response(options.body).text()) });
      return jsonResponse({ request_id: `xai-vid-${creates.length}`, status: "pending" });
    }
    if (stringUrl.startsWith(POLL_URL_PREFIX)) {
      return jsonResponse({ status: "done", video: { url: "https://videos.x.ai/v2v.mp4" } });
    }
    throw new Error(`Unexpected URL: ${stringUrl}`);
  };

  const call = (extra) =>
    handleVideoGeneration({
      body: { model: "xai/grok-imagine-video", prompt: "make it snow", ...extra },
      credentials: { apiKey: "xai-key" },
      log: null,
    });

  try {
    const edited = await call({
      video: "https://example.com/clip.mp4",
      duration: 6,
      resolution: "720p",
    });
    const extended = await call({ video: { file_id: "file-1" }, mode: "extend", duration: 4 });
    const grokBuildExtend = await handleVideoGeneration({
      body: {
        model: "grok-cli/grok-imagine-video",
        prompt: "x",
        video: "https://e.com/c.mp4",
        mode: "extend",
      },
      credentials: { accessToken: "grok-token" },
      log: null,
    });

    assert.equal(edited.success, true);
    assert.equal(extended.success, true);
    assert.equal(creates[0].url, "https://api.x.ai/v1/videos/edits");
    assert.deepEqual(creates[0].body, {
      model: "grok-imagine-video",
      prompt: "make it snow",
      video: { url: "https://example.com/clip.mp4" },
    });
    assert.equal(grokBuildExtend.status, 400);
    assert.equal(creates.length, 2, "Grok Build extend never reaches the proxy");
    assert.equal(creates[1].url, "https://api.x.ai/v1/videos/extensions");
    assert.deepEqual(creates[1].body, {
      model: "grok-imagine-video",
      prompt: "make it snow",
      video: { file_id: "file-1" },
      duration: 4,
    });
  } finally {
    globalThis.fetch = originalFetch;
    globalThis.setTimeout = originalSetTimeout;
  }
});

test("handleVideoGeneration rejects a malformed xAI source video before creating a job", async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url) => {
    calls.push(String(url));
    throw new Error(`Unexpected URL: ${String(url)}`);
  };

  try {
    const result = await handleVideoGeneration({
      body: { model: "xai/grok-imagine-video", prompt: "make it snow", video: 42 },
      credentials: { apiKey: "xai-key" },
      log: null,
    });

    assert.equal(result.success, false);
    assert.equal(result.status, 400);
    assert.match(result.error, /^video must be/);
    assert.equal(calls.length, 0, "no text-to-video job is created for a malformed video");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleVideoGeneration rejects a malformed Grok Build extend video before creating a job", async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url) => {
    calls.push(String(url));
    throw new Error(`Unexpected URL: ${String(url)}`);
  };

  try {
    const result = await handleVideoGeneration({
      body: { model: "grok-cli/grok-imagine-video", prompt: "x", video: 42, mode: "extend" },
      credentials: { accessToken: "grok-token" },
      log: null,
    });

    assert.equal(result.success, false);
    assert.equal(result.status, 400);
    assert.match(result.error, /^video must be/);
    assert.equal(calls.length, 0, "a malformed extend video never reaches the proxy");
  } finally {
    globalThis.fetch = originalFetch;
  }
});
