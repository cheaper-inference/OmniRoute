import test from "node:test";
import assert from "node:assert/strict";

const { normalizeOpenAiLikeModelsResponse } =
  await import("../../src/app/api/providers/[id]/models/discovery/normalizers.ts");
const { normalizeDiscoveredModels } =
  await import("../../src/lib/providerModels/modelDiscovery.ts");

function syncedWindows(rows: Array<Record<string, unknown>>) {
  const synced = normalizeDiscoveredModels(
    normalizeOpenAiLikeModelsResponse({ data: rows }, "poe"),
    "poe"
  );
  return Object.fromEntries(synced.map((model) => [model.id, model.inputTokenLimit]));
}

// The rows follow the public list of Poe: a media model reports the cap of one prompt.
test("the prompt cap of an image or video model is not its context window", () => {
  assert.deepEqual(
    syncedWindows([
      { id: "image", context_length: 150, architecture: { output_modalities: ["image"] } },
      { id: "video", context_length: 480, output_modalities: ["Video"] },
    ]),
    { image: undefined, video: undefined }
  );
});

test("a model that answers with text keeps the window that its provider reports", () => {
  assert.deepEqual(
    syncedWindows([
      { id: "text", context_length: 256000, architecture: { output_modalities: ["text"] } },
      { id: "both", context_length: 64000, output_modalities: ["Text", "image"] },
      { id: "undeclared", context_length: 32000 },
      { id: "empty", max_model_len: 16000, output_modalities: [] },
    ]),
    { text: 256000, both: 64000, undeclared: 32000, empty: 16000 }
  );
});
