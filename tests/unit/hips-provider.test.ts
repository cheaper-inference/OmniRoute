import test from "node:test";
import assert from "node:assert/strict";

import "../_setup/isolateDataDir.ts";
import { hipsProvider } from "../../open-sse/config/providers/registry/hips/index.ts";
import { REGISTRY } from "../../open-sse/config/providers/index.ts";
import {
  EMBEDDING_PROVIDERS,
  parseEmbeddingModel,
} from "../../open-sse/config/embeddingRegistry.ts";
import { IMAGE_PROVIDERS, parseImageModel } from "../../open-sse/config/imageRegistry.ts";
import {
  AUDIO_SPEECH_PROVIDERS,
  AUDIO_TRANSCRIPTION_PROVIDERS,
  parseSpeechModel,
  parseTranscriptionModel,
} from "../../open-sse/config/audioRegistry.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import { handleAudioSpeech } from "../../open-sse/handlers/audioSpeech.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";
import { PROVIDER_MODELS_CONFIG } from "../../src/app/api/providers/[id]/models/discovery/providerModelsConfig.ts";

// Source: https://hips.com/api/models and https://hips.com/docs (checked 2027-01-02).

test.after(() => resetDbInstance());

test("hips registry entry points at the OpenAI-compatible endpoint with bearer auth", () => {
  assert.equal(hipsProvider.baseUrl, "https://ai.hips.com/v1/chat/completions");
  assert.equal(hipsProvider.format, "openai");
  assert.equal(hipsProvider.authType, "apikey");
  assert.equal(hipsProvider.authHeader, "bearer");
  assert.equal(hipsProvider.passthroughModels, true);
  assert.equal(REGISTRY.hips, hipsProvider);
  assert.equal(APIKEY_PROVIDERS.hips.name, "HIPS");
});

test("hips is reached only by explicit prefix", () => {
  assert.equal(hipsProvider.manualRoutingOnly, true);
  assert.ok(hipsProvider.models.every((m) => m.requiresProviderPrefix === true));
});

test("hips is registered for images, embeddings, speech and transcription", () => {
  assert.equal(EMBEDDING_PROVIDERS.hips.baseUrl, "https://ai.hips.com/v1/embeddings");
  assert.equal(IMAGE_PROVIDERS.hips.baseUrl, "https://ai.hips.com/v1/images/generations");
  assert.equal(AUDIO_SPEECH_PROVIDERS.hips.baseUrl, "https://ai.hips.com/v1/audio/speech");
  assert.equal(
    AUDIO_TRANSCRIPTION_PROVIDERS.hips.baseUrl,
    "https://ai.hips.com/v1/audio/transcriptions"
  );
});

test("hips speech sends each model the default voice, speed and format", async (t) => {
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (..._args: Parameters<typeof fetch>) =>
      new Response(new Uint8Array([0xff, 0xfb]), { headers: { "content-type": "audio/mpeg" } })
  );
  const ids = AUDIO_SPEECH_PROVIDERS.hips.models.map((m) => m.id);
  assert.deepEqual(ids, [
    "kokoro-82m",
    "chatterbox-turbo",
    "chatterbox-multilingual",
    "qwen3-tts",
    "realtime-tts-2",
  ]);

  for (const id of ids) {
    const response = await handleAudioSpeech({
      body: { model: `hips/${id}`, input: "Hello" },
      credentials: { apiKey: "unit-test-placeholder" },
    });
    assert.equal(response.status, 200, id);

    const [url, init] = fetchMock.mock.calls.at(-1)!.arguments;
    assert.equal(String(url), "https://ai.hips.com/v1/audio/speech");
    assert.deepEqual(JSON.parse(String(init?.body)), {
      model: id,
      input: "Hello",
      voice: "alloy",
      response_format: "mp3",
      speed: 1,
    });
  }
  assert.equal(fetchMock.mock.callCount(), ids.length);
});

test("hips model discovery keeps chat models only", () => {
  const parse = PROVIDER_MODELS_CONFIG.hips.parseResponse;
  const rows = parse({
    data: [
      { id: "a", hips: { task: "chat" } },
      { id: "b", hips: { task: "image_generation" } },
      { id: "c", hips: { task: "embedding" } },
    ],
  });
  assert.deepEqual(
    rows.map((m: { id: string }) => m.id),
    ["a"]
  );
});

test("an unprefixed media id that another provider lists stays with that provider", () => {
  assert.equal(parseImageModel("nano-banana-2").provider, "adobe-firefly");
  assert.equal(parseTranscriptionModel("whisper-large-v3").provider, "groq");

  for (const [registry, parse] of [
    [IMAGE_PROVIDERS, parseImageModel],
    [EMBEDDING_PROVIDERS, parseEmbeddingModel],
  ] as const) {
    for (const { id } of registry.hips.models) {
      // Cookie web bridges never answer an unprefixed id.
      const listedElsewhere = Object.entries(registry).some(
        ([provider, config]) =>
          provider !== "hips" &&
          config.authHeader !== "cookie" &&
          config.models.some((m) => m.id === id)
      );
      if (listedElsewhere) assert.notEqual(parse(id).provider, "hips", id);
      assert.deepEqual(parse(`hips/${id}`), { provider: "hips", model: id });
    }
  }
});

test("hips speech and transcription models are reached only by prefix", () => {
  for (const [registry, parse] of [
    [AUDIO_TRANSCRIPTION_PROVIDERS, parseTranscriptionModel],
    [AUDIO_SPEECH_PROVIDERS, parseSpeechModel],
  ] as const) {
    for (const { id } of registry.hips.models) {
      assert.notEqual(parse(id).provider, "hips", id);
      assert.deepEqual(parse(`hips/${id}`), { provider: "hips", model: id });
    }
  }
});

test("hips sends a chat request with bearer auth and returns the upstream reply", async (t) => {
  const reply = { choices: [{ message: { role: "assistant", content: "Hi." } }] };
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json(reply)
  );
  const executor = await getExecutor("hips");
  assert.ok(executor instanceof DefaultExecutor);

  const messages = [{ role: "user", content: "Hello" }];
  const result = await executor.execute({
    model: "claude-sonnet-5-5",
    body: { model: "claude-sonnet-5-5", messages },
    stream: false,
    credentials: { apiKey: "unit-test-placeholder" },
  });

  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), "https://ai.hips.com/v1/chat/completions");
  assert.equal(new Headers(init?.headers).get("authorization"), "Bearer unit-test-placeholder");
  const sent = JSON.parse(String(init?.body));
  assert.equal(sent.model, "claude-sonnet-5-5");
  assert.deepEqual(sent.messages, messages);
  assert.deepEqual(await result.response.json(), reply);
});

for (const status of [401, 429]) {
  test(`hips keeps an upstream ${status} and its error body`, async (t) => {
    const error = { error: { message: "refused", type: "error" } };
    t.mock.method(globalThis, "fetch", async () => Response.json(error, { status }));
    const executor = await getExecutor("hips");

    const result = await executor.execute({
      model: "claude-sonnet-5-5",
      body: { model: "claude-sonnet-5-5", messages: [{ role: "user", content: "Hello" }] },
      stream: false,
      credentials: { apiKey: "unit-test-placeholder" },
    });

    assert.equal(result.response.status, status);
    assert.deepEqual(await result.response.json(), error);
  });
}
