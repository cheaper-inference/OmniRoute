import assert from "node:assert/strict";
import { test } from "node:test";

import {
  MAX_RANGE_LINES,
  queryBlock,
} from "../../../open-sse/services/compression/engines/ccr/ccrQuery.ts";

const block = "first\nsecond\nthird";

test("head and tail reject missing, nonpositive and nonfinite counts", () => {
  for (const mode of ["head", "tail"] as const) {
    for (const n of [undefined, 0, -1, 0.9, NaN, Infinity]) {
      assert.deepEqual(queryBlock(block, { mode, n }), {
        error: `${mode} requires a positive 'n'`,
      });
    }
  }
});

test("fractional counts round down and oversized counts keep the requested end", () => {
  assert.deepEqual(queryBlock(block, { mode: "head", n: 1.9 }), { content: "first" });
  assert.deepEqual(queryBlock(block, { mode: "tail", n: 1.9 }), { content: "third" });

  const lines = Array.from({ length: MAX_RANGE_LINES + 2 }, (_, index) => String(index));
  const text = lines.join("\n");
  assert.deepEqual(queryBlock(text, { mode: "head", n: lines.length }), {
    content: lines.slice(0, MAX_RANGE_LINES).join("\n"),
  });
  assert.deepEqual(queryBlock(text, { mode: "tail", n: lines.length }), {
    content: lines.slice(-MAX_RANGE_LINES).join("\n"),
  });
});

test("line ranges require both positive endpoints and include a single selected line", () => {
  for (const bounds of [{ start: 1 }, { end: 2 }, { start: 0, end: 2 }, { start: 1, end: 0 }]) {
    assert.deepEqual(queryBlock(block, { mode: "lines", ...bounds }), {
      error: "lines requires positive 'start' and 'end' (1-indexed)",
    });
  }
  assert.deepEqual(queryBlock(block, { mode: "lines", start: 2, end: 2 }), { content: "second" });
  assert.deepEqual(queryBlock(block, { mode: "lines", start: 4, end: 5 }), { content: "" });
});
