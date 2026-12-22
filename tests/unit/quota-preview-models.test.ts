import assert from "node:assert/strict";
import test from "node:test";
import { getPreviewModels } from "../../src/app/(dashboard)/dashboard/costs/quota-share/components/previewModels.ts";

test("quota previews retain provider order and the full count before display limits", () => {
  assert.deepEqual(getPreviewModels("openai"), ["gpt-4o", "gpt-4o-mini", "o3", "gpt-4-turbo"]);
  assert.deepEqual(getPreviewModels("codex"), ["codex-mini-latest", "codex-latest"]);
});

test("unknown quota providers use representative fallback names", () => {
  assert.deepEqual(getPreviewModels("unknown-provider"), ["model-a", "model-b", "model-c"]);
});
