import test from "node:test";
import assert from "node:assert/strict";
import { parseCheaperInferenceModels } from "../../src/app/api/providers/[id]/models/discovery/providerModelsConfig.ts";

const row = (id: string, type: string, endpoints: string[]) => ({
  id,
  type,
  object: "model",
  capabilities: {},
  endpoint: endpoints[0],
  supported_endpoints: endpoints,
});

test("keeps every advertised surface, not just chat", () => {
  const payload = {
    object: "list",
    data: [
      row("chat-model", "text", ["/v1/chat/completions", "/v1/responses", "/v1/messages"]),
      row("bge-m3", "embedding", ["/v1/embeddings"]),
      row("some-image", "image", ["/v1/images/generations"]),
      row("some-rerank", "rerank", ["/v1/rerank"]),
      row("s3-pro", "speech", ["/v1/audio/speech"]),
      row("transcribe-2-pro", "transcription", ["/v1/audio/transcriptions"]),
      row("some-realtime", "realtime", ["/v1/realtime"]),
    ],
  };
  const ids = (parseCheaperInferenceModels(payload) as Array<{ id: string }>)
    .map((m) => m.id)
    .sort();
  assert.deepEqual(ids, [
    "bge-m3",
    "chat-model",
    "s3-pro",
    "some-image",
    "some-realtime",
    "some-rerank",
    "transcribe-2-pro",
  ]);
});

test("carries declared endpoints through as supportedEndpoints", () => {
  const payload = {
    object: "list",
    data: [row("s3-pro", "speech", ["/v1/audio/speech"])],
  };
  const [first] = parseCheaperInferenceModels(payload) as Array<{
    id: string;
    supportedEndpoints?: string[];
  }>;
  assert.deepEqual(first.supportedEndpoints, ["audio-speech"]);
});

test("maps chat endpoint paths to the short chat name", () => {
  const payload = {
    object: "list",
    data: [row("chat-model", "text", ["/v1/chat/completions", "/v1/responses"])],
  };
  const [first] = parseCheaperInferenceModels(payload) as Array<{
    id: string;
    supportedEndpoints?: string[];
  }>;
  assert.deepEqual(first.supportedEndpoints, ["chat", "responses"]);
});

test("maps the video path to the short videos name", () => {
  const payload = {
    object: "list",
    data: [row("some-video", "video", ["/v1/videos/generations"])],
  };
  const [first] = parseCheaperInferenceModels(payload) as Array<{
    id: string;
    supportedEndpoints?: string[];
  }>;
  assert.deepEqual(first.supportedEndpoints, ["videos"]);
});

test("still drops surfaces OmniRoute does not serve (batch API)", () => {
  const payload = {
    object: "list",
    data: [
      row("claude-opus-5-batch", "text", ["/v4/ai/batch"]),
      row("legit-chat", "text", ["/v1/chat/completions"]),
    ],
  };
  const ids = (parseCheaperInferenceModels(payload) as Array<{ id: string }>).map((m) => m.id);
  assert.deepEqual(ids, ["legit-chat"]);
});
