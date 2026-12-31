import assert from "node:assert/strict";
import test from "node:test";
import { estimateStructureTokens } from "../../src/shared/middleware/chatAdmissionStructureEstimate.ts";

test("counts own keys and Unicode code points without charging inherited values", () => {
  const value = Object.assign(Object.create({ ignored: "inherited" }), {
    abc: ["💡", "xy", null, 2],
    é: true,
  });
  assert.deepEqual(estimateStructureTokens(value, 10), { tokens: 3.25, exhausted: false });
});

test("stops at the key limit before reading its value", () => {
  const value = {
    get abc() {
      throw new Error("unexpected access");
    },
  };
  assert.deepEqual(estimateStructureTokens(value, 0.75), { tokens: 0.75, exhausted: false });
});

test("processes arrays in order and object values in reverse insertion order", () => {
  const cycle: unknown[] = [];
  cycle.push(cycle);
  assert.deepEqual(estimateStructureTokens(["abcd", cycle], 1), { tokens: 1, exhausted: false });
  assert.deepEqual(estimateStructureTokens({ a: cycle, b: "abcd" }, 1.5), {
    tokens: 1.5,
    exhausted: false,
  });
  assert.deepEqual(estimateStructureTokens({ a: "abcd", b: cycle }, 1.5), {
    tokens: 0.5,
    exhausted: true,
  });
});

test("reserves pending siblings when checking the node budget", () => {
  assert.deepEqual(estimateStructureTokens([new Array(9997), "x"], 10), {
    tokens: 0.25,
    exhausted: false,
  });
  assert.deepEqual(estimateStructureTokens([new Array(9998), "x"], 10), {
    tokens: 0,
    exhausted: true,
  });
  assert.deepEqual(estimateStructureTokens([{ a: 1, b: 2 }, ...new Array(9997)], 10), {
    tokens: 0.25,
    exhausted: true,
  });
});
