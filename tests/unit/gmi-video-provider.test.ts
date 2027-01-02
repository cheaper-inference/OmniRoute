import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-video-gmi-"));

const { handleVideoGeneration } = await import("../../open-sse/handlers/videoGeneration.ts");
const { VIDEO_PROVIDERS } = await import("../../open-sse/config/videoRegistry.ts");
const { APIKEY_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { isVideoPromptOptional } =
  await import("../../src/app/api/v1/_shared/videoModelResolution.ts");
const { isPrimaryLlmProviderEntry } =
  await import("../../src/app/(dashboard)/dashboard/providers/providerPageUtils.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

const GMI_ORIGIN = "https://console.gmicloud.ai";
const QUEUE = "/api/v1/ie/requestqueue/apikey/requests";
const API_KEY = "gmi-test-key";

type Seen = { method: string; path: string; auth?: string; body?: unknown };

let seen: Seen[] = [];
let polls: unknown[] = [];
let logs: string[] = [];

const server = createServer((req, res) => {
  let raw = "";
  req.on("data", (chunk) => (raw += chunk));
  req.on("end", () => {
    seen.push({
      method: req.method ?? "",
      path: req.url ?? "",
      auth: req.headers.authorization,
      body: raw ? JSON.parse(raw) : undefined,
    });
    const reply =
      req.method === "POST"
        ? { request_id: "req-1", status: "queued" }
        : polls.length > 1
          ? polls.shift()
          : polls[0];
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(reply));
  });
});

const realFetch = globalThis.fetch;
const requested: string[] = [];

test.before(async () => {
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const loopback = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  globalThis.fetch = (input, init) => {
    const url = String(input);
    requested.push(url);
    assert.ok(url.startsWith(`${GMI_ORIGIN}/`), `unexpected host: ${url}`);
    return realFetch(url.replace(GMI_ORIGIN, loopback), init);
  };
});

test.after(() => {
  globalThis.fetch = realFetch;
  server.close();
  resetDbInstance();
});

function generate(
  replies: unknown[],
  body: Record<string, unknown> = {},
  extra: Record<string, unknown> = {}
) {
  seen = [];
  logs = [];
  polls = replies;
  const record = (...args: unknown[]) => void logs.push(JSON.stringify(args));
  return handleVideoGeneration({
    body: {
      model: "gmi-serving/kling-3.0-turbo-t2v",
      prompt: "a heron over a lake",
      poll_interval_ms: 500,
      ...body,
    },
    credentials: { apiKey: API_KEY },
    log: { info: record, warn: record, error: record },
    ...extra,
  });
}

const urlOf = (result: unknown) =>
  (result as { data: { data: { url: string }[] } }).data.data[0].url;

test("GMI Cloud is registered as a video provider", () => {
  assert.deepEqual(
    VIDEO_PROVIDERS["gmi-serving"]?.models.map((model) => model.id),
    ["kling-3.0-turbo-t2v", "happyhorse-1.1-t2v", "kling-3.0-turbo-i2v", "happyhorse-1.1-i2v"]
  );
  assert.deepEqual(APIKEY_PROVIDERS["gmi-serving"].serviceKinds, ["llm", "video"]);
});

test("GMI Cloud stays in the dashboard's LLM providers section", () => {
  const provider = APIKEY_PROVIDERS["gmi-serving"];
  assert.ok(isPrimaryLlmProviderEntry({ providerId: "gmi-serving", provider } as never));
});

test("submits to the request queue, polls through queued and processing, returns the video", async () => {
  const result = await generate(
    [
      { status: "queued" },
      { status: "processing", outcome: null },
      { status: "success", outcome: { media_urls: [{ url: "https://cdn.invalid/a.mp4" }] } },
    ],
    { duration: 10, resolution: "720p", aspect_ratio: "16:9" }
  );

  assert.equal(result.success, true);
  assert.equal(urlOf(result), "https://cdn.invalid/a.mp4");
  assert.deepEqual(seen[0], {
    method: "POST",
    path: QUEUE,
    auth: `Bearer ${API_KEY}`,
    body: {
      model: "kling-3.0-turbo-t2v",
      payload: {
        prompt: "a heron over a lake",
        duration: "10",
        resolution: "720p",
        aspect_ratio: "16:9",
      },
    },
  });
  assert.deepEqual(
    seen.slice(1).map((call) => `${call.method} ${call.path} ${call.auth}`),
    Array(3).fill(`GET ${QUEUE}/req-1 Bearer ${API_KEY}`)
  );
  assert.ok(!logs.join("\n").includes(API_KEY), "the key must not be logged");
});

test("keeps HappyHorse duration numeric and reads the other documented result shapes", async () => {
  for (const outcome of [
    { media_urls: ["https://cdn.invalid/b.mp4"] },
    {
      thumbnail_image_url: "https://cdn.invalid/thumb.mp4",
      video_url: "https://cdn.invalid/b.mp4",
    },
  ]) {
    const result = await generate([{ status: "success", outcome }], {
      model: "gmi-serving/happyhorse-1.1-t2v",
      duration: 5,
    });
    assert.equal(urlOf(result), "https://cdn.invalid/b.mp4");
    assert.deepEqual(seen[0].body, {
      model: "happyhorse-1.1-t2v",
      payload: { prompt: "a heron over a lake", duration: 5 },
    });
  }
});

test("keeps a duration sent as text", async () => {
  const done = { status: "success", outcome: { video_url: "https://cdn.invalid/d.mp4" } };
  for (const [model, expected] of [
    ["kling-3.0-turbo-t2v", "10"],
    ["happyhorse-1.1-t2v", 10],
  ] as const) {
    await generate([done], { model: `gmi-serving/${model}`, duration: "10" });
    assert.deepEqual(seen[0].body, {
      model,
      payload: { prompt: "a heron over a lake", duration: expected },
    });
  }
});

test("sends the input image of an image-to-video model as first_frame", async () => {
  const done = { status: "success", outcome: { video_url: "https://cdn.invalid/e.mp4" } };
  const image = "https://example.com/start.png";
  for (const [model, duration] of [
    ["kling-3.0-turbo-i2v", "5"],
    ["happyhorse-1.1-i2v", 5],
  ] as const) {
    for (const input of [
      { image_url: image },
      { image },
      { first_frame: image },
      { first_frame: image, image_url: "https://example.com/other.png" },
      { first_frame: "   ", image_url: image },
      { first_frame: [], image_url: image },
      { first_frame: {}, image },
    ]) {
      const result = await generate([done], {
        model: `gmi-serving/${model}`,
        duration: 5,
        ...input,
      });
      assert.equal(result.success, true);
      assert.deepEqual(seen[0].body, {
        model,
        payload: { prompt: "a heron over a lake", duration, first_frame: image },
      });
    }
  }
});

test("rejects an image-to-video request without an image before submitting it", async () => {
  for (const model of ["kling-3.0-turbo-i2v", "happyhorse-1.1-i2v"]) {
    for (const input of [
      {},
      { first_frame: "" },
      { first_frame: "   " },
      { first_frame: [] },
      { first_frame: {} },
      { images: ["https://example.com/a.png"] },
    ]) {
      const result = await generate([{ status: "success" }], {
        model: `gmi-serving/${model}`,
        ...input,
      });
      assert.deepEqual(result, {
        success: false,
        status: 400,
        error: `Image input is required for video model: ${model}`,
      });
      assert.equal(seen.length, 0);
    }
  }
});

test("leaves the image fields of a text-to-video request as sent", async () => {
  await generate([{ status: "success", outcome: { video_url: "https://cdn.invalid/f.mp4" } }], {
    image_url: "https://example.com/start.png",
  });
  assert.deepEqual(seen[0].body, {
    model: "kling-3.0-turbo-t2v",
    payload: { prompt: "a heron over a lake", image_url: "https://example.com/start.png" },
  });
});

test("does not require a prompt for GMI Cloud image-to-video models", () => {
  for (const model of ["kling-3.0-turbo-i2v", "happyhorse-1.1-i2v"]) {
    assert.ok(isVideoPromptOptional({ provider: "gmi-serving", model }), model);
  }
  assert.equal(
    isVideoPromptOptional({ provider: "gmi-serving", model: "kling-3.0-turbo-t2v" }),
    false
  );
});

test("reports failed and cancelled jobs", async () => {
  for (const status of ["failed", "cancelled"]) {
    const result = await generate([{ status }]);
    assert.equal(result.success, false);
    assert.equal(result.status, 502);
    assert.equal(seen.length, 2);
  }
});

test("times out a job that never finishes", async () => {
  const result = await generate([{ status: "processing" }], { max_polls: 2 });
  assert.equal(result.success, false);
  assert.equal(result.status, 504);
  assert.equal(seen.length, 3);
});

test("stops polling when the caller aborts", async () => {
  const controller = new AbortController();
  setTimeout(() => controller.abort(), 100);
  const result = await generate([{ status: "processing" }], {}, { signal: controller.signal });
  assert.equal(result.success, false);
  assert.equal(result.status, 499);
  assert.equal(seen.length, 1);
});

test("does not send video jobs to a connection's custom chat base URL", async () => {
  const result = await generate(
    [{ status: "success", outcome: { video_url: "https://cdn.invalid/c.mp4" } }],
    {},
    {
      credentials: {
        apiKey: API_KEY,
        providerSpecificData: { baseUrl: "https://api.gmi-serving.com/v1" },
      },
    }
  );
  assert.equal(result.success, true);
  assert.ok(requested.at(-1)?.startsWith(`${GMI_ORIGIN}${QUEUE}/`));
});
