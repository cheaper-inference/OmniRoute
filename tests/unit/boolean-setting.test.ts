import assert from "node:assert/strict";
import test from "node:test";

import { toBooleanSetting, toStrictBooleanSetting } from "../../src/lib/db/booleanSetting.ts";

test("strict and import readers agree on canonical values, numbers and unsupported types", () => {
  for (const [value, expected] of [
    [true, true],
    [false, false],
    [" TRUE ", true],
    ["false", false],
    ["1", true],
    ["0", false],
    [0, false],
    [-1, true],
    [Number.NaN, false],
    ["2", null],
    [null, null],
    [{}, null],
    [["true"], null],
  ] as const) {
    assert.equal(toStrictBooleanSetting(value), expected);
    assert.equal(toBooleanSetting(value), expected);
  }
});

test("only explicit imports recognize legacy boolean aliases", () => {
  for (const [value, expected] of [
    [" YES ", true],
    ["On", true],
    ["no", false],
    ["OFF ", false],
  ] as const) {
    assert.equal(toBooleanSetting(value), expected);
    assert.equal(toStrictBooleanSetting(value), null);
  }
});
