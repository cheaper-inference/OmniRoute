import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";

const { handleVideoGeneration } = await import("../../open-sse/handlers/videoGeneration.ts");
const { VIDEO_PROVIDERS, parseVideoModel } = await import("../../open-sse/config/videoRegistry.ts");
const { APIKEY_PROVIDERS, VIDEO_PROVIDER_IDS } =
  await import("../../src/shared/constants/providers.ts");
const { isPrimaryLlmProviderEntry } =
  await import("../../src/app/(dashboard)/dashboard/providers/providerPageUtils.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

const AMR_ORIGIN = "https://api.aimodelrouter.ai";
const SUBMIT_PATH = "/v1/videos/generations";
const TEST_KEY = "amr_live_fixture_test_token";

type SeenCall = {
  method: string;
  path: string;
  auth?: string;
  body?: unknown;
};

let seen: SeenCall[] = [];
let requestedUrls: string[] = [];
let polls: unknown[] = [];
let logs: string[] = [];
let submitReply: { status: number; payload: unknown } = {
  status: 202,
  payload: { task_id: "vid_amr_0123456789abcdef", status: "queued" },
};
let meReply: { status: number; payload: unknown } = {
  status: 200,
  payload: { account: { id: 1 } },
};

const server = createServer((req, res) => {
  let raw = "";
  req.on("data", (chunk) => (raw += chunk));
  req.on("end", () => {
    const path = req.url ?? "";
    seen.push({
      method: req.method ?? "",
      path,
      auth: req.headers.authorization,
      body: raw ? JSON.parse(raw) : undefined,
    });
    if (path === "/v1/account/me") {
      res.writeHead(meReply.status, { "content-type": "application/json" });
      res.end(JSON.stringify(meReply.payload));
      return;
    }
    if (req.method === "POST") {
      res.writeHead(submitReply.status, { "content-type": "application/json" });
      res.end(JSON.stringify(submitReply.payload));
      return;
    }
    const nextPoll = polls.length > 1 ? polls.shift() : polls[0];
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(nextPoll));
  });
});

const realFetch = globalThis.fetch;
let loopbackOrigin = "";

test.before(async () => {
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  loopbackOrigin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  globalThis.fetch = (input, init) => {
    const url = String(input);
    requestedUrls.push(url);
    assert.ok(url.startsWith(`${AMR_ORIGIN}/`), `unexpected outbound host: ${url}`);
    return realFetch(url.replace(AMR_ORIGIN, loopbackOrigin), init);
  };
});

test.after(async () => {
  globalThis.fetch = realFetch;
  server.close();
  await waitForCallLogSaves(10_000);
  resetDbInstance();
});

function generate(
  pollReplies: unknown[],
  body: Record<string, unknown> = {},
  extra: Record<string, unknown> = {}
) {
  seen = [];
  requestedUrls = [];
  logs = [];
  polls = pollReplies;
  submitReply = {
    status: 202,
    payload: { task_id: "vid_amr_0123456789abcdef", status: "queued" },
  };
  const record = (...args: unknown[]) => void logs.push(JSON.stringify(args));
  return handleVideoGeneration({
    body: {
      model: "aimodelrouter/bytedance/seedance-2.6",
      prompt: "cinematic ocean sunrise with ambient waves",
      poll_interval_ms: 50,
      ...body,
    },
    credentials: { apiKey: TEST_KEY },
    log: { info: record, warn: record, error: record },
    ...extra,
  });
}

const urlOf = (result: unknown) =>
  (result as { data: { data: { url: string }[] } }).data.data[0].url;

test("AI Model Router is registered as a video-only provider with its 5 live Seedance SKUs", () => {
  assert.deepEqual(
    VIDEO_PROVIDERS.aimodelrouter?.models.map((model) => model.id),
    [
      "bytedance/seedance-2.6",
      "bytedance/seedance-2.5",
      "bytedance/seedance-2.5-flash",
      "bytedance/seedance-2.6-1080p-short",
      "bytedance/seedance-2.6-1080p-long",
    ]
  );
  assert.ok(VIDEO_PROVIDER_IDS.has("aimodelrouter"));
  const provider = APIKEY_PROVIDERS.aimodelrouter;
  assert.deepEqual(provider.serviceKinds, ["video"]);
  assert.equal(provider.alias, "aimodelrouter");
  assert.equal(provider.hasFree, false);
  assert.equal(
    isPrimaryLlmProviderEntry({ providerId: "aimodelrouter", provider } as never),
    false
  );
  assert.deepEqual(parseVideoModel("aimodelrouter/bytedance/seedance-2.5-flash"), {
    provider: "aimodelrouter",
    model: "bytedance/seedance-2.5-flash",
  });
});

test("submits async video task, polls queued -> processing -> succeeded, and returns video_url", async () => {
  const signedUrl = "https://cdn.aimodelrouter.ai/v1/media/clip_01.mp4?exp=1893456000&sig=abc";
  const result = await generate(
    [
      { task_id: "vid_amr_0123456789abcdef", status: "queued", progress: 10 },
      { task_id: "vid_amr_0123456789abcdef", status: "processing", progress: 65 },
      {
        task_id: "vid_amr_0123456789abcdef",
        status: "succeeded",
        progress: 100,
        video_url: signedUrl,
      },
    ],
    { duration: 10, aspect_ratio: "16:9" }
  );

  assert.equal(result.success, true);
  assert.equal(urlOf(result), signedUrl);
  assert.deepEqual(seen[0], {
    method: "POST",
    path: SUBMIT_PATH,
    auth: `Bearer ${TEST_KEY}`,
    body: {
      model: "bytedance/seedance-2.6",
      prompt: "cinematic ocean sunrise with ambient waves",
      seconds: 10,
      aspect_ratio: "16:9",
    },
  });
  assert.deepEqual(
    seen.slice(1).map((call) => `${call.method} ${call.path} ${call.auth}`),
    Array(3).fill(`GET ${SUBMIT_PATH}/vid_amr_0123456789abcdef Bearer ${TEST_KEY}`)
  );
  assert.ok(!logs.join("\n").includes(TEST_KEY), "API key must never appear in logs");
});

test("normalizes OpenAI-like size, string seconds, and image input for image-to-video", async () => {
  const done = {
    task_id: "vid_amr_0123456789abcdef",
    status: "succeeded",
    video_url: "https://cdn.aimodelrouter.ai/v1/media/i2v.mp4",
  };
  const result = await generate([done], {
    model: "aimodelrouter/bytedance/seedance-2.6-1080p-short",
    seconds: "15",
    size: "1080x1920",
    image: "https://images.invalid/first-frame.png",
  });

  assert.equal(result.success, true);
  assert.deepEqual(seen[0].body, {
    model: "bytedance/seedance-2.6-1080p-short",
    prompt: "cinematic ocean sunrise with ambient waves",
    seconds: 15,
    aspect_ratio: "9:16",
    image_url: "https://images.invalid/first-frame.png",
  });
});

test("surfaces sanitized upstream failure messages and handles cancelled jobs", async () => {
  const failed = await generate([
    {
      task_id: "vid_amr_0123456789abcdef",
      status: "failed",
      error: {
        code: "upstream_render_failed",
        message: "Render aborted; reserved credits refunded ($0.00 charged).",
      },
    },
  ]);
  assert.equal(failed.success, false);
  assert.equal(failed.status, 502);
  assert.match(String(failed.error), /upstream_render_failed/);

  const cancelled = await generate([{ task_id: "vid_amr_0123456789abcdef", status: "cancelled" }]);
  assert.equal(cancelled.success, false);
  assert.equal(cancelled.status, 502);
});

test("times out when max_polls is exhausted and stops immediately on caller abort", async () => {
  const timedOut = await generate([{ status: "processing" }], { max_polls: 2 });
  assert.equal(timedOut.success, false);
  assert.equal(timedOut.status, 504);
  assert.equal(seen.length, 3);

  const controller = new AbortController();
  setTimeout(() => controller.abort(), 30);
  const aborted = await generate(
    [{ status: "processing" }],
    { poll_interval_ms: 200 },
    { signal: controller.signal }
  );
  assert.equal(aborted.success, false);
  assert.equal(aborted.status, 499);
});

test("pins HTTPS api.aimodelrouter.ai origin for both video jobs and key validation", async () => {
  const done = {
    task_id: "vid_amr_0123456789abcdef",
    status: "succeeded",
    video_url: "https://cdn.aimodelrouter.ai/v1/media/pinned.mp4",
  };
  const pinnedResult = await generate(
    [done],
    {},
    {
      credentials: {
        apiKey: TEST_KEY,
        providerSpecificData: { baseUrl: "http://untrusted-override.invalid/v1" },
      },
    }
  );
  assert.equal(pinnedResult.success, true);
  assert.deepEqual(requestedUrls, [
    `${AMR_ORIGIN}${SUBMIT_PATH}`,
    `${AMR_ORIGIN}${SUBMIT_PATH}/vid_amr_0123456789abcdef`,
  ]);

  seen = [];
  requestedUrls = [];
  meReply = { status: 200, payload: { account: { id: 42 } } };
  const okCheck = await validateProviderApiKey({
    provider: "aimodelrouter",
    apiKey: TEST_KEY,
    providerSpecificData: { baseUrl: "http://untrusted-override.invalid/v1" },
  });
  assert.equal(okCheck.valid, true);
  assert.deepEqual(requestedUrls, [`${AMR_ORIGIN}/v1/account/me`]);
  assert.equal(seen[0]?.auth, `Bearer ${TEST_KEY}`);

  meReply = { status: 401, payload: { error: { message: "Invalid API key" } } };
  const badCheck = await validateProviderApiKey({
    provider: "aimodelrouter",
    apiKey: "amr_live_bad",
  });
  assert.equal(badCheck.valid, false);
});
