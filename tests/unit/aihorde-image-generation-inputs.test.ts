import assert from "node:assert/strict";
import { test } from "node:test";

import {
  extractHordeSourceB64,
  mapHordeGenerateRequest,
} from "../../open-sse/handlers/imageGeneration/providers/aihordeMapRequest.ts";

const request = { prompt: "mountains", model: "  Landscape XL  " };

test("extractHordeSourceB64 selects the first array item before single-image fields", () => {
  const input = { image: " c2luZ2xl ", image_url: " data:image/png;base64,dXJs " };
  assert.equal(
    extractHordeSourceB64({
      ...input,
      images: [{ image_url: "data:image/png;base64,Zmlyc3Q=" }, "second"],
    }),
    "Zmlyc3Q="
  );
  assert.equal(extractHordeSourceB64({ ...input, images: [] }), "c2luZ2xl");
  assert.equal(extractHordeSourceB64({ image_url: input.image_url }), "dXJs");
  assert.equal(extractHordeSourceB64({ image_url: "   " }), null);
  assert.equal(extractHordeSourceB64({}), null);
});

test("extractHordeSourceB64 skips blank aliases inside an image object", () => {
  for (const key of ["url", "b64_json", "image"]) {
    const image = { image_url: " ", [key]: " YWJj " };
    assert.equal(extractHordeSourceB64({ image }), "YWJj");
  }
});

test("extractHordeSourceB64 reports malformed selected sources instead of silently switching inputs", () => {
  assert.throws(
    () => extractHordeSourceB64({ images: [{}], image: "YWJj" }),
    /image object is missing/
  );
  for (const image of [null, 42, " "]) {
    assert.throws(() => extractHordeSourceB64({ image }), /image must be a data URL/);
  }
});

test("mapHordeGenerateRequest applies image editing settings only when a source is supplied", () => {
  const plain = mapHordeGenerateRequest(request);
  assert.deepEqual(plain.models, ["Landscape XL"]);
  assert.deepEqual(plain.params, { n: 1, width: 1024, height: 1024, steps: 20 });
  assert.equal("source_processing" in plain, false);
  const edit = mapHordeGenerateRequest(
    { ...request, size: " 32 X 5000 ", n: null },
    { sourceImage: "YWJj", steps: 12 }
  );
  assert.equal(edit.source_image, "YWJj");
  assert.equal(edit.source_processing, "img2img");
  assert.deepEqual(edit.params, {
    n: 1,
    width: 64,
    height: 3072,
    steps: 12,
    denoising_strength: 0.75,
  });
});

test("mapHordeGenerateRequest rejects unusable prompts, model names, dimensions and counts", () => {
  for (const [fields, error] of [
    [{ prompt: " " }, /prompt is required/],
    [{ prompt: 1 }, /prompt is required/],
    [{ model: null }, /model is required/],
    [{ model: " " }, /model is required/],
    [{ model: " AIHORDE/ " }, /model is empty/],
    [{ size: "512 by 512" }, /WIDTHxHEIGHT/],
    [{ n: 0 }, /at least 1/],
    [{ n: "many" }, /must be an integer/],
  ] as const) {
    assert.throws(() => mapHordeGenerateRequest({ ...request, ...fields }), error);
  }
});
