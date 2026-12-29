// #18898, for videos: a usage row used to be skipped when one with the same millisecond, model,
// account and key existed. Video rows carry no token counts, so two requests for the same model
// that ended together left one row. Each case sends two requests with the clock stopped: two rows
// per provider attempt means none is lost or doubled.
import test, { mock } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-video-same-ms-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "video-usage-same-ms-test-secret";

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { addCustomModel } = await import("../../src/lib/db/models.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const { closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { POST } = await import("../../src/app/api/v1/videos/generations/route.ts");

const NOW = Date.UTC(2026, 5, 15, 12, 0, 0);
const JOB_MODEL = "wavespeed/alibaba/wan-3.0/text-to-video";
const COMPATIBLE_MODEL = "custom-video/clip-1";
const GATEWAY_MODEL = "cheaperinference/seedance-2.5";
const CLIP = "https://cdn.example.com/clip.mp4";

const originalFetch = globalThis.fetch;
const refusal = () => Response.json({ error: { message: "bad request" } }, { status: 400 });

/** A provider that takes a job and has it ready at the first check. */
function jobReady(_input: unknown, init?: RequestInit): Response {
  const data =
    init?.method === "POST"
      ? { id: "job-1", status: "created" }
      : { id: "job-1", status: "completed", outputs: [CLIP] };
  return Response.json({ code: 200, data });
}

const clipReady = () => Response.json({ data: [{ url: CLIP }] });
const gatewayClipReady = () => Response.json({ videos: [{ url: CLIP }] });

type UsageRow = { provider: string; status: string; timestamp: string; api_key_id: string | null };

function usageRows(): UsageRow[] {
  return getDbInstance()
    .prepare("SELECT provider, status, timestamp, api_key_id FROM usage_history ORDER BY id")
    .all() as UsageRow[];
}

test.before(async () => {
  await addCustomModel("custom-video", "clip-1", "Clip 1", "manual", "chat-completions", [
    "videos",
  ]);
  await createProviderConnection({
    provider: "wavespeed",
    authType: "apikey",
    name: "wavespeed",
    apiKey: "provider-test-key",
    testStatus: "active",
  });
  await createProviderConnection({
    provider: "custom-video",
    authType: "apikey",
    name: "custom-video",
    apiKey: "provider-test-key",
    testStatus: "active",
    providerSpecificData: { baseUrl: "https://video.example.com/v1/videos/generations" },
  });
  await createProviderConnection({
    provider: "cheaperinference",
    authType: "apikey",
    name: "cheaperinference",
    apiKey: "provider-test-key",
    testStatus: "active",
  });
  await createCombo({
    name: "video-pair",
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0 },
    models: [JOB_MODEL, COMPATIBLE_MODEL],
  });
});

test.beforeEach(() => {
  getDbInstance().prepare("DELETE FROM usage_history").run();
  mock.timers.enable({ apis: ["Date"], now: NOW });
});

test.afterEach(() => {
  mock.timers.reset();
  globalThis.fetch = originalFetch;
});

test.after(async () => {
  await closeCallLogSaves();
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

const CASES: Array<{
  name: string;
  model: string;
  upstream: (input: unknown, init?: RequestInit) => Response;
  /** Provider and status of each attempt one request makes. */
  attempts: Array<[string, string]>;
  answer: number;
}> = [
  {
    name: "a finished job",
    model: JOB_MODEL,
    upstream: jobReady,
    attempts: [["wavespeed", "200"]],
    answer: 200,
  },
  {
    name: "a refused job",
    model: JOB_MODEL,
    upstream: refusal,
    attempts: [["wavespeed", "400"]],
    answer: 400,
  },
  {
    name: "a clip from an OpenAI-compatible provider",
    model: COMPATIBLE_MODEL,
    upstream: clipReady,
    attempts: [["custom-video", "200"]],
    answer: 200,
  },
  {
    name: "a refusal from an OpenAI-compatible provider",
    model: COMPATIBLE_MODEL,
    upstream: refusal,
    attempts: [["custom-video", "400"]],
    answer: 400,
  },
  {
    name: "a clip from Cheaper Inference",
    model: GATEWAY_MODEL,
    upstream: gatewayClipReady,
    attempts: [["cheaperinference", "200"]],
    answer: 200,
  },
  {
    name: "a refusal from Cheaper Inference",
    model: GATEWAY_MODEL,
    upstream: refusal,
    attempts: [["cheaperinference", "400"]],
    answer: 400,
  },
  {
    name: "a combo that moves on to its second provider",
    model: "video-pair",
    upstream: (input) =>
      new URL(String(input)).hostname === "video.example.com" ? clipReady() : refusal(),
    attempts: [
      ["custom-video", "200"],
      ["wavespeed", "400"],
    ],
    answer: 200,
  },
];

for (const { name, model, upstream, attempts, answer } of CASES) {
  for (const withKey of [true, false]) {
    const caller = withKey ? "with an API key" : "without an API key";
    test(`two video requests in the same millisecond keep every usage row: ${name}, ${caller}`, async () => {
      const key = withKey ? await createApiKey("Video key", "test") : null;
      globalThis.fetch = async (input, init) => upstream(input, init);

      const statuses = await Promise.all(
        ["first", "second"].map(async (prompt) => {
          const response = await POST(
            new Request("http://localhost/api/v1/videos/generations", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                ...(key && { Authorization: `Bearer ${key.key}` }),
              },
              body: JSON.stringify({ model, prompt, poll_interval_ms: 1 }),
            })
          );
          await response.text();
          return response.status;
        })
      );

      assert.deepEqual(statuses, [answer, answer]);
      const rows = usageRows();
      assert.deepEqual(
        rows.map((row) => [row.provider, row.status]).sort(),
        attempts.flatMap((attempt) => [attempt, attempt]).sort()
      );
      for (const row of rows) {
        assert.equal(row.timestamp, new Date(NOW).toISOString());
        assert.equal(row.api_key_id, key?.id ?? null);
      }
    });
  }
}
