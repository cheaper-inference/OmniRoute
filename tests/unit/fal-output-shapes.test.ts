import assert from "node:assert/strict";
import test from "node:test";

import { normalizeFalOutput } from "../../open-sse/handlers/fal/output.ts";

test("FAL preserves nested file metadata and collects each URL once in traversal order", () => {
  const file = {
    url: "https://example.invalid/file?part=a%2Fb&order=2",
    width: 640,
    preview: { url: "blob:preview" },
  };
  const payload = { results: [null, [false, file], "data:text/plain,done"] };
  const { output, artifacts } = normalizeFalOutput(payload);
  assert.equal(output, payload);
  assert.deepEqual(artifacts, [
    { path: "$.results[1][1]", ...file },
    { path: "$.results[1][1].preview", url: "blob:preview" },
    { path: "$.results[2]", url: "data:text/plain,done" },
  ]);
});

test("FAL ignores non-file values without shifting later array paths", () => {
  const payload = [0, "plain text", { url: 3 }, [], "https://example.invalid/final"];
  assert.deepEqual(normalizeFalOutput(payload).artifacts, [
    { path: "$[4]", url: "https://example.invalid/final" },
  ]);
});
