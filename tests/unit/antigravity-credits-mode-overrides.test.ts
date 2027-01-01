import assert from "node:assert/strict";
import test from "node:test";

import {
  normalizeAntigravityCreditsMode,
  normalizeAntigravityCreditsOverride,
} from "@omniroute/open-sse/config/antigravityCreditsMode.ts";

test("only absent stored credit modes defer to the environment", () => {
  for (const value of [undefined, null]) {
    assert.equal(normalizeAntigravityCreditsOverride(value), null);
  }
  for (const value of ["off", "retry", "always"]) {
    assert.equal(normalizeAntigravityCreditsOverride(value), value);
  }
  for (const value of ["", "invalid", false, 1, ["always"], { mode: "retry" }]) {
    assert.equal(normalizeAntigravityCreditsOverride(value), "off");
  }
});

test("environment normalization does not apply to imported credit overrides", () => {
  for (const [value, expected] of [
    [" ReTry ", "retry"],
    ["ALWAYS", "always"],
  ]) {
    assert.equal(normalizeAntigravityCreditsMode(value), expected);
    assert.equal(normalizeAntigravityCreditsOverride(value), "off");
  }
});
