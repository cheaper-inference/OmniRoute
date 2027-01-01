import assert from "node:assert/strict";
import test from "node:test";
import { getVideoProvider } from "../../open-sse/config/videoRegistry.ts";
import { handleVideoGeneration } from "../../open-sse/handlers/videoGeneration.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { dataUrl, installFakeKie, KIE_KEY, pngBytes } from "./_helpers/fakeKie.ts";

const PROMPT = "the boat drifts away";
const [A, B, C] = ["a", "b", "c"].map((name) => `https://photos.example/${name}.png`);
const TEXT_INPUT = { prompt: PROMPT, duration: "5", aspect_ratio: "16:9", sound: false };

type Result = { success: boolean; status?: number; error?: unknown };

async function generate(model: string, body: Record<string, unknown> = {}): Promise<Result> {
  return (await handleVideoGeneration({
    body: { model: `kie/${model}`, prompt: PROMPT, ...body },
    credentials: { apiKey: KIE_KEY },
    log: null,
  })) as Result;
}

test.after(async () => {
  await waitForCallLogSaves(2000);
  resetDbInstance();
});

const CASES: Array<{
  model: string;
  name: string;
  body: Record<string, unknown>;
  input: Record<string, unknown>;
}> = [
  {
    model: "kling-3.0/video",
    name: "one photo opens the video",
    body: { image_url: A },
    input: { mode: "std", duration: "5", sound: false, image_urls: [A], multi_shots: false },
  },
  {
    model: "kling-3.0/video",
    name: "two photos are the first and last frames",
    body: {
      first_frame: A,
      last_frame: B,
      duration: 10,
      aspect_ratio: "9:16",
      sound: true,
      input: { mode: "pro" },
    },
    input: {
      mode: "pro",
      duration: "10",
      aspect_ratio: "9:16",
      sound: true,
      image_urls: [A, B],
      multi_shots: false,
    },
  },
  {
    model: "grok-imagine/image-to-video",
    name: "photos are references, in order",
    body: { image_urls: [A, B, C], duration: "8", input: { resolution: "720p", mode: "fun" } },
    input: { resolution: "720p", mode: "fun", duration: "8", image_urls: [A, B, C] },
  },
  {
    model: "happyhorse/image-to-video",
    name: "the photo goes in a list and the duration is a number",
    body: { image: A, duration: "7" },
    input: { duration: 7, image_urls: [A] },
  },
  {
    model: "hailuo/2-3-image-to-video-pro",
    name: "the photo goes as text, with the required settings",
    body: { image: A },
    input: { resolution: "768P", duration: "6", image_url: A },
  },
  {
    model: "wan/2-7-image-to-video",
    name: "one photo is the first frame",
    body: { image_urls: [A] },
    input: { first_frame_url: A },
  },
  {
    model: "wan/2-7-image-to-video",
    name: "two photos are the first and last frames",
    body: { image: A, last_frame_url: B, duration: 5, input: { seed: 3, resolution: "720p" } },
    input: { seed: 3, resolution: "720p", duration: 5, first_frame_url: A, last_frame_url: B },
  },
  {
    model: "wan/2-7-image-to-video",
    name: "the same photo opens and closes the video",
    body: { image_url: A, last_frame: A },
    input: { first_frame_url: A, last_frame_url: A },
  },
  {
    model: "kling-3.0/video",
    name: "the same photo opens and closes the video",
    body: { image_url: A, last_frame: A },
    input: { mode: "std", duration: "5", sound: false, image_urls: [A, A], multi_shots: false },
  },
];

for (const { model, name, body, input } of CASES) {
  test(`KIE ${model}: ${name}`, async (t) => {
    const kie = installFakeKie();
    t.after(kie.restore);
    const result = await generate(model, body);
    assert.equal(result.success, true);
    assert.deepEqual(kie.jobs, [
      {
        url: "https://api.kie.ai/api/v1/jobs/createTask",
        payload: { model, input: { prompt: PROMPT, ...input } },
      },
    ]);
    assert.deepEqual(kie.uploads, [], "a link is passed along, never uploaded");
  });
}

test("KIE video photos sent as bytes are uploaded and arrive as links", async (t) => {
  const kie = installFakeKie();
  t.after(kie.restore);
  await generate("wan/2-7-image-to-video", {
    first_frame: dataUrl(pngBytes(1)),
    end_image: dataUrl(pngBytes(2)),
  });
  assert.deepEqual(
    kie.uploads.map((upload) => upload.bytes),
    [pngBytes(1), pngBytes(2)]
  );
  assert.deepEqual(kie.jobs[0].payload.input, {
    prompt: PROMPT,
    first_frame_url: "https://tempfile.example/1.png",
    last_frame_url: "https://tempfile.example/2.png",
  });
});

test("a KIE video request without a photo is unchanged for every catalog model", async (t) => {
  const kie = installFakeKie();
  t.after(kie.restore);
  // Veo 3.1 Lite follows its own page without a photo too: see kie-veo-31-lite.test.ts.
  const models = (getVideoProvider("kie")?.models ?? [])
    .map((entry) => entry.id)
    .filter((id) => id !== "veo/veo-3-1-lite");
  assert.ok(models.length >= 14);
  for (const model of models) await generate(model, { input: { mode: "pro" } });
  assert.deepEqual(
    kie.jobs.map((job) => job.payload),
    models.map((model) => ({ model, input: TEXT_INPUT }))
  );
});

test("KIE video models without a documented photo field are left as they were", async (t) => {
  const kie = installFakeKie();
  t.after(kie.restore);
  const models = ["bytedance/seedance-2", "sora-2-image-to-video"];
  models.push("wan/2-7-text-to-video", "happyhorse/text-to-video");
  for (const model of models) await generate(model, { image_url: A, last_frame: B });
  assert.deepEqual(
    kie.jobs.map((job) => job.payload),
    models.map((model) => ({ model, input: TEXT_INPUT }))
  );
});

for (const [label, model, body, message] of [
  ["a third photo", "kling-3.0/video", { image_urls: [A, B, C] }, /at most 2 source photos/],
  ["a second photo", "hailuo/2-3-image-to-video-pro", { image_urls: [A, B] }, /at most 1 source/],
  ["a last frame", "happyhorse/image-to-video", { image: A, last_frame: B }, /not accept a last/],
  ["a last frame alone", "wan/2-7-image-to-video", { last_frame: B }, /needs a first frame/],
  ["a duration", "hailuo/2-3-image-to-video-pro", { image: A, duration: 7 }, /settings .*duration/],
  ["a duration", "grok-imagine/image-to-video", { image: A, duration: 5 }, /settings .*duration/],
  ["a ratio", "kling-3.0/video", { image: A, aspect_ratio: "4:3" }, /settings .*aspect_ratio/],
  ["a photo path", "kling-3.0/video", { image: "/etc/hostname" }, /links or base64/],
] as Array<[string, string, Record<string, unknown>, RegExp]>) {
  test(`KIE ${model} refuses ${label} it does not document, before the paid job`, async (t) => {
    const kie = installFakeKie();
    t.after(kie.restore);
    const result = await generate(model, body);
    assert.equal(result.status, 400);
    assert.match(String(result.error), message);
    assert.deepEqual(kie.urls, []);
  });
}

test("KIE video input options cannot replace the photos or computed values", async (t) => {
  const kie = installFakeKie();
  t.after(kie.restore);
  for (const key of ["image_urls", "image_url", "prompt", "duration", "sound", "multi_shots"]) {
    const result = await generate("kling-3.0/video", { image: A, input: { [key]: "other" } });
    assert.equal(result.status, 400, key);
    assert.match(String(result.error), new RegExp(`Invalid input .*: ${key}$`));
  }
  assert.deepEqual(kie.urls, []);
});
