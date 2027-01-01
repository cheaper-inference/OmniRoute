import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-video-job-base-url-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "video-job-base-url-test-secret";

const core = await import("../../src/lib/db/core.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const videoRoute = await import("../../src/app/api/v1/videos/generations/route.ts");

const originalFetch = globalThis.fetch;
const MODEL = "job-video";

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function seed(provider: string, preset: string, baseUrl?: string): Promise<void> {
  await modelsDb.addCustomModel(
    provider,
    MODEL,
    MODEL,
    "manual",
    "video",
    ["videos"],
    undefined,
    {},
    undefined,
    { preset }
  );
  await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: provider,
    apiKey: "test-key",
    ...(baseUrl ? { providerSpecificData: { baseUrl } } : {}),
  });
}

/** Answers the submit with `submitted` and every later call with `finished`; returns the URLs called. */
function stubUpstream(submitted: unknown, finished: unknown): string[] {
  const urls: string[] = [];
  globalThis.fetch = (async (url: unknown) => {
    urls.push(String(url));
    return Response.json(urls.length === 1 ? submitted : finished);
  }) as typeof fetch;
  return urls;
}

function generate(provider: string): Promise<Response> {
  return videoRoute.POST(
    new Request("http://localhost/api/v1/videos/generations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: `${provider}/${MODEL}`, prompt: "a cat", poll_interval_ms: 1 }),
    })
  );
}

const SORA_DONE = {
  id: "job-1",
  status: "completed",
  data: [{ url: "https://cdn.example/a.mp4" }],
};
const AGNES_DONE = { status: "completed", metadata: { url: "https://cdn.example/a.mp4" } };
const MUAPI_DONE = { status: "completed", outputs: ["https://cdn.example/a.mp4"] };

for (const [provider, preset] of [
  ["deepseek", "sora-job"],
  ["groq", "agnes-video-job"],
  ["mistral", "muapi-video-job"],
]) {
  test(`${provider} with ${preset} asks for the base URL when its connection has none`, async () => {
    await seed(provider, preset);
    const urls = stubUpstream({ id: "job-1", video_id: "job-1", request_id: "job-1" }, SORA_DONE);

    const response = await generate(provider);

    assert.equal(response.status, 501);
    const payload = (await response.json()) as { error: { message: string } };
    assert.match(payload.error.message, /not configured for custom provider: /);
    assert.match(payload.error.message, /base URL/);
    assert.deepEqual(urls, []);
  });
}

test("a preset keeps its default address for the provider that owns it", async () => {
  await seed("openai", "sora-job");
  const urls = stubUpstream({ id: "job-1" }, SORA_DONE);

  const response = await generate("openai");

  assert.equal(response.status, 200);
  assert.deepEqual(urls, [
    "https://api.openai.com/v1/videos",
    "https://api.openai.com/v1/videos/job-1",
  ]);
});

for (const [name, preset, baseUrl, submitted, finished, expected] of [
  [
    "with the version",
    "sora-job",
    "https://video.example/v1",
    { id: "job-1" },
    SORA_DONE,
    ["https://video.example/v1/videos", "https://video.example/v1/videos/job-1"],
  ],
  [
    "with the version and a trailing slash",
    "sora-job",
    "https://video.example/proxy/v1/",
    { id: "job-1" },
    SORA_DONE,
    ["https://video.example/proxy/v1/videos", "https://video.example/proxy/v1/videos/job-1"],
  ],
  [
    "without the version",
    "sora-job",
    "https://video.example",
    { id: "job-1" },
    SORA_DONE,
    ["https://video.example/v1/videos", "https://video.example/v1/videos/job-1"],
  ],
  [
    "on a host named like the version",
    "sora-job",
    "https://v1",
    { id: "job-1" },
    SORA_DONE,
    ["https://v1/v1/videos", "https://v1/v1/videos/job-1"],
  ],
  [
    "on a host named like the version, with a port",
    "sora-job",
    "http://v1:8080",
    { id: "job-1" },
    SORA_DONE,
    ["http://v1:8080/v1/videos", "http://v1:8080/v1/videos/job-1"],
  ],
  [
    "with the version, when the status path sits at the root",
    "agnes-video-job",
    "https://video.example/v1",
    { video_id: "job-1" },
    AGNES_DONE,
    [
      "https://video.example/v1/videos",
      `https://video.example/agnesapi?video_id=job-1&model_name=${MODEL}`,
    ],
  ],
  [
    "with a longer version prefix",
    "muapi-video-job",
    "https://video.example/api/v1",
    { request_id: "job-1" },
    MUAPI_DONE,
    [
      `https://video.example/api/v1/${MODEL}`,
      "https://video.example/api/v1/predictions/job-1/result",
    ],
  ],
] as Array<[string, string, string, unknown, unknown, string[]]>) {
  test(`${preset} accepts a base URL ${name}`, async () => {
    const provider = `node-${preset}-${name.replace(/\W+/g, "-")}`;
    await seed(provider, preset, baseUrl);
    const urls = stubUpstream(submitted, finished);

    const response = await generate(provider);

    assert.equal(response.status, 200);
    assert.deepEqual(urls, expected);
  });
}
