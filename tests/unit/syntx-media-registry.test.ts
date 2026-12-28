import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  modelsForKind,
  parseSyntxMediaModelsCatalog,
  toRegistryImageModels,
  toRegistryMusicModels,
  toRegistrySpeechModels,
  toRegistryVideoModels,
  type SyntxMediaModel,
} from "../../open-sse/services/syntxMediaCatalog.ts";

describe("SYNTX media catalog registry conversion", () => {
  const services = new Map([
    ["canvas", "image"],
    ["motion", "video"],
  ]);

  it("uses the first valid normalized row and permits optional image references", () => {
    const rows = parseSyntxMediaModelsCatalog(
      {
        data: [
          null,
          { id: "missing-service" },
          { ai_name: "canvas", value: "  " },
          {
            ai_name: " canvas ",
            id: " draw ",
            settings: { allowed_media_types: [null, "IMAGE/png"] },
          },
          { ai_name: "canvas", value: "draw", label: "duplicate" },
        ],
      },
      services
    );
    assert.deepEqual(
      rows.map((row) => row.id),
      ["canvas/draw"]
    );
    const [image] = toRegistryImageModels(rows);
    assert.equal(image.name, "draw");
    assert.deepEqual(image.inputModalities, ["text", "image"]);
    assert.deepEqual(image.mediaCapabilities?.reference_inputs, [
      { media_type: "image", usage_type: "source", min_items: 0, max_items: 4 },
    ]);
  });

  it("requires a source for i2v without advertising text-only aspect ratios", () => {
    const rows = parseSyntxMediaModelsCatalog(
      [
        { ai_name: "motion", value: "preview-i2v" },
        { ai_name: "motion", value: "preview-text" },
      ],
      services
    );
    const [i2v, text] = toRegistryVideoModels(rows);
    assert.equal(i2v.id, "motion/preview-i2v");
    assert.deepEqual(i2v.inputModalities, ["text", "image"]);
    assert.equal(i2v.supportedSizes, undefined);
    assert.deepEqual(i2v.mediaCapabilities, {
      supported_durations: [5, 10],
      duration_default: 5,
      max_reference_items: 2,
      reference_inputs: [{ media_type: "image", usage_type: "source", min_items: 1, max_items: 2 }],
    });
    assert.deepEqual(text.inputModalities, ["text"]);
    assert.ok(text.supportedSizes?.length);
    assert.equal(text.mediaCapabilities?.reference_inputs, undefined);
  });

  it("separates music and speech within audio services and drops unknown scopes", () => {
    const rows = parseSyntxMediaModelsCatalog(
      [
        { ai_name: "suno", value: "preview-song" },
        { ai_name: "narrator", value: "read", label: "Read aloud" },
        { ai_name: "unclassified", value: "other" },
      ],
      new Map([
        ["suno", "audio"],
        ["narrator", "audio"],
      ])
    );
    assert.deepEqual(
      rows.map((row) => row.kind),
      ["music", "speech"]
    );
    assert.deepEqual(toRegistrySpeechModels(rows), [{ id: "narrator/read", name: "Read aloud" }]);
    assert.deepEqual(toRegistryMusicModels(rows), [
      {
        id: "suno/preview-song",
        name: "preview-song",
        mediaCapabilities: { supported_durations: [30, 60, 120], duration_default: 30 },
      },
    ]);
  });

  it("falls back only for missing kinds and isolates returned rows from the live catalog", () => {
    const live: SyntxMediaModel[] = [
      {
        id: "canvas/custom",
        name: "Custom",
        kind: "image",
        aiName: "canvas",
        modelType: "custom",
        supportedSizes: ["512x512"],
      },
    ];
    const images = modelsForKind("image", live);
    assert.deepEqual(images, live);
    images[0].name = "Edited";
    const [image] = toRegistryImageModels(live);
    assert.equal(image.name, "Custom");
    assert.deepEqual(image.supportedSizes, ["512x512"]);
    assert.deepEqual(image.inputModalities, ["text"]);
    assert.equal(image.mediaCapabilities, undefined);
    const videos = modelsForKind("video", live);
    assert.ok(videos.length > 0);
    assert.deepEqual(videos, modelsForKind("video", []));
  });
});
