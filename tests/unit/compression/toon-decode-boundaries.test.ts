import assert from "node:assert/strict";
import { test } from "node:test";

import {
  decodeToon,
  TOON_FENCE_CLOSE,
  TOON_FENCE_OPEN,
  wrapToon,
} from "../../../open-sse/services/compression/engines/headroom/toon.ts";

test("a standalone TOON object becomes one record", () => {
  assert.deepEqual(decodeToon("id: 42\nactive: false"), [{ id: 42, active: false }]);
});

test("a compact or missing closing fence preserves the last field", () => {
  const block = TOON_FENCE_OPEN + "\n[1]{id,name}:\n  7,Orchid";
  const expected = [{ id: 7, name: "Orchid" }];
  assert.deepEqual(decodeToon(block + TOON_FENCE_CLOSE), expected);
  assert.deepEqual(decodeToon(block), expected);
});

test("a truncated TOON table yields no partial records", () => {
  const incomplete = "[2]{id,name}:\n  7,Orchid";
  assert.deepEqual(decodeToon(incomplete), []);
  assert.deepEqual(decodeToon(wrapToon(incomplete)), []);
});
