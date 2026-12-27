import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

// #22191 added an early return for `upstreamErrorForwarded` at the start of transform() and a
// `claudeTerminal?.invalid()` check at its end. Both must stay inside the transform that
// clearIdleTimerOnError wraps, or a throw in them leaves the idle watchdog running.
const source = fs.readFileSync(
  path.join(import.meta.dirname, "../../open-sse/utils/stream.ts"),
  "utf-8"
);

test("the stream transform is the function clearIdleTimerOnError wraps", () => {
  assert.match(source, /transform: clearIdleTimerOnError\(clearIdleTimer, async \(/);
});

test("the upstream error early return and the Claude terminal check are inside that wrapper", () => {
  const open = source.indexOf("transform: clearIdleTimerOnError(");
  const close = source.indexOf("      async flush(controller) {", open);
  assert.ok(open !== -1 && close > open, "wrapper block not found");
  const block = source.slice(open, close);
  assert.match(block, /if \(streamTimedOut \|\| upstreamErrorForwarded\) return;/);
  assert.match(block, /if \(claudeTerminal\?\.invalid\(\)\) \{/);
  assert.match(block.trimEnd(), /\}\),$/);
});
