import assert from "node:assert/strict";
import test from "node:test";

import {
  MAXAI_REGISTRY_MODELS,
  maxaiContextWindow,
} from "../../open-sse/executors/maxai/catalog.ts";

test("MaxAI catalog resolves exact model IDs to their advertised context windows", () => {
  assert.equal(maxaiContextWindow("claude-5-sonnet"), 1_000_000);
  assert.equal(maxaiContextWindow("grok-4-1-fast-reasoning"), 2_000_000);
  for (const model of MAXAI_REGISTRY_MODELS) {
    assert.equal(maxaiContextWindow(model.id), model.contextLength, model.id);
  }
});

test("MaxAI catalog uses the default window without advertising unknown or fallback-only IDs", () => {
  for (const id of ["", "claude-5-sonnet-preview", "mistral-7b-instruct-free"]) {
    assert.equal(maxaiContextWindow(id), 128_000);
    assert.equal(
      MAXAI_REGISTRY_MODELS.some((model) => model.id === id),
      false
    );
  }
});
