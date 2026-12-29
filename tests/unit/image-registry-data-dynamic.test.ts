import assert from "node:assert/strict";
import { afterEach, test } from "node:test";

import {
  getDynamicImageModels,
  registerDynamicImageModelSource,
  resetDynamicImageModelSources,
} from "../../open-sse/config/dynamicImageModelSources.ts";
import { AI_HORDE_IMAGE_PROVIDER } from "../../open-sse/config/providers/registry/aihorde/imageModels.ts";

afterEach(resetDynamicImageModelSources);

const model = { id: "sample", name: "Sample", inputModalities: ["text"] };

test("the image provider reads the current catalog on every access", () => {
  assert.deepEqual(AI_HORDE_IMAGE_PROVIDER.models, []);
  let available = [model];
  registerDynamicImageModelSource(AI_HORDE_IMAGE_PROVIDER.id, () => available);
  assert.deepEqual(AI_HORDE_IMAGE_PROVIDER.models, [model]);
  available = [];
  assert.deepEqual(AI_HORDE_IMAGE_PROVIDER.models, []);
});

test("replacing one image source preserves other providers until reset", () => {
  registerDynamicImageModelSource("first", () => []);
  registerDynamicImageModelSource("second", () => [model]);
  const replacement = { ...model, id: "new" };
  registerDynamicImageModelSource("first", () => [replacement]);
  assert.deepEqual(getDynamicImageModels("first"), [replacement]);
  assert.deepEqual(getDynamicImageModels("second"), [model]);
  resetDynamicImageModelSources();
  assert.deepEqual(getDynamicImageModels("first"), []);
  assert.deepEqual(getDynamicImageModels("second"), []);
});
