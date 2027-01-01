import assert from "node:assert/strict";
import test from "node:test";

import { ALIBABA_MODEL_STUDIO_MODELS as studio } from "../../open-sse/config/providers/registry/alibaba/index.ts";
import { QWEN_CLOUD_TEXT_MODELS as cloud } from "../../open-sse/config/providers/registry/qwen-cloud/index.ts";
import { isDashscopeTextModelId } from "../../open-sse/services/dashscopeTextModels.ts";

test("DashScope catalogs keep independent entries and their own Qwen revisions in order", () => {
  assert.equal(studio.length, cloud.length);
  const variants = studio.flatMap((entry, index) => {
    const other = cloud[index];
    assert.notEqual(entry, other);
    if (entry.id !== other.id) return [[entry, other]];
    assert.equal(entry.name, other.name);
    return [];
  });
  assert.deepEqual(variants, [
    [
      { id: "qwen3.7-max", name: "Qwen3.7 Max" },
      { id: "qwen3.7-max-2026-06-08", name: "Qwen3.7 Max (2026-06-08)" },
    ],
    [
      { id: "qwen3.5-plus", name: "Qwen3.5 Plus" },
      { id: "qwen3.5-plus-2026-04-20", name: "Qwen3.5 Plus (2026-04-20)" },
    ],
  ]);
});

test("the free-tier text filter accepts every rolling and pinned catalog ID", () => {
  for (const model of [...studio, ...cloud]) {
    assert.equal(isDashscopeTextModelId(model.id), true, model.id);
  }
});
