// A spec prefix must end at a name boundary: a newer version or a smaller variant is another model.
import test from "node:test";
import assert from "node:assert/strict";
import { getCanonicalModelSpecId, getModelSpec } from "../../src/shared/constants/modelSpecs.ts";
import { getTokenLimit } from "../../open-sse/services/contextManager.ts";
import { capMaxOutputTokens } from "../../src/lib/modelCapabilities.ts";

test("a newer version or a mini/nano variant does not take an older model's spec", () => {
  for (const id of ["glm-5.6", "gpt-5.5-mini", "gpt-5.5-nano", "gpt-5.5-mini-2026-01-01"]) {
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

// Official limits: https://docs.z.ai/guides/llm/glm-5.4.md,
// https://docs.z.ai/guides/vlm/glm-5v-turbo.md,
// https://developers.openai.com/api/docs/models/gpt-5.4-mini (and gpt-5.4-nano),
// https://platform.claude.com/docs/en/models/opus-4-5/overview
for (const [model, window, output] of [
  ["glm-5.4", 1000000, 131072],
  ["gpt-5.4-mini", 400000, 128000],
  ["gpt-5.4-nano", 400000, 128000],
  ["glm-5v-turbo", 200000, 128000],
  ["glm-5p1", 200000, 128000],
  ["claude-opus-4.5", 200000, 64000],
] as const) {
  test(`${model} on a compatible node gets window ${window} and output cap ${output}`, () => {
    const provider = "openai-compatible-chat-probe";
    assert.equal(getTokenLimit(provider, model), window);
    assert.equal(capMaxOutputTokens({ provider, model }, 1_000_000), output);
  });
}
