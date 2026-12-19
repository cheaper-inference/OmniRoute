import assert from "node:assert/strict";
import { test } from "node:test";

import { parseCsvRow } from "../../../open-sse/services/compression/engines/headroom/tabular.ts";

test("CSV rows preserve empty fields after quoted and unquoted cells", () => {
  assert.deepEqual(parseCsvRow(""), []);
  assert.deepEqual(parseCsvRow(",a,,"), ["", "a", "", ""]);
  assert.deepEqual(parseCsvRow('"",,"b",'), ["", "", "b", ""]);
});

test("quoted cells keep embedded commas, doubled quotes and newlines", () => {
  assert.deepEqual(parseCsvRow('a,"b,""c""\nd",e'), ["a", 'b,"c"\nd', "e"]);
});

test("legacy CSV parsing accepts unterminated quotes and adjacent text", () => {
  assert.deepEqual(parseCsvRow('"a,b'), ["a,b"]);
  assert.deepEqual(parseCsvRow('"a"b,c'), ["a", "b", "c"]);
  assert.deepEqual(parseCsvRow('a"b,c'), ['a"b', "c"]);
});
