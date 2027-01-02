import test from "node:test";
import assert from "node:assert/strict";

import { hipsProvider } from "../../open-sse/config/providers/registry/hips/index.ts";
import { REGISTRY } from "../../open-sse/config/providers/index.ts";
import { EMBEDDING_PROVIDERS } from "../../open-sse/config/embeddingRegistry.ts";
import { IMAGE_PROVIDERS } from "../../open-sse/config/imageRegistryData.ts";
import {
  AUDIO_SPEECH_PROVIDERS,
  AUDIO_TRANSCRIPTION_PROVIDERS,
} from "../../open-sse/config/audioRegistry.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";
import { PROVIDER_MODELS_CONFIG } from "../../src/app/api/providers/[id]/models/discovery/providerModelsConfig.ts";

// Source: https://hips.com/api/models and https://hips.com/docs (checked 2027-01-02).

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

test("hips speech defaults to a voice its model has", () => {
  assert.deepEqual(
    AUDIO_SPEECH_PROVIDERS.hips.models.map((m) => m.id),
    ["kokoro-82m"]
  );
  assert.equal(AUDIO_SPEECH_PROVIDERS.hips.defaultVoice, "af_bella");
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
