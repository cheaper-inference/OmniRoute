import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";

import { readTailLines, TAIL_INITIAL_BYTES } from "../../src/lib/logTail.ts";

function logFile(t: TestContext, content: string) {
  const dir = mkdtempSync(join(tmpdir(), "tail-cutoff-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const path = join(dir, "events.log");
  writeFileSync(path, content);
  return path;
}

test("tail reader widens at the exact cutoff but stops once a timestamp is older", (t) => {
  const cutoff = Date.UTC(2026, 0, 1);
  const target = JSON.stringify({ time: cutoff, msg: "target" });
  const padding = JSON.stringify({ time: cutoff, msg: "x".repeat(TAIL_INITIAL_BYTES) });
  const last = JSON.stringify({ timestamp: cutoff, msg: "last" });
  const content = [target, padding, last].join("\n");
  const path = logFile(t, content);
  const size = Buffer.byteLength(content);
  const matches = (entry: Record<string, unknown>) => entry.msg === "target";
  assert.deepEqual(readTailLines(path, size, 1, matches, cutoff), [target, padding, last]);
  assert.deepEqual(readTailLines(path, size, 1, matches, cutoff + 1), [last]);
});

test("tail reader returns only available bytes when a log shrinks after its size was sampled", (t) => {
  const line = JSON.stringify({ msg: "café" });
  const path = logFile(t, line);
  const sampledSize = Buffer.byteLength(line) + 128;
  const seen: unknown[] = [];
  const lines = readTailLines(
    path,
    sampledSize,
    2,
    (entry) => {
      seen.push(entry.msg);
      return true;
    },
    0
  );
  assert.deepEqual(lines, [line]);
  assert.deepEqual(seen, ["café"]);

  writeFileSync(path, "");
  assert.deepEqual(
    readTailLines(path, sampledSize, 1, () => assert.fail("unexpected entry"), 0),
    []
  );
});
