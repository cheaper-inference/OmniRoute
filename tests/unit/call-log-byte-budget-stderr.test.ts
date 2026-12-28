import assert from "node:assert/strict";
import { spawnSync, type SpawnSyncReturns } from "node:child_process";
import path from "node:path";
import test from "node:test";

const CHILD_SCRIPT_PATH = path.join(
  import.meta.dirname,
  "helpers",
  "callLogByteBudgetInvalidSizeRotation.ts"
);
const CLEARED_LOG_FRAGMENT = "invalid artifact_size_bytes value(s) during byte-budget rotation";
const CLEARED_LOG_LINE = `[callLogs] Cleared 1 ${CLEARED_LOG_FRAGMENT}`;
const NULL_SIZE_REPORT = JSON.stringify({ sizeType: "null" });
const TEXT_SIZE_REPORT = JSON.stringify({ sizeType: "text" });
const REVERTED_SCENARIO = "reverts";

function runInvalidSizeRotation(scenarioArguments: string[]): SpawnSyncReturns<string> {
  return spawnSync(
    process.execPath,
    ["--import", "tsx/esm", CHILD_SCRIPT_PATH, ...scenarioArguments],
    { encoding: "utf8", env: process.env }
  );
}

test("clearing invalid sizes is reported on stderr after the commit", () => {
  const child = runInvalidSizeRotation([]);
  assert.equal(child.status, 0, child.stderr);
  assert.ok(child.stderr.includes(CLEARED_LOG_LINE), child.stderr);
  assert.ok(child.stdout.includes(NULL_SIZE_REPORT), child.stdout);
});

test("a rolled back clear keeps the invalid size and logs no clear", () => {
  const child = runInvalidSizeRotation([REVERTED_SCENARIO]);
  assert.equal(child.status, 0, child.stderr);
  assert.equal(child.stderr.includes(CLEARED_LOG_FRAGMENT), false, child.stderr);
  assert.ok(child.stdout.includes(TEXT_SIZE_REPORT), child.stdout);
});
