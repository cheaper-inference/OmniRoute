import assert from "node:assert/strict";
import test from "node:test";

import { suggestFilter } from "../../../open-sse/services/compression/engines/rtk/learn.ts";

test("repeated lines containing both error and summary signals stay in the error set", () => {
  const output = "  build completed with error: missing file  \r\n\r\n";
  const samples = Array.from({ length: 4 }, () => ({ command: "build", output }));
  const { preserve, rules } = suggestFilter("build", samples);
  assert.equal(preserve.errorPatterns.length, 1);
  assert.deepEqual(preserve.summaryPatterns, []);
  assert.match(output.trim(), new RegExp(preserve.errorPatterns[0], "i"));
  for (const pattern of rules.dropPatterns)
    assert.doesNotMatch(output.trim(), new RegExp(pattern, "i"));
});
