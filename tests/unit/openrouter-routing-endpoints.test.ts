import assert from "node:assert/strict";
import test from "node:test";

import { getTranscriptionProvider } from "../../open-sse/config/audioRegistry.ts";
import { resolveSystemOneTarget } from "../../open-sse/config/systemOneRegistry.ts";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import { handleAudioSpeech } from "../../open-sse/handlers/audioSpeech.ts";
import { handleEmbedding } from "../../open-sse/handlers/embeddings.ts";
import {
  handleImageGeneration,
  handleOpenRouterImageEdit,
} from "../../open-sse/handlers/imageGeneration.ts";
import { handleOpenRouterTranscription } from "../../open-sse/handlers/openrouterTranscription.ts";
import { handleSystemOneProxy } from "../../open-sse/handlers/systemOne.ts";
import { handleVideoGeneration } from "../../open-sse/handlers/videoGeneration.ts";
import { setParamFilterConfig } from "../../src/lib/db/paramFilters.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { updateSettings } from "../../src/lib/db/settings.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";

const credentials = { apiKey: "test-key" };
const policy = { quantizations: ["bf16", "fp8"], zdr: true };
const provider = { quantizations: ["mxfp8", "int4"], zdr: false };

test.before(async () => {
  await updateSettings({ openRouterRouting: policy });
});

test.after(async () => {
  await waitForCallLogSaves(5_000);
  resetDbInstance();
});

test("OpenRouter embeddings and System One send the same enforced preferences", async (t) => {
  const calls: Record<string, unknown>[] = [];
  t.mock.method(globalThis, "fetch", async (url: unknown, init: RequestInit) => {
    calls.push(JSON.parse(String(init.body)));
    return String(url).endsWith("/embeddings")
      ? Response.json({ data: [{ embedding: [0.25], index: 0 }], usage: {} })
      : Response.json({ answers: {} });
  });

  const result = await handleEmbedding({
    body: { model: "openrouter/qwen/qwen3-embedding-8b", input: "hello", provider },
    credentials,
  });
  const target = resolveSystemOneTarget("openrouter/typesafe/jev-1.13");
  assert.ok(target);
  const decisions = await handleSystemOneProxy({
    path: "/v1/systemone",
    target,
    body: { state: "state", questions: { example: { type: "noul" } }, provider },
    credentials,
  });

  assert.ok(result.success);
  assert.equal(decisions.status, 200);
  assert.deepEqual(
    calls.map((body) => body.provider),
    [
      { quantizations: ["mxfp8"], zdr: true },
      { quantizations: ["mxfp8"], zdr: true },
    ]
  );
});

test("OpenRouter dedicated images, edits and video reject saved ZDR before upstream I/O", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ error: { message: "unexpected outbound request" } }, { status: 400 })
  );
  const generated = await handleImageGeneration({
    body: {
      model: "openrouter/openai/gpt-5-image-mini",
      prompt: "hello",
      provider: { zdr: false },
    },
    credentials,
    log: null,
  });
  const edited = await handleOpenRouterImageEdit({
    model: "openai/gpt-5-image-mini",
    provider: "openrouter",
    baseUrl: "https://openrouter.ai/api/v1/images",
    credentials,
    prompt: "hello",
    imageBytes: Buffer.from("sample"),
  });
  const video = await handleVideoGeneration({
    body: { model: "openrouter/google/veo-3.1", prompt: "hello", provider: { zdr: false } },
    credentials,
    log: null,
  });

  assert.equal(fetchMock.mock.callCount(), 0);
  for (const result of [generated, edited, video]) {
    assert.equal(result.success, false);
    assert.equal(result.status, 400);
    assert.match(String(result.error), /ZDR/);
  }
});

test("OpenRouter dedicated speech and transcription send the saved ZDR requirement", async (t) => {
  const calls: Record<string, unknown>[] = [];
  t.mock.method(globalThis, "fetch", async (url: unknown, init: RequestInit) => {
    calls.push(JSON.parse(String(init.body)));
    return String(url).endsWith("/speech")
      ? new Response("audio", { headers: { "Content-Type": "audio/mpeg" } })
      : Response.json({ text: "hello" });
  });
  const speech = await handleAudioSpeech({
    body: {
      model: "openrouter/mistralai/voxtral-mini-tts-2603",
      input: "hello",
      provider: { zdr: false },
    },
    credentials,
    resolvedModel: "mistralai/voxtral-mini-tts-2603",
    resolvedProvider: {
      id: "openrouter",
      baseUrl: "https://openrouter.ai/api/v1/audio/speech",
      authType: "apikey",
      authHeader: "bearer",
    },
  });
  const stt = getTranscriptionProvider("openrouter");
  assert.ok(stt);
  const transcription = await handleOpenRouterTranscription(
    stt,
    new File(["audio"], "test.wav", { type: "audio/wav" }),
    "openai/whisper-1",
    credentials.apiKey,
    new FormData()
  );
  await speech.text();
  await transcription.text();
  assert.equal(speech.status, 200);
  assert.equal(transcription.status, 200);
  assert.deepEqual(
    calls.map((body) => body.provider),
    [{ zdr: true }, { zdr: true }]
  );
});

test("OpenRouter does not replay a request after upstream rejects the routing preferences", async (t) => {
  setParamFilterConfig("openrouter", { block: [], allow: [], autoLearn: true });
  const calls: Record<string, unknown>[] = [];
  t.mock.method(globalThis, "fetch", async (_url: unknown, init: RequestInit) => {
    calls.push(JSON.parse(String(init.body)));
    return Response.json(
      { error: { message: "Unsupported parameter: provider" } },
      { status: 400 }
    );
  });
  const model = "qwen/qwen3-235b-a22b";
  const result = await new DefaultExecutor("openrouter").execute({
    model,
    body: { model, messages: [{ role: "user", content: "hello" }] },
    stream: false,
    credentials,
  });
  assert.equal((result instanceof Response ? result : result.response).status, 400);
  assert.deepEqual(
    calls.map((body) => body.provider),
    [policy]
  );
});

test("OpenRouter keeps the policy when an existing parameter rule blocks provider", async (t) => {
  setParamFilterConfig("openrouter", { block: ["provider"], allow: [] });
  const calls: Record<string, unknown>[] = [];
  t.mock.method(globalThis, "fetch", async (_url: unknown, init: RequestInit) => {
    calls.push(JSON.parse(String(init.body)));
    return Response.json({ choices: [] });
  });
  const model = "qwen/qwen3-235b-a22b";
  await new DefaultExecutor("openrouter").execute({
    model,
    body: { model, messages: [{ role: "user", content: "hello" }] },
    stream: false,
    credentials,
  });
  assert.deepEqual(
    calls.map((body) => body.provider),
    [policy]
  );
});

test("OpenRouter image exception waives only the saved ZDR requirement", async (t) => {
  await updateSettings({ openRouterRouting: { ...policy, allowImageWithoutZdr: true } });
  const fetchMock = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ data: [{ b64_json: "aGVsbG8=" }] })
  );
  const generate = (zdr: boolean) =>
    handleImageGeneration({
      body: { model: "openrouter/openai/gpt-5-image-mini", prompt: "hello", provider: { zdr } },
      credentials,
      log: null,
    });

  const requested = await generate(true);
  assert.equal(requested.status, 400);
  assert.equal(fetchMock.mock.callCount(), 0);
  await generate(false);
  assert.equal(fetchMock.mock.callCount(), 1);
});
