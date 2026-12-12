import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const hook = fs.readFileSync(
  new URL("../../../scripts/build/postinstall.mjs", import.meta.url),
  "utf8"
);

test("postinstall leaves source repair to an explicit CLI invocation", () => {
  assert.doesNotMatch(hook, /node:child_process|npm run build-release|npm rebuild/);
  assert.match(hook, /Run: omniroute runtime repair/);
});
