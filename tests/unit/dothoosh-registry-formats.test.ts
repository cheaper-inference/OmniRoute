import assert from "node:assert/strict";
import test from "node:test";

import {
  chooseDotHooshFormat,
  readDotHooshFormats,
} from "../../open-sse/config/providers/registry/dothoosh/index.ts";

test("DotHoosh retains distinct supported formats in registry order from a mixed list", () => {
  const values = Object.freeze([
    "claude",
    null,
    ["openai-responses"],
    "openai",
    "claude",
    1,
    "other",
  ]);
  assert.deepEqual(readDotHooshFormats(values), ["openai", "claude"]);
  assert.equal(chooseDotHooshFormat("gpt-example", values, "openai", "claude"), "claude");
});

test("DotHoosh infers model formats when the declaration is missing or unusable", () => {
  for (const value of [undefined, null, "claude", { 0: "claude" }, [false, "other"]]) {
    assert.deepEqual(readDotHooshFormats(value), []);
    assert.equal(
      chooseDotHooshFormat("gpt-example", value, undefined, "claude"),
      "openai-responses"
    );
  }
});
