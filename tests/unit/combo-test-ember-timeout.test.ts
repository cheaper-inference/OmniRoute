import test from "node:test";
import assert from "node:assert/strict";

const { resolveModelTestTimeoutMs } = await import("../../src/lib/api/modelTestRunner.ts");

test("resolveModelTestTimeoutMs raises Muse Ember probe legs to a 180s floor", () => {
  assert.equal(
    resolveModelTestTimeoutMs("kenari", "kenari/muse-ember-1-1:free", 60_000),
    180_000
  );
  assert.equal(
    resolveModelTestTimeoutMs("kenari", "kenari/muse-ember-1-1:free", 240_000),
    240_000
  );
});

test("resolveModelTestTimeoutMs leaves non-Ember models unchanged", () => {
  assert.equal(resolveModelTestTimeoutMs("openai", "gpt-4.1", 30_000), 30_000);
});
