import test from "node:test";
import assert from "node:assert/strict";

import { isVisionCategoryAutoRoute } from "../../open-sse/services/autoCombo/builtinCatalog.ts";

// KEA-10934: every built-in auto route that filters its pool to vision models keeps
// the original image for its targets, not only the literal `auto/vision` id.
test("vision-category auto routes are recognized from the built-in catalog", () => {
  for (const id of [
    "auto/vision",
    "auto/best-vision",
    "auto/pro-vision",
    "auto/vision:pro",
    "auto/vision:free",
    "AUTO/Best-Vision",
  ]) {
    assert.equal(isVisionCategoryAutoRoute(id), true, id);
  }
});

test("other auto routes and concrete models are not vision-category routes", () => {
  for (const id of [
    "auto/best-fast",
    "auto/best-coding",
    "auto/multimodal",
    "auto/reasoning",
    "auto",
    "openai/gpt-4o",
    "",
    null,
    undefined,
  ]) {
    assert.equal(isVisionCategoryAutoRoute(id), false, String(id));
  }
});
