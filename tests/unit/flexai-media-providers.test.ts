import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "flexai-media-"));

const { getEmbeddingProvider } = await import("../../open-sse/config/embeddingRegistry.ts");
const { getRerankProvider } = await import("../../open-sse/config/rerankRegistry.ts");
const { MODERATION_PROVIDERS } = await import("../../open-sse/config/moderationRegistry.ts");
const { getTranscriptionProvider, getSpeechProvider } =
  await import("../../open-sse/config/audioRegistry.ts");
const { getImageProvider } = await import("../../open-sse/config/imageRegistry.ts");
const { getVideoProvider } = await import("../../open-sse/config/videoRegistry.ts");
const { getVideoJobPreset, handleVideoJobGeneration } =
  await import("../../open-sse/handlers/videoGeneration/job.ts");
const { handleAudioSpeech, soleSupportedSpeechFormat } =
  await import("../../open-sse/handlers/audioSpeech.ts");

const API_ROOT = "https://api.flex.ai/v1";
const TEST_CREDENTIAL = ["sk", "flexai", "unit-test-placeholder"].join("-");

test("FlexAI is registered on every media endpoint it serves", () => {
  const endpoints: Array<[string, { baseUrl: string; authHeader: string } | null | undefined]> = [
    ["embeddings", getEmbeddingProvider("flexai")],
    ["rerank", getRerankProvider("flexai")],
    ["moderations", MODERATION_PROVIDERS.flexai],
    ["audio/transcriptions", getTranscriptionProvider("flexai")],
    ["audio/speech", getSpeechProvider("flexai")],
    ["images/generations", getImageProvider("flexai")],
    ["videos/generations", getVideoProvider("flexai")],
  ];
  for (const [endpoint, config] of endpoints) {
    assert.ok(config, `${endpoint} registered`);
    assert.equal(config.baseUrl, `${API_ROOT}/${endpoint}`, endpoint);
    assert.equal(config.authHeader, "bearer", endpoint);
  }
  assert.equal(getVideoProvider("flexai")?.format, "flexai-video-job");
  assert.ok(getVideoJobPreset("flexai-video-job"));
});

test("FlexAI speech defaults to WAV, the one format it serves", async () => {
  assert.equal(soleSupportedSpeechFormat({ supportedFormats: ["wav"] }), "wav");
  assert.equal(soleSupportedSpeechFormat({ supportedFormats: ["wav", "pcm"] }), undefined);
  assert.equal(soleSupportedSpeechFormat({}), undefined);

  const originalFetch = globalThis.fetch;
  const calls: Array<{ url: string; body: Record<string, unknown>; auth: string | null }> = [];
  globalThis.fetch = async (url, init = {}) => {
    calls.push({
      url: String(url),
      body: JSON.parse(String(init.body || "{}")),
      auth: new Headers(init.headers).get("authorization"),
    });
    return new Response(new Uint8Array([82, 73, 70, 70]), {
      status: 200,
      headers: { "content-type": "audio/wav" },
    });
  };
  try {
    for (const response_format of [undefined, "wav"]) {
      const response = await handleAudioSpeech({
        body: {
          model: "flexai/Kokoro-82M",
          input: "Hello",
          ...(response_format && { response_format }),
        },
        credentials: { apiKey: TEST_CREDENTIAL },
      });
      assert.equal(response.status, 200);
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.equal(calls.length, 2);
  for (const call of calls) {
    assert.equal(call.url, `${API_ROOT}/audio/speech`);
    assert.equal(call.auth, `Bearer ${TEST_CREDENTIAL}`);
    assert.equal(call.body.model, "Kokoro-82M");
    assert.equal(call.body.response_format, "wav");
  }
});

test("FlexAI video: submit, poll, and serve the inline base64 clip through the media sink", async () => {
  const clip = Buffer.from([0, 0, 0, 32, 102, 116, 121, 112, 105, 115, 111, 109]);
  const originalFetch = globalThis.fetch;
  const requests: Array<{ method: string; url: string; body?: Record<string, unknown> }> = [];
  let polls = 0;
  globalThis.fetch = async (input, init = {}) => {
    const method = String(init.method ?? "GET");
    requests.push({
      method,
      url: String(input),
      ...(init.body ? { body: JSON.parse(String(init.body)) } : {}),
    });
    if (method === "POST") {
      return Response.json({ id: "vid_1", status: "processing" }, { status: 202 });
    }
    polls += 1;
    return Response.json(
      polls < 2
        ? { id: "vid_1", status: "processing", data: null }
        : {
            id: "vid_1",
            status: "completed",
            data: [{ b64_json: clip.toString("base64"), format: "mp4" }],
            error: null,
          }
    );
  };

  let stored: Buffer | null = null;
  let result;
  try {
    result = await handleVideoJobGeneration({
      model: "MiniMax-H3",
      presetName: "flexai-video-job",
      body: { prompt: "a grey square" },
      credentials: { apiKey: TEST_CREDENTIAL },
      pollIntervalMs: 1,
      mediaSink: {
        store: (bytes, format) => {
          stored = bytes;
          assert.equal(format, "mp4");
          return "https://gw.example/api/v1/media/flexai__vid_1.mp4";
        },
      },
    });
  } finally {
    globalThis.fetch = originalFetch;
  }

  assert.equal(result.success, true);
  assert.deepEqual(result.data.data, [
    { url: "https://gw.example/api/v1/media/flexai__vid_1.mp4", format: "mp4" },
  ]);
  assert.ok(stored && (stored as Buffer).equals(clip), "sink receives the decoded clip");
  assert.equal(requests[0].url, `${API_ROOT}/videos/generations`);
  assert.deepEqual(requests[0].body, { model: "MiniMax-H3", prompt: "a grey square" });
  assert.equal(requests[1].url, `${API_ROOT}/videos/generations/vid_1`);
});

test("FlexAI video: a completed job without an inline clip is a 502, not a success", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (_input, init = {}) =>
    String(init.method ?? "GET") === "POST"
      ? Response.json({ id: "vid_2" }, { status: 202 })
      : Response.json({ id: "vid_2", status: "completed", data: [] });
  let result;
  try {
    result = await handleVideoJobGeneration({
      model: "MiniMax-H3",
      presetName: "flexai-video-job",
      body: { prompt: "a grey square" },
      credentials: { apiKey: TEST_CREDENTIAL },
      pollIntervalMs: 1,
      mediaSink: { store: () => "https://gw.example/unused.mp4" },
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.equal(result.success, false);
  assert.equal(result.status, 502);
});

test("FlexAI logo is theme-aware and both variants ship", () => {
  const iconSource = fs.readFileSync(
    new URL("../../src/shared/components/ProviderIcon.tsx", import.meta.url),
    "utf8"
  );
  const entry = iconSource.match(/\n {2}flexai: \{\s*light: "([^"]+)",\s*dark: "([^"]+)",\s*\}/);
  assert.ok(entry, "THEMED_SVGS has a flexai entry");
  for (const asset of [entry[1], entry[2]]) {
    const file = new URL(`../../public${asset}`, import.meta.url);
    assert.ok(fs.existsSync(file), asset);
    assert.doesNotMatch(fs.readFileSync(file, "utf8"), /currentColor/, asset);
  }
});
