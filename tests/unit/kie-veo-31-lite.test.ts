import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { dataUrl, installFakeKie, KIE_KEY, pngBytes } from "./_helpers/fakeKie.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-kie-veo-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "kie-veo-test-secret";
process.env.JWT_SECRET = process.env.JWT_SECRET || "kie-veo-test-jwt-secret-0123456789abcdef";

const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { getVideoProvider } = await import("../../open-sse/config/videoRegistry.ts");
const { handleVideoGeneration } = await import("../../open-sse/handlers/videoGeneration.ts");
const videoRoute = await import("../../src/app/api/v1/videos/generations/route.ts");

const LITE = "veo/veo-3-1-lite";
const RETIRED = ["veo/veo-3-1", "veo/veo-3-1-fast"];
const PROMPT = "the boat drifts away";
const [A, B, C] = ["a", "b", "c"].map((name) => `https://photos.example/${name}.png`);

type Result = {
  success: boolean;
  status?: number;
  error?: unknown;
  data?: { data: Array<{ url: string }> };
};

async function generate(model: string, body: Record<string, unknown> = {}): Promise<Result> {
  return (await handleVideoGeneration({
    body: { model: `kie/${model}`, prompt: PROMPT, ...body },
    credentials: { apiKey: KIE_KEY },
    log: null,
  })) as Result;
}

function postVideo(model: string) {
  return videoRoute.POST(
    new Request("http://localhost/api/v1/videos/generations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model, prompt: PROMPT }),
    })
  );
}

test.after(async () => {
  await waitForCallLogSaves(2000);
  core.closeDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("KIE lists Veo 3.1 Lite and none of the tiers it closed", () => {
  const ids = (getVideoProvider("kie")?.models ?? []).map((entry) => entry.id);
  assert.deepEqual(
    ids.filter((id) => id.startsWith("veo/")),
    [LITE]
  );
});

const CASES: Array<{
  name: string;
  body: Record<string, unknown>;
  input: Record<string, unknown>;
}> = [
  { name: "a prompt alone", body: {}, input: {} },
  {
    name: "settings go in the documented types and sound is not a field",
    body: { duration: "6", aspect_ratio: "9:16", sound: true, input: { resolution: "1080p" } },
    input: { duration: 6, aspect_ratio: "9:16", resolution: "1080p" },
  },
  {
    name: "one photo opens the video",
    body: { image_url: A },
    input: { image_urls: [A], generation_type: "FIRST_AND_LAST_FRAMES_2_VIDEO" },
  },
  {
    name: "two photos are the first and last frames",
    body: { first_frame: A, last_frame: B, duration: 8 },
    input: { duration: 8, image_urls: [A, B], generation_type: "FIRST_AND_LAST_FRAMES_2_VIDEO" },
  },
];

for (const { name, body, input } of CASES) {
  test(`KIE Veo 3.1 Lite: ${name}`, async (t) => {
    const kie = installFakeKie();
    t.after(kie.restore);
    const result = await generate(LITE, body);
    assert.equal(result.success, true, String(result.error));
    assert.deepEqual(kie.jobs, [
      {
        url: "https://api.kie.ai/api/v1/jobs/createTask",
        payload: { model: "veo-3-1", input: { model: "veo3_lite", prompt: PROMPT, ...input } },
      },
    ]);
    assert.deepEqual(kie.uploads, [], "a link is passed along, never uploaded");
  });
}

test("KIE Veo 3.1 Lite photos sent as bytes are uploaded and arrive as links", async (t) => {
  const kie = installFakeKie();
  t.after(kie.restore);
  await generate(LITE, { image: dataUrl(pngBytes(1)), last_frame: dataUrl(pngBytes(2)) });
  assert.deepEqual(kie.jobs[0].payload.input, {
    model: "veo3_lite",
    prompt: PROMPT,
    image_urls: ["https://tempfile.example/1.png", "https://tempfile.example/2.png"],
    generation_type: "FIRST_AND_LAST_FRAMES_2_VIDEO",
  });
});

test("KIE Veo 3.1 Lite returns the video in the resolution asked for", async (t) => {
  const asked = "https://cdn.example/1080p.mp4";
  const kie = installFakeKie({
    resultJson: { data: { result_urls: [asked], origin_urls: ["https://cdn.example/720p.mp4"] } },
  });
  t.after(kie.restore);
  const result = await generate(LITE, { input: { resolution: "1080p" } });
  assert.deepEqual(
    result.data?.data.map((video) => video.url),
    [asked]
  );
});

const REFUSALS: Array<[string, Record<string, unknown>, RegExp]> = [
  ["a duration off the page", { duration: 5 }, /duration/],
  ["an aspect ratio off the page", { aspect_ratio: "1:1" }, /aspect_ratio/],
  ["a third photo", { image_urls: [A, B, C] }, /at most 2/],
  ["another tier through input", { input: { model: "veo3" } }, /model/],
  ["photos through input", { input: { image_urls: [A] } }, /image_urls/],
];

for (const [name, body, message] of REFUSALS) {
  test(`KIE Veo 3.1 Lite refuses ${name} before calling KIE`, async (t) => {
    const kie = installFakeKie();
    t.after(kie.restore);
    const result = await generate(LITE, body);
    assert.equal(result.status, 400);
    assert.match(String(result.error), message);
    assert.deepEqual(kie.urls, []);
  });
}

for (const model of RETIRED) {
  test(`a request that still names ${model} is refused and told what to use`, async (t) => {
    const kie = installFakeKie();
    t.after(kie.restore);
    for (const body of [{}, { image_url: A }]) {
      const result = await generate(model, body);
      assert.equal(result.status, 400);
      assert.ok(String(result.error).includes(`kie/${model} `), String(result.error));
      assert.ok(String(result.error).includes(`kie/${LITE}`), String(result.error));
    }
    assert.deepEqual(kie.urls, [], "a closed tier never reaches KIE");
  });
}

test("a saved combo skips a closed tier and never sends it to KIE", async (t) => {
  await createProviderConnection({ provider: "kie", authType: "apikey", apiKey: KIE_KEY });
  await createCombo({
    name: "veo-with-backup",
    strategy: "priority",
    models: ["kie/veo/veo-3-1-fast", "kie/wan/2-7-text-to-video"],
  });
  await createCombo({
    name: "veo-alone",
    strategy: "priority",
    models: ["kie/veo/veo-3-1-fast"],
  });
  const kie = installFakeKie();
  t.after(kie.restore);

  const served = await postVideo("veo-with-backup");
  assert.equal(served.status, 200);
  assert.deepEqual(
    kie.jobs.map((job) => job.payload.model),
    ["wan/2-7-text-to-video"]
  );

  const refused = await postVideo("veo-alone");
  assert.equal(refused.status, 400);
  assert.match(await refused.text(), /no usable targets/);
  assert.equal(kie.jobs.length, 1, "nothing was sent for the closed tier");

  // Outside a combo the same name gets the answer that says what to use.
  const direct = await postVideo("kie/veo/veo-3-1-fast");
  assert.equal(direct.status, 400);
  assert.match(await direct.text(), /kie\/veo\/veo-3-1-lite/);
  assert.equal(kie.jobs.length, 1);
});
