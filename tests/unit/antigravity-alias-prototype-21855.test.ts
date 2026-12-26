import test from "node:test";
import assert from "node:assert/strict";

// #21855: the Antigravity alias tables are plain frozen objects, so a requested model id that
// names an inherited member ("constructor", "__proto__", "toString", "hasOwnProperty") resolved
// to that member instead of to the string the callers treat it as. `"constructor".split is not
// a function` is the crash that surfaced it.

const { resolveAntigravityModelId, toClientAntigravityModelId, getAntigravityModelFallbacks } =
  await import("../../open-sse/config/antigravityModelAliases.ts");

const INHERITED_NAMES = ["constructor", "__proto__", "toString", "hasOwnProperty", "valueOf"];

test("a requested id that names an inherited member stays a string", () => {
  for (const name of INHERITED_NAMES) {
    const resolved = resolveAntigravityModelId(name);
    assert.equal(
      typeof resolved,
      "string",
      `${name}: resolveAntigravityModelId must return a string`
    );
    assert.equal(resolved, name, `${name}: an unknown id is returned unchanged`);
    assert.equal(
      typeof toClientAntigravityModelId(name),
      "string",
      `${name}: toClientAntigravityModelId must return a string`
    );
    assert.equal(getAntigravityModelFallbacks(name).length, 0, `${name}: no fallback chain`);
  }
});

test("real aliases still resolve, and unknown ids pass through", () => {
  assert.equal(resolveAntigravityModelId("gemini-3.7-flash-high"), "gemini-3.7-flash-tiered");
  assert.equal(resolveAntigravityModelId("gemini-4-argon"), "gemini-4-argon-medium");
  assert.equal(resolveAntigravityModelId("gemini-3.1-pro-low"), "gemini-3.1-pro-low");
  assert.equal(resolveAntigravityModelId("not-a-model"), "not-a-model");
});

test("the pro fallback chain is only returned for its own key", () => {
  assert.deepEqual(getAntigravityModelFallbacks("gemini-3.1-pro-low"), [
    "gemini-3.1-pro-low",
    "gemini-3-pro-low",
  ]);
  assert.equal(getAntigravityModelFallbacks("toString").length, 0);
  assert.equal(getAntigravityModelFallbacks("").length, 0);
});
