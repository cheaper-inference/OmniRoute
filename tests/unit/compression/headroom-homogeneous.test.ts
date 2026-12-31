import assert from "node:assert/strict";
import test from "node:test";

import { detectHomogeneous } from "../../../open-sse/services/compression/engines/headroom/smartcrusher.ts";

test("homogeneous rows return sorted keys regardless of insertion order", () => {
  assert.deepEqual(
    detectHomogeneous([
      { z: 1, a: "x" },
      { a: "y", z: 2 },
    ]),
    ["a", "z"]
  );
  assert.deepEqual(detectHomogeneous([{}, {}]), []);
});

test("homogeneity requires object rows with equal keys and value kinds", () => {
  assert.equal(detectHomogeneous([]), null);
  for (const row of [null, [], 1, {}, { b: 1 }, { a: "1" }, { a: 2, b: 3 }]) {
    assert.equal(detectHomogeneous([{ a: 1 }, row]), null);
  }
});
