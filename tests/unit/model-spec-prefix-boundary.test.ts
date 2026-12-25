// A spec prefix must end at a name boundary: a newer version or a smaller variant is another model.
import test from "node:test";
import assert from "node:assert/strict";
import { getCanonicalModelSpecId, getModelSpec } from "../../src/shared/constants/modelSpecs.ts";

test("a newer version or a mini/nano variant does not take an older model's spec", () => {
  for (const id of ["glm-5.4", "gpt-5.4-mini", "gpt-5.4-nano", "gpt-5.5-mini-2026-01-01"]) {
    assert.equal(getCanonicalModelSpecId(id), null, id);
  }
});

test("suffixes after a boundary still match the spec", () => {
  for (const suffix of ["-20260101", "@20260101", ":thinking", "(high)", "[1m]"]) {
    assert.equal(getCanonicalModelSpecId(`glm-5.3${suffix}`), "glm-5.3", suffix);
  }
  assert.equal(getCanonicalModelSpecId("gpt-4o-mini-2024-07-18"), "gpt-4o-mini");
});

test("a dotted Claude version and a .0 version keep their own spec", () => {
  assert.equal(getCanonicalModelSpecId("claude-fable-5.1"), "claude-fable-5-1");
  assert.equal(getCanonicalModelSpecId("claude-opus-5.5-high"), "claude-opus-5-5");
  assert.equal(getCanonicalModelSpecId("anthropic/claude-sonnet-5.5"), "claude-sonnet-5-5");
  assert.equal(getCanonicalModelSpecId("glm-5.0-turbo"), "glm-5");
});

test("glm-5.3-flashx keeps the flash spec", () => {
  assert.equal(getModelSpec("glm-5.3-flashx")?.supportsVision, true);
  assert.equal(getModelSpec("z-ai/glm-5.3-flashx")?.supportsVision, true);
});
