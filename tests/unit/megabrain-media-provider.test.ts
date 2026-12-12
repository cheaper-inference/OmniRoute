import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { handleImageGeneration } from "../../open-sse/handlers/imageGeneration.ts";
import { handleVideoGeneration } from "../../open-sse/handlers/videoGeneration.ts";
import { handleAudioSpeech } from "../../open-sse/handlers/audioSpeech.ts";
import { getImageProvider, parseImageModel } from "../../open-sse/config/imageRegistry.ts";
import { getVideoProvider, parseVideoModel } from "../../open-sse/config/videoRegistry.ts";
import { getSpeechProvider, parseSpeechModel } from "../../open-sse/config/audioRegistry.ts";
import {
  megabrainFailure,
  megabrainImageRef,
  megabrainInput,
  megabrainMediaBaseUrl,
  megabrainOutputUrls,
  megabrainSeconds,
  nearestRatio,
  resetMegabrainCatalog,
  runMegabrainJob,
  type MegabrainMediaModel,
} from "../../open-sse/handlers/mediaGeneration/megabrain.ts";
import { handleMegabrainVideoGeneration } from "../../open-sse/handlers/videoGeneration/megabrainHandler.ts";
import { OAUTH_PROVIDERS } from "../../src/shared/constants/providers/oauth.ts";
import { supportsDualAuthProvider } from "../../src/shared/constants/providers.ts";

const BASE = "https://api.getmegabrain.com/api/gateway/v1";
const FILES = "https://api.getmegabrain.com/api/gateway/v1/media/files";
const PNG_B64 = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).toString("base64");
const originalFetch = globalThis.fetch;
// MegaBrain media is opt-in (#20700, off by default); these tests run with it on, except where noted.
process.env.MEGABRAIN_MEDIA_ENABLED = "true";

// Parameters as GET /media/models lists them (trimmed to what the mapping reads).
const RATIOS = ["auto", "21:9", "16:9", "3:2", "4:3", "5:4", "1:1", "4:5", "3:4", "2:3", "9:16"];
const CATALOG: MegabrainMediaModel[] = [
  {
    id: "nano-banana/edit",
    kind: "image",
    parameters: [
      { name: "prompt", type: "string", required: true },
      { name: "image_urls", type: "url_list", required: true, max: 10 },
      { name: "aspect_ratio", type: "string", values: RATIOS },
      { name: "num_images", type: "integer", min: 1, max: 4 },
      { name: "output_format", type: "string", values: ["jpeg", "png", "webp"] },
    ],
  },
  {
    id: "ideogram/v3",
    kind: "image",
    parameters: [
      { name: "prompt", type: "string", required: true },
      {
        name: "image_size",
        type: "string",
        values: [
          "square_hd",
          "square",
          "portrait_4_3",
          "portrait_16_9",
          "landscape_4_3",
          "landscape_16_9",
        ],
      },
      { name: "style", type: "string", values: ["AUTO", "GENERAL", "REALISTIC", "DESIGN"] },
    ],
  },
  {
    id: "bytedance/seedance-2.5/image-to-video",
    kind: "video",
    parameters: [
      { name: "prompt", type: "string", required: true },
      { name: "first_frame_url", type: "url" },
      { name: "duration", type: "string", values: ["4", "5", "6", "8", "10", "12"] },
      { name: "aspect_ratio", type: "string", values: ["adaptive", "16:9", "9:16", "1:1"] },
      { name: "generate_audio", type: "boolean" },
      { name: "last_frame_url", type: "url" },
    ],
  },
  {
    id: "elevenlabs/tts/v4",
    kind: "audio",
    parameters: [
      { name: "text", type: "string", required: true },
      { name: "voice", type: "string" },
    ],
  },
  {
    id: "google/gemini-3.8-flash-tts",
    kind: "audio",
    parameters: [
      {
        name: "speakers",
        type: "object_list",
        required: true,
        fields: [
          { name: "speaker_id", type: "string", required: true },
          { name: "voice_name", type: "string", values: ["Kore", "Puck"] },
        ],
      },
      { name: "dialogue_turns", type: "object_list", required: true },
    ],
  },
];
const model = (id: string) => CATALOG.find((entry) => entry.id === id) as MegabrainMediaModel;

test.beforeEach(() => resetMegabrainCatalog());
test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

type Seen = {
  submits: Array<{ url: string; headers: Record<string, string>; body: Record<string, unknown> }>;
  polls: number;
  catalogReads: number;
};

/** A fake MegaBrain media API: the catalog, one job that completes on the second poll. */
function fakeMegabrain({
  output = { images: [{ url: `${FILES}/job-1/0` }] } as unknown,
  finalStatus = "COMPLETED",
  submitStatus = 200,
  submitError = null as string | null,
} = {}) {
  const seen: Seen = { submits: [], polls: 0, catalogReads: 0 };
  globalThis.fetch = (async (input: string | URL, init: RequestInit = {}) => {
    const url = String(input);
    const headers = (init.headers ?? {}) as Record<string, string>;
    if (url === `${BASE}/media/models`) {
      seen.catalogReads += 1;
      return Response.json({ data: CATALOG, total_count: CATALOG.length });
    }
    if (init.method === "POST" && url.startsWith(`${BASE}/queue/`)) {
      seen.submits.push({ url, headers, body: JSON.parse(String(init.body)) });
      if (submitError) {
        return Response.json(
          { error: { code: submitStatus, message: submitError } },
          { status: submitStatus }
        );
      }
      return Response.json({ request_id: "job-1", status: "IN_QUEUE" });
    }
    if (url === `${BASE}/queue/requests/job-1/status`) {
      seen.polls += 1;
      return Response.json({
        request_id: "job-1",
        status: seen.polls < 2 ? "IN_PROGRESS" : finalStatus,
      });
    }
    if (url === `${BASE}/queue/requests/job-1`) {
      if (finalStatus === "FAILED") {
        return Response.json(
          {
            error: {
              message: "The prompt was refused by the model's safety filter",
              refunded: true,
            },
          },
          { status: 422 }
        );
      }
      return Response.json(output);
    }
    if (url.startsWith(`${FILES}/`)) {
      return new Response(new Uint8Array([1, 2, 3]), { headers: { "content-type": "audio/mpeg" } });
    }
    throw new Error(`Unexpected URL: ${url}`);
  }) as typeof fetch;
  return seen;
}

test("MegaBrain is one dual-auth card serving text, image, video and speech models", () => {
  assert.deepEqual(OAUTH_PROVIDERS.megabrain.serviceKinds, ["llm", "image", "video", "tts"]);
  assert.equal(supportsDualAuthProvider("megabrain"), true);
  assert.equal("renderhour" in OAUTH_PROVIDERS, false);

  assert.deepEqual(parseImageModel("megabrain/nano-banana-pro"), {
    provider: "megabrain",
    model: "nano-banana-pro",
  });
  assert.equal(getImageProvider("megabrain")?.format, "megabrain-image");
  assert.deepEqual(parseVideoModel("megabrain/kling-video/v3/standard/text-to-video"), {
    provider: "megabrain",
    model: "kling-video/v3/standard/text-to-video",
  });
  assert.equal(getVideoProvider("megabrain")?.format, "megabrain-video");
  assert.equal(parseSpeechModel("megabrain/elevenlabs/tts/v4").provider, "megabrain");
  assert.equal(getSpeechProvider("megabrain")?.format, "megabrain-tts");
  assert.equal(getImageProvider("renderhour"), null);
});

test("OpenAI-style fields map onto the model's own parameters", () => {
  assert.equal(nearestRatio(RATIOS, 1792 / 1024), "16:9");
  assert.equal(nearestRatio(RATIOS, 1024 / 1536), "2:3");
  assert.equal(
    nearestRatio(["square_hd", "portrait_16_9", "landscape_4_3"], 720 / 1280),
    "portrait_16_9"
  );
  assert.equal(nearestRatio(["auto", "adaptive"], 1), undefined);

  assert.deepEqual(
    megabrainInput(
      model("nano-banana/edit"),
      {
        prompt: "a fox",
        n: 9,
        size: "1792x1024",
        quality: "hd",
        response_format: "url",
        output_format: "webp",
      },
      { start: [PNG_B64, "https://example.com/a.png"] }
    ),
    {
      prompt: "a fox",
      output_format: "webp",
      aspect_ratio: "16:9",
      num_images: 4,
      image_urls: [`data:image/png;base64,${PNG_B64}`, "https://example.com/a.png"],
    }
  );
  // An OpenAI value the model does not list is dropped, not sent to be refused.
  assert.deepEqual(
    megabrainInput(model("ideogram/v3"), { prompt: "x", size: "1024x1024", style: "vivid" }, {}),
    { prompt: "x", image_size: "square_hd" }
  );

  assert.equal(megabrainSeconds({ seconds: "8" }), 8);
  assert.equal(megabrainSeconds({ duration: "10s" }), 10);
  assert.equal(megabrainSeconds({}), undefined);
  assert.equal(megabrainImageRef(" https://x.test/a.png "), "https://x.test/a.png");

  assert.deepEqual(
    megabrainOutputUrls({ images: [{ url: "https://a/0" }, { url: "https://a/1" }], seed: 4 }),
    ["https://a/0", "https://a/1"]
  );
  assert.deepEqual(megabrainOutputUrls({ video: { url: "https://a/v" } }), ["https://a/v"]);
});

test("speech input becomes the model's text, or a one-speaker script for Gemini TTS", () => {
  assert.deepEqual(
    megabrainInput(model("elevenlabs/tts/v4"), { input: "Hi", voice: "alloy" }, {}),
    { text: "Hi" }
  );
  assert.deepEqual(
    megabrainInput(model("elevenlabs/tts/v4"), { input: "Hi", voice: "EXAVITQu4vr4xnSDxMaL" }, {}),
    { text: "Hi", voice: "EXAVITQu4vr4xnSDxMaL" }
  );
  assert.deepEqual(
    megabrainInput(model("google/gemini-3.8-flash-tts"), { input: "Hi", voice: "Kore" }, {}),
    {
      speakers: [{ speaker_id: "Speaker 1", voice_name: "Kore" }],
      dialogue_turns: [{ speaker_id: "Speaker 1", text: "Hi" }],
    }
  );
});

test("the media base URL takes a mediaBaseUrl override without a backtracking regex", () => {
  assert.equal(megabrainMediaBaseUrl({}), BASE);
  assert.equal(
    megabrainMediaBaseUrl({
      providerSpecificData: { mediaBaseUrl: "http://localhost:3000/api/gateway/v1///" },
    }),
    "http://localhost:3000/api/gateway/v1"
  );
  const source = readFileSync(
    new URL("../../open-sse/handlers/mediaGeneration/megabrain.ts", import.meta.url),
    "utf8"
  );
  assert.ok(source.includes("stripTrailingSlashes(base)"));
  assert.ok(!source.includes(".replace(/\\/+$/"));
});

test("images: one job is queued with the account's token and polled to its URLs", async () => {
  const seen = fakeMegabrain({
    output: { images: [{ url: `${FILES}/job-1/0` }, { url: `${FILES}/job-1/1` }] },
  });
  const result = await handleImageGeneration({
    body: {
      model: "megabrain/nano-banana/edit",
      prompt: "a fox in the snow",
      n: 2,
      size: "1024x1024",
      image: `data:image/png;base64,${PNG_B64}`,
      poll_interval_ms: 1,
    },
    credentials: { accessToken: "device-code-token" },
    log: null,
  });

  assert.equal(result.success, true);
  assert.deepEqual(
    result.data.data.map((item) => item.url),
    [`${FILES}/job-1/0`, `${FILES}/job-1/1`]
  );
  assert.equal(seen.submits.length, 1);
  assert.equal(seen.submits[0].url, `${BASE}/queue/nano-banana/edit`);
  assert.equal(seen.submits[0].headers.Authorization, "Bearer device-code-token");
  assert.equal(seen.submits[0].headers["X-KILOCODE-FEATURE"], "omniroute");
  assert.deepEqual(seen.submits[0].body, {
    prompt: "a fox in the snow",
    aspect_ratio: "1:1",
    num_images: 2,
    image_urls: [`data:image/png;base64,${PNG_B64}`],
  });
  assert.equal(seen.polls, 2);
});

test("images: MegaBrain's refusal keeps its status and message; unknown models are a 404", async () => {
  fakeMegabrain({
    submitStatus: 402,
    submitError: "Insufficient credits: top up at getmegabrain.com",
  });
  const result = await handleImageGeneration({
    body: { model: "megabrain/ideogram/v3", prompt: "a fox" },
    credentials: { apiKey: "mb-v1-key" },
    log: null,
  });
  assert.equal(result.success, false);
  assert.equal(result.status, 402);
  assert.match(String(result.error), /MegaBrain 402: Insufficient credits/);

  const seen = fakeMegabrain();
  const missing = await handleImageGeneration({
    body: { model: "megabrain/no-such-model", prompt: "a fox" },
    credentials: { apiKey: "mb-v1-key" },
    log: null,
  });
  assert.equal(missing.success, false);
  assert.equal(missing.status, 404);
  assert.equal(seen.submits.length, 0, "an unknown model is never queued");
});

/** The fake API with each read URL failing first with the given statuses. */
function flakyMegabrain(failures: Record<string, number[]>) {
  const seen = fakeMegabrain();
  const fake = globalThis.fetch;
  const reads: Record<string, number> = {};
  globalThis.fetch = (async (input: string | URL, init?: RequestInit) => {
    const url = String(input);
    const queue = failures[url];
    reads[url] = (reads[url] ?? 0) + 1;
    if (queue?.length) {
      const status = queue.shift() as number;
      return Response.json({ error: { message: `upstream ${status}` } }, { status });
    }
    return fake(input, init);
  }) as typeof fetch;
  return { seen, reads };
}

const IDEOGRAM_JOB = {
  model: "ideogram/v3",
  body: { prompt: "a fox" },
  credentials: { apiKey: "mb-v1-key" },
  timeoutMs: 10_000,
  pollIntervalMs: 1,
};

test("polling: transient 5xx reads back off and retry instead of dropping the paid job", async () => {
  const { seen, reads } = flakyMegabrain({
    [`${BASE}/queue/requests/job-1/status`]: [502, 504],
    [`${BASE}/queue/requests/job-1`]: [500],
  });
  const result = await runMegabrainJob(IDEOGRAM_JOB);
  assert.equal(result.ok, true);
  assert.equal(seen.submits.length, 1, "the job is never submitted twice");
  assert.equal(reads[`${BASE}/queue/requests/job-1`], 2);
});

test("polling: a read that stalls past the timeout ends as a 504, not a late success", async () => {
  fakeMegabrain();
  const fake = globalThis.fetch;
  globalThis.fetch = (async (input: string | URL, init?: RequestInit) => {
    if (String(input) !== `${BASE}/queue/requests/job-1/status`) return fake(input, init);
    return new Promise((_, reject) =>
      init?.signal?.addEventListener("abort", () => reject(init.signal?.reason), { once: true })
    );
  }) as typeof fetch;
  // AbortSignal.timeout's timer does not hold the event loop open; a server does, so does this.
  const keepAlive = setInterval(() => undefined, 20);
  const started = Date.now();
  const err = await runMegabrainJob({ ...IDEOGRAM_JOB, timeoutMs: 100 })
    .catch((e) => e)
    .finally(() => clearInterval(keepAlive));
  assert.ok(Date.now() - started < 5_000);
  assert.equal(megabrainFailure(err).status, 504);
});

test("polling: cancelling during the poll delay stops at once with a 499", async () => {
  fakeMegabrain();
  const controller = new AbortController();
  setTimeout(() => controller.abort(), 20);
  const started = Date.now();
  const err = await runMegabrainJob({
    ...IDEOGRAM_JOB,
    timeoutMs: 120_000,
    pollIntervalMs: 60_000,
    signal: controller.signal,
  }).catch((e) => e);
  assert.ok(Date.now() - started < 5_000, "the 60 s delay does not outlive the cancel");
  assert.equal(megabrainFailure(err, controller.signal).status, 499);
});

test("video: frames and length go to the model's own fields; a failed job is reported", async () => {
  const seen = fakeMegabrain({ output: { video: { url: `${FILES}/job-1/0` } } });
  const ok = await handleVideoGeneration({
    body: {
      model: "megabrain/bytedance/seedance-2.5/image-to-video",
      prompt: "the fox runs",
      seconds: "7",
      size: "1280x720",
      image: `data:image/png;base64,${PNG_B64}`,
      end_image: "https://example.com/end.png",
      generate_audio: false,
      poll_interval_ms: 1,
    },
    credentials: { apiKey: "mb-v1-key" },
    log: null,
  });
  assert.equal(ok.success, true);
  assert.deepEqual(ok.data.data, [{ url: `${FILES}/job-1/0`, format: "mp4" }]);
  assert.deepEqual(seen.submits[0].body, {
    prompt: "the fox runs",
    generate_audio: false,
    aspect_ratio: "16:9",
    duration: "6",
    first_frame_url: `data:image/png;base64,${PNG_B64}`,
    last_frame_url: "https://example.com/end.png",
  });

  fakeMegabrain({ finalStatus: "FAILED" });
  const refused = await handleVideoGeneration({
    body: {
      model: "megabrain/bytedance/seedance-2.5/image-to-video",
      prompt: "x",
      poll_interval_ms: 1,
    },
    credentials: { apiKey: "mb-v1-key" },
    log: null,
  });
  assert.equal(refused.success, false);
  assert.equal(refused.status, 502);
  assert.match(String(refused.error), /safety filter/);
});

test("video: the call is recorded through the dispatcher's recorder, failures too", async () => {
  fakeMegabrain({ output: { video: { url: `${FILES}/job-1/0` } } });
  const records: Array<{ provider: string; model: string; status?: number; success: boolean }> = [];
  const recordCall = ({ provider, model, result }) => {
    records.push({ provider, model, success: result.success, status: result.status });
  };
  const id = "bytedance/seedance-2.5/image-to-video";
  const ok = await handleMegabrainVideoGeneration({
    model: id,
    provider: "megabrain",
    body: { prompt: "x", poll_interval_ms: 1 },
    credentials: { apiKey: "mb-v1-key" },
    recordCall,
  });
  assert.equal(ok.success, true);

  const missing = await handleMegabrainVideoGeneration({
    model: id,
    provider: "megabrain",
    body: { prompt: "x" },
    credentials: {},
    recordCall,
  });
  assert.equal(missing.success, false);
  assert.deepEqual(records, [
    { provider: "megabrain", model: id, success: true, status: undefined },
    { provider: "megabrain", model: id, success: false, status: 401 },
  ]);
});

test("speech: the input becomes the model's text and the file is streamed back", async () => {
  const seen = fakeMegabrain({ output: { audio: { url: `${FILES}/job-1/0` } } });
  const response = await handleAudioSpeech({
    body: {
      model: "megabrain/elevenlabs/tts/v4",
      input: "Hello there",
      voice: "alloy",
      poll_interval_ms: 1,
    },
    credentials: { accessToken: "device-code-token" },
  });
  assert.equal(response.status, 200);
  assert.deepEqual(new Uint8Array(await response.arrayBuffer()), new Uint8Array([1, 2, 3]));
  assert.deepEqual(seen.submits[0].body, { text: "Hello there" });
  assert.equal(seen.catalogReads, 1);
});

test("with MEGABRAIN_MEDIA_ENABLED off (the default), image, video and speech never reach MegaBrain", async () => {
  delete process.env.MEGABRAIN_MEDIA_ENABLED;
  try {
    const seen = fakeMegabrain();
    const image = await handleImageGeneration({
      body: { model: "megabrain/nano-banana/edit", prompt: "a fox", poll_interval_ms: 1 },
      credentials: { accessToken: "device-code-token" },
      log: null,
    });
    assert.equal(image.success, false);
    assert.equal(image.status, 403);

    const video = await handleVideoGeneration({
      body: {
        model: "megabrain/bytedance/seedance-2.5/image-to-video",
        prompt: "the fox runs",
        poll_interval_ms: 1,
      },
      credentials: { apiKey: "mb-v1-key" },
      log: null,
    });
    assert.equal(video.success, false);
    assert.equal(video.status, 403);

    const speech = await handleAudioSpeech({
      body: { model: "megabrain/elevenlabs/tts/v4", input: "Hello there", poll_interval_ms: 1 },
      credentials: { accessToken: "device-code-token" },
    });
    assert.equal(speech.status, 403);

    // No catalog read, no paid job queued.
    assert.deepEqual(seen, { submits: [], polls: 0, catalogReads: 0 });
  } finally {
    process.env.MEGABRAIN_MEDIA_ENABLED = "true";
  }
});
