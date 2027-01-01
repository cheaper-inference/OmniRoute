import assert from "node:assert/strict";
import test from "node:test";

import {
  MEDIA_KIND_REGISTRIES,
  REGISTRY_MEDIA_KINDS,
  getRegistryMediaKinds,
  resolveProviderServiceKinds,
} from "../../open-sse/config/mediaServiceKinds.ts";

test("media kinds are a frozen snapshot of the registry's own keys in order", () => {
  assert.deepEqual(REGISTRY_MEDIA_KINDS, Object.keys(MEDIA_KIND_REGISTRIES));
  assert.ok(Object.isFrozen(REGISTRY_MEDIA_KINDS));
});

test("declared kinds stay first and registry membership contributes each kind once", () => {
  const derived = getRegistryMediaKinds("mistral");
  assert.ok(derived.includes("ocr"));
  const declared = Object.freeze(["llm", "ocr", "llm"]);
  assert.deepEqual(resolveProviderServiceKinds("mistral", declared), [
    "llm",
    "ocr",
    ...derived.filter((kind) => kind !== "ocr"),
    "imageToText",
  ]);
});
