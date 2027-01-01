import assert from "node:assert/strict";
import { test } from "node:test";

import { applyPassthrough } from "../../../../bin/cli/launch/core/passthrough.mjs";

const rules = [{ flag: "--settings", aliases: ["-s"], action: "mergeJson" as const }];

test("mergeJson rejects missing or blank values before attempting a file read", (t) => {
  const readFile = t.mock.fn(() => "{}");
  for (const [flag, args] of [
    ["--settings", ["--settings"]],
    ["--settings", ["--settings="]],
    ["-s", ["-s", "  "]],
  ] as const) {
    assert.throws(() => applyPassthrough(args, rules, { readFile }), {
      code: "UsageError",
      message: flag + " needs a JSON value or a JSON file path",
    });
  }
  assert.equal(readFile.mock.callCount(), 0);
});

test("mergeJson parses an attached array under the canonical flag and preserves adjacent arguments", (t) => {
  const readFile = t.mock.fn(() => "{}");
  const result = applyPassthrough(["-v", '-s [false, {"limit": 0}] ', "input"], rules, {
    readFile,
  });
  assert.deepEqual(result, {
    args: ["-v", "input"],
    json: { "--settings": [false, { limit: 0 }] },
    warnings: [],
  });
  assert.equal(readFile.mock.callCount(), 0);
});
