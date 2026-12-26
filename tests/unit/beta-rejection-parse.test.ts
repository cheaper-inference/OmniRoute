import test from "node:test";
import assert from "node:assert/strict";

import { parseRejectedBetas } from "../../open-sse/executors/base/betaRejectionRecovery.ts";

const REJECTION = "Unexpected value(s) `effort-2025-11-24` for the `anthropic-beta` header.";

test("returns no betas for a 64 KB whitespace body", () => {
  const body = `Unexpected value(s)${" ".repeat(64 * 1024)}for the x`;
  const started = performance.now();
  assert.deepEqual(parseRejectedBetas(body), []);
  const elapsedMs = performance.now() - started;
  assert.ok(elapsedMs < 2000, `parsing took ${elapsedMs.toFixed(1)} ms`);
});

test("ignores text past the inspected prefix", () => {
  assert.deepEqual(parseRejectedBetas(REJECTION), ["effort-2025-11-24"]);
  assert.deepEqual(parseRejectedBetas(`${" ".repeat(4096)}${REJECTION}`), []);
});
