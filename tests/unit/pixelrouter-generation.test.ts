import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const ownDir = process.env.DATA_DIR ? null : mkdtempSync(join(tmpdir(), "omni-pixelrouter-"));
if (ownDir) process.env.DATA_DIR = ownDir;
const { generatePixelRouter } =
  await import("../../open-sse/handlers/mediaGeneration/pixelrouter.ts");
const { handleImageGeneration } = await import("../../open-sse/handlers/imageGeneration.ts");
const { handleVideoGeneration } = await import("../../open-sse/handlers/videoGeneration.ts");
const db = await import("../../src/lib/db/core.ts");
test.after(() => {
  db.resetDbInstance();
  if (ownDir) rmSync(ownDir, { recursive: true, force: true });
});

const api = "https://pixelrouter.ai/v1/";
const live = { apiKey: "pr_live_" + "a".repeat(64) };
const sandbox = { apiKey: "pr_test_" + "b".repeat(48) };
const image = { sandbox: true, type: "image", model: "bytedance/seedream-5-5", cost_usd: 0.04 };
const video = { sandbox: false, type: "video", model: "alibaba/wan-3-0-video", cost_usd: 0.31 };
const id = "live_332ffb64-8caf-43c4-88bf-1d16dd8b410a";
const funds = { sandbox: false, frozen: false, available_usd: 4, key_remaining_usd: null };
const job = { ...video, id, status: "pending" };
const done = { ...job, status: "completed", output: "https://cdn.example.org/clip.mp4" };
const base = {
  type: "video" as const,
  credentials: live,
  model: video.model,
  body: { prompt: "lake", poll_interval_ms: 1 },
};
type Row = Record<string, unknown>;

function mock(t: test.TestContext, ...responses: (Row | Response | Error)[]) {
  const calls: { url: string; headers: Headers; payload?: Row }[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    assert.equal(init.redirect, "error");
    calls.push({
      url,
      headers: new Headers(init.headers),
      payload: init.body ? JSON.parse(String(init.body)) : undefined,
    });
    const reply = responses.shift();
    if (!reply || reply instanceof Error) throw reply ?? new Error("extra request");
    return reply instanceof Response ? reply : Response.json(reply);
  });
  return calls;
}

test("sandbox image dispatch pins Auto, translates size and resolves relative asset URLs", async (t) => {
  const calls = mock(
    t,
    image,
    image,
    { ...funds, sandbox: true },
    { ...image, id: id.replace("live_", "gen_"), status: "completed", output: "/media/lake.png" }
  );
  const result = await handleImageGeneration({
    body: {
      model: "pixelrouter/auto-image",
      prompt: "lake",
      size: "1792x1024",
      response_format: "url",
      max_cost: 0.09,
    },
    credentials: sandbox,
    log: null,
  });
  assert.equal(result.success, true);
  assert.equal(result.data.data[0].url, "https://pixelrouter.ai/media/lake.png");
  assert.deepEqual(
    calls.map((c) => c.url),
    ["quotes", "quotes", "balance", "generations"].map((p) => api + p)
  );
  assert.deepEqual(calls[0].payload, {
    type: "image",
    model: "auto",
    prompt: "lake",
    aspect_ratio: "16:9",
    max_cost: 0.09,
  });
  assert.deepEqual(calls[1].payload, { ...calls[0].payload, model: image.model, max_cost: 0.04 });
  assert.deepEqual(calls[3].payload, calls[1].payload);
  assert.ok(calls[3].headers.get("idempotency-key"));
  assert.ok(calls.every((c) => c.headers.get("authorization") === "Bearer " + sandbox.apiKey));
});

test("video dispatcher accepts a named model, authenticates only against Pixel Router and polls", async (t) => {
  const calls = mock(t, video, funds, job, done);
  const result = await handleVideoGeneration({
    credentials: { ...live, providerSpecificData: { baseUrl: "https://other.example.org" } },
    body: {
      model: "pixelrouter/" + video.model,
      prompt: "lake",
      duration: "5",
      resolution: "720P",
      aspect_ratio: "16:9",
      poll_interval_ms: 500,
    },
    log: null,
  });
  assert.equal(result.success, true);
  assert.equal(result.costUsd, video.cost_usd);
  assert.deepEqual(result.data.data, [{ url: done.output, format: "mp4" }]);
  assert.deepEqual(
    calls.map((c) => c.url),
    ["quotes", "balance", "generations", "generations/" + id].map((p) => api + p)
  );
  assert.deepEqual(calls[2].payload, {
    model: video.model,
    type: "video",
    prompt: "lake",
    duration: 5,
    resolution: "720p",
    aspect_ratio: "16:9",
    max_cost: 0.31,
  });
});

test("one submit even through transient polling failures or uncertain receipts", async (t) => {
  const calls = mock(
    t,
    video,
    video,
    funds,
    job,
    new Response("", { status: 429 }),
    { ...job, status: "unknown" },
    { ...done, cost_usd: 0.27 }
  );
  const result = await generatePixelRouter({ ...base, model: "auto-video" });
  assert.ok(result.success);
  assert.equal(result.url, done.output);
  assert.equal(result.costUsd, 0.27);
  assert.equal(calls.filter((c) => c.url === api + "generations").length, 1);
});

test("live images carry the final charge and the caller's cancellation through delivery", async (t) => {
  const controller = new AbortController();
  const quote = { ...image, sandbox: false };
  mock(t, quote, funds, {
    ...done,
    ...quote,
    cost_usd: 0.03,
    output: "https://cdn.example.org/pic.png",
  });
  const result = await generatePixelRouter({
    ...base,
    type: "image",
    model: image.model,
    signal: controller.signal,
    body: { prompt: "lake", messages: [{ content: [{ type: "text", text: "lake" }] }] },
  });
  assert.ok(result.success);
  assert.equal(result.costUsd, 0.03);
  assert.equal(result.deliverySignal.aborted, false);
  controller.abort();
  assert.equal(result.deliverySignal.aborted, true);
});

test("sandbox sample prices never count as an actual charge", async (t) => {
  mock(
    t,
    image,
    { ...funds, sandbox: true },
    {
      ...image,
      id: id.replace("live_", "gen_"),
      status: "completed",
      output: "/media/lake.png",
    }
  );
  const result = await generatePixelRouter({
    type: "image",
    model: image.model,
    credentials: sandbox,
    body: { prompt: "lake" },
  });
  assert.ok(result.success);
  assert.equal(result.costUsd, 0);
});

test("text-only preflight rejects image aliases and message parts before quoting", async (t) => {
  const calls = mock(t);
  const url = "https://example.org/reference.png";
  for (const reference of [
    { image_urls: [url] },
    { imageUrls: [url] },
    { imageUrl: url },
    { mask_url: url },
    { provider_options: { image_urls: [url] } },
    { messages: [{ content: "hi" }, { content: [{ type: "image_url", image_url: { url } }] }] },
    { messages: [{ content: [{ type: "input_image", image_url: url }] }] },
  ]) {
    for (const type of ["image", "video"] as const) {
      const result = await generatePixelRouter({
        ...base,
        type,
        model: type === "image" ? image.model : video.model,
        body: { prompt: "lake", ...reference },
      });
      assert.ok("error" in result && result.status === 400);
      assert.match(result.error, /text prompts only/);
      assert.ok(!("stopFallback" in result));
    }
  }
  assert.equal(calls.length, 0);
});

test("invalid keys, unsupported inputs, and sandbox-only constraints stop before network access", async (t) => {
  const calls = mock(t);
  for (const changes of [
    { credentials: {} },
    { body: { prompt: "lake", n: 2 } },
    { body: { prompt: "lake", image: "https://example.org/pic" } },
    { body: { prompt: "lake", duration: 1.5 } },
    { credentials: sandbox, body: { prompt: "lake", duration: 5 } },
    { body: { prompt: "lake", max_cost: 0 } },
    { body: { prompt: "lake", size: "unknown" } },
    { body: {} },
  ])
    assert.equal((await generatePixelRouter({ ...base, ...changes })).success, false);
  assert.equal(calls.length, 0);
});

for (const [name, replies] of Object.entries({
  "higher pinned price": [video, { ...video, cost_usd: 0.42 }],
  "wrong account mode": [image],
  "wrong type": [{ ...video, type: "image" }],
  "over operator cap": [{ ...video, cost_usd: 3 }],
  "negative price": [{ ...video, cost_usd: -1 }],
  "incorrect wallet": [video, video, { ...funds, frozen: true }],
  "insufficient funds": [video, video, { ...funds, available_usd: 0 }],
  "key limit": [video, video, { ...funds, key_remaining_usd: 0 }],
  "cap error": [Response.json({ code: "max_cost_exceeded", error: live.apiKey }, { status: 422 })],
})) {
  test(name + " prevents submission", async (t) => {
    const calls = mock(t, ...replies);
    const result = await generatePixelRouter({
      ...base,
      model: "auto-video",
      body: { ...base.body, max_cost: 100 },
    });
    assert.equal(result.success, false);
    assert.ok(!("stopFallback" in result));
    assert.ok(!JSON.stringify(result).includes(live.apiKey));
    assert.equal(calls[0].payload?.max_cost, 2);
    assert.ok(calls.every((c) => c.url !== api + "generations"));
  });
}

for (const [name, reply] of Object.entries({
  "uncertain response": new Error(live.apiKey),
  "server error": new Response("", { status: 503 }),
  "submit timeout": new Response("", { status: 408 }),
  "idempotency conflict": new Response("", { status: 409 }),
  "unsafe URL": { ...done, output: "http://example.org" },
  "wrong model": { ...done, model: image.model },
  "receipt path": { ...done, id: "../../balance" },
  "wrong mode": { ...done, sandbox: true },
  "oversized payload": new Response("X".repeat(262145)),
})) {
  test(name + " stops after one submit and keeps diagnostics private", async (t) => {
    const calls = mock(t, video, funds, reply);
    const result = await generatePixelRouter(base);
    assert.ok("error" in result && !result.retryable && !result.error.includes(live.apiKey));
    assert.ok("stopFallback" in result && result.stopFallback);
    assert.equal(calls.length, 3);
  });
}

for (const [name, replies] of Object.entries({
  "refused for balance": [Response.json({ error: live.apiKey }, { status: 402 })],
  "refused input": [Response.json({ error: live.apiKey }, { status: 422 })],
  "rate limited": [new Response(live.apiKey, { status: 429 })],
  "failed at submit": [{ ...job, status: "failed", error: live.apiKey }],
  "failed while polling": [job, { ...job, status: "failed", error: live.apiKey }],
  "failed and refunded": [job, { ...job, status: "failed", refunded: true }],
})) {
  test(name + " leaves the next target free after one submit", async (t) => {
    const calls = mock(t, video, funds, ...replies);
    const result = await generatePixelRouter(base);
    assert.ok("error" in result && !result.retryable && !result.error.includes(live.apiKey));
    assert.ok(!("stopFallback" in result));
    assert.equal(calls.filter((c) => c.url === api + "generations").length, 1);
  });
}

test("a failed job that kept the charge stops the fallback", async (t) => {
  const calls = mock(t, video, funds, job, { ...job, status: "failed", refunded: false });
  const result = await generatePixelRouter(base);
  assert.ok("error" in result && result.status === 502);
  assert.ok("stopFallback" in result && result.stopFallback);
  assert.equal(calls.filter((c) => c.url === api + "generations").length, 1);
});

test("a refused receipt read after submission still stops the fallback", async (t) => {
  mock(t, video, funds, job, new Response("", { status: 402 }));
  const result = await generatePixelRouter(base);
  assert.ok("error" in result && result.status === 402);
  assert.ok("stopFallback" in result && result.stopFallback);
});

test("receipt identity cannot change between status reads", async (t) => {
  const calls = mock(t, video, funds, job, { ...done, id: id.replace("332f", "99aa") });
  const result = await generatePixelRouter(base);
  assert.ok("error" in result && result.status === 502);
  assert.ok("stopFallback" in result && result.stopFallback);
  assert.equal(calls.length, 4);
});

test("caller abort prevents submission", async (t) => {
  const calls = mock(t);
  const result = await generatePixelRouter({ ...base, signal: AbortSignal.abort() });
  assert.ok("error" in result && result.status === 499);
  assert.equal(calls.length, 0);
});

test("poll incomplete receipts without relaxing final price checks", async (t) => {
  mock(t, video, funds, { id, status: "pending", sandbox: false }, done);
  const result = await generatePixelRouter(base);
  assert.ok(result.success);
  assert.equal(result.costUsd, video.cost_usd);
});
test("reject unsupported direct and nested options before any upstream call", async (t) => {
  const calls = mock(t);
  for (const key of ["operation", "output_count", "pose_image", "auto_fallback", "webhook_url"]) {
    for (const field of [{ [key]: true }, { provider_options: { [key]: false } }]) {
      const result = await generatePixelRouter({ ...base, body: { ...base.body, ...field } });
      assert.ok("error" in result && result.status === 400);
    }
  }
  assert.equal(calls.length, 0);
});
