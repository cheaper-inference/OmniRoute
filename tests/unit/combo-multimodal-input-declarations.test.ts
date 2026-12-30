import assert from "node:assert/strict";
import test from "node:test";

import { declaredInputModalities } from "../../src/lib/providerModels/inputModalities.ts";

test("discovery normalizes explicit input types before considering lower-priority declarations", () => {
  const architecture = { input_modalities: ["VIDEO", "audio"] };
  const record = { architecture, input_modalities: ["IMAGE", "unknown", "image", "Text"] };
  assert.deepEqual(declaredInputModalities({ architecture }), ["video", "audio"]);
  assert.deepEqual(declaredInputModalities(record), ["image", "text"]);
  assert.deepEqual(declaredInputModalities({ ...record, supportedInputTypes: ["FILE", "pdf"] }), [
    "file",
    "pdf",
  ]);
});

test("discovery respects an explicit empty list even when features suggest media support", () => {
  const record = { features: ["file-input"], input_modalities: ["image"] };
  assert.deepEqual(declaredInputModalities({ ...record, supportedInputTypes: [] }, "cinf"), []);
  assert.deepEqual(declaredInputModalities({ ...record, supportedInputTypes: null }, "cinf"), [
    "image",
  ]);
});

test("discovery interprets file-input as PDF only for CheaperInference and its alias", () => {
  const record = { id: "vision-video", features: ["file-input", "file-input", "unrecognized"] };
  for (const provider of ["cheaperinference", "cinf"]) {
    assert.deepEqual(declaredInputModalities(record, provider), ["text", "pdf"]);
  }
  assert.equal(declaredInputModalities(record, "other"), undefined);
});

test("discovery rejects malformed and oversized lists without inferring support from the model name", () => {
  const allowed = Array<string>(100).fill("audio");
  assert.deepEqual(declaredInputModalities({ supportedInputTypes: allowed }), ["audio"]);
  assert.equal(declaredInputModalities({ supportedInputTypes: [...allowed, "video"] }), undefined);
  assert.equal(
    declaredInputModalities({ id: "vision", features: ["image-input", null] }, "cinf"),
    undefined
  );
});
