import test from "node:test";
import assert from "node:assert/strict";

import {
  getAllImageModels,
  getImageModelEntry,
  IMAGE_PROVIDERS,
  parseImageModel,
} from "../../open-sse/config/imageRegistry.ts";
import { dedupeExactCatalogIds } from "../../src/app/api/v1/models/catalogDedupe.ts";

test("text-only ChatGPT Web and its retired alias stay absent from the image catalog", () => {
  assert.equal(IMAGE_PROVIDERS["chatgpt-web"], undefined);
  assert.deepEqual(parseImageModel("chatgpt-web/gpt-5-5-thinking"), {
    provider: null,
    model: "chatgpt-web/gpt-5-5-thinking",
  });
  assert.deepEqual(parseImageModel("cgpt-web/gpt-5.5"), {
    provider: null,
    model: "cgpt-web/gpt-5.5",
  });
  assert.deepEqual(parseImageModel("gpt-5.5"), {
    provider: null,
    model: "gpt-5.5",
  });
});

test("Codex image catalog exposes the hosted-tool ids and the GPT Image models", () => {
  assert.deepEqual(IMAGE_PROVIDERS.codex.models, [
    {
      id: "gpt-6.1-sol",
      catalogId: "gpt-6.1-sol-image",
      name: "GPT 6.1 Sol (Codex Image)",
      inputModalities: ["text", "image"],
    },
    {
      id: "gpt-5.6-sol",
      catalogId: "gpt-5.6-sol-image",
      name: "GPT 5.6 Sol (Codex Image)",
      inputModalities: ["text", "image"],
    },
    {
      id: "gpt-5.6-terra",
      catalogId: "gpt-5.6-terra-image",
      name: "GPT 5.6 Terra (Codex Image)",
      inputModalities: ["text", "image"],
    },
    {
      id: "gpt-5.6-luna",
      catalogId: "gpt-5.6-luna-image",
      name: "GPT 5.6 Luna (Codex Image)",
      inputModalities: ["text", "image"],
    },
    {
      id: "gpt-image-2.5-flare",
      name: "GPT Image 2.5 Flare (Codex)",
      inputModalities: ["text", "image"],
    },
    {
      id: "gpt-image-2.5-sunburst",
      name: "GPT Image 2.5 Sunburst (Codex)",
      inputModalities: ["text", "image"],
    },
    {
      id: "gpt-image-2.6-sunburst",
      name: "GPT Image 2.6 Sunburst (Codex)",
      inputModalities: ["text", "image"],
    },
    {
      id: "gpt-image-2",
      name: "GPT Image 2 (Codex)",
      inputModalities: ["text", "image"],
    },
  ]);

  for (const model of ["gpt-6.1-sol", "gpt-5.6-sol", "gpt-5.6-terra", "gpt-5.6-luna"]) {
    assert.deepEqual(parseImageModel(`cx/${model}`), { provider: "codex", model });
    assert.deepEqual(parseImageModel(`cx/${model}-image`), { provider: "codex", model });
  }
});

// #18687: image combos keep only targets getImageModelEntry() resolves, and
// /v1/images/edits rejects Codex ids it cannot resolve.
test("Codex gpt-6.1-sol resolves as an image model under every accepted spelling", () => {
  for (const modelStr of ["cx/gpt-6.1-sol", "codex/gpt-6.1-sol", "codex/gpt-6.1-sol-image"]) {
    const entry = getImageModelEntry(modelStr);
    assert.equal(entry?.provider, "codex", modelStr);
    assert.equal(entry?.model, "gpt-6.1-sol", modelStr);
  }
});

test("Codex hosted image listings do not shadow the chat catalog ids", () => {
  const imageModels = getAllImageModels().filter((model) => model.provider === "codex");
  assert.deepEqual(
    imageModels.map((model) => model.id),
    [
      "codex/gpt-6.1-sol-image",
      "codex/gpt-5.6-sol-image",
      "codex/gpt-5.6-terra-image",
      "codex/gpt-5.6-luna-image",
      "codex/gpt-image-2.5-flare",
      "codex/gpt-image-2.5-sunburst",
      "codex/gpt-image-2.6-sunburst",
      "codex/gpt-image-2",
    ]
  );

  const chat = {
    id: "codex/gpt-5.6-sol",
    context_length: 872000,
    output_modalities: ["text"],
  };
  const image = {
    id: imageModels[0].id,
    type: "image",
    output_modalities: ["image"],
  };
  const deduped = dedupeExactCatalogIds([chat, image]);

  assert.equal(deduped.length, 2);
  assert.equal(deduped[0].context_length, 872000);
});
