import assert from "node:assert/strict";
import test from "node:test";
import { getPreviewModels } from "../../src/app/(dashboard)/dashboard/costs/quota-share/components/previewModels.ts";

test("quota previews retain provider order and the full count before display limits", () => {
  assert.deepEqual(getPreviewModels("openai"), ["gpt-6-luna"]);
  assert.deepEqual(getPreviewModels("codex"), ["gpt-6-luna"]);
  assert.deepEqual(getPreviewModels("gemini"), [
    "gemini-2.5-pro",
    "gemini-2.5-flash",
    "gemini-2.0-flash",
  ]);
});

test("unknown quota providers use representative fallback names", () => {
  assert.deepEqual(getPreviewModels("unknown-provider"), ["model-a", "model-b", "model-c"]);
});
