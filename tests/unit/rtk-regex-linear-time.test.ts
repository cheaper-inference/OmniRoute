import { test } from "node:test";
import assert from "node:assert/strict";
import {
  isOutcomeLine,
  statusMarkerPattern,
} from "../../open-sse/services/compression/engines/rtk/severityVocabulary.ts";
import { splitFileSegments } from "../../open-sse/services/compression/engines/rtk/smartTruncate.ts";

// The RTK line stages run these patterns on every line of a tool result, and a tool result is
// text the model read from a file, a page or a command. Overlapping whitespace quantifiers made
// them polynomial: one line of 40,000 tabs held the process for seconds in OUTCOME_TOKEN_RE and
// FILE_HEADER_RE (CodeQL js/polynomial-redos), and 2,000 spaces after "exit" took seconds in the
// status-word pattern. The rewrites accept exactly the same lines; the tables below were
// recorded from the previous patterns.

const BUDGET_MS = 250;

function elapsedMs(run: () => unknown): number {
  const started = performance.now();
  run();
  return performance.now() - started;
}

const OUTCOME_LINES: Array<[string, boolean]> = [
  ["VET_OK", true],
  ["PASS", true],
  ["SUCCESS", true],
  ["TEST_EXIT=0", true],
  ["TEST_EXIT = 0", true],
  ["STATUS: ok", true],
  ["  PASS  ", true],
  ["\tPASS\t", true],
  ["STATUS ok", false],
  ["PASS src/a.test.ts", false],
  ["test a ... ok", false],
  ["look", false],
  ["lower", false],
  ["A", true],
  ["A=", false],
  ["A= ", false],
  ["A=\tb\t", true],
  ["Done.", false],
  ["warning: x", false],
  ["exit code 0", true],
  ["exit 0", true],
  ["exited with code 0", false],
  ["Exit code: 0", true],
  ["exit code=0", true],
  ["exitcode0", true],
  ["exit  code  :  0", true],
  ["exited 0", true],
  ["exit code 1", false],
  ["exit code 01", false],
  ["exit code 0x", false],
  ["[rtk:dedup] 3 lines", true],
  ["  [ccr] x", true],
  ["[...]", true],
  ["[ ... 12 lines]", true],
  ["elided 4 lines", true],
  ["no errors", true],
  ["0 failures", true],
  ["Build succeeded", true],
  ["unsuccessful", false],
  ["xsuccess", false],
  ["success_rate", true],
];

const FILE_HEADERS: Array<[string, boolean]> = [
  ["--- a.ts ---", true],
  ["=== b.md ===", true],
  ['<file path="x">', true],
  ["---", false],
  ["--- ---", false],
  ["---  a  ---", true],
  ["--- a ---  ", true],
  ["===a===", false],
  ["--- a ----", true],
  ["---\ta\t---", true],
  ["<file>", false],
  ["<filepath>", false],
  ["--- a --- b ---", true],
  ["=== x ===", true],
];

test("isOutcomeLine keeps the same verdict on every recorded line", () => {
  for (const [line, expected] of OUTCOME_LINES) {
    assert.equal(isOutcomeLine(line), expected, JSON.stringify(line));
  }
});

test("splitFileSegments recognises the same per-file headers", () => {
  for (const [header, expected] of FILE_HEADERS) {
    const segments = splitFileSegments(`${header}\nbody\n--- z.ts ---\nbody2`);
    assert.equal(segments !== null && segments.length === 2, expected, JSON.stringify(header));
  }
});

test("a status-token line padded with 40,000 tabs is judged in linear time", () => {
  const line = "A" + "\t".repeat(40_000) + "x";
  const ms = elapsedMs(() => isOutcomeLine(line));
  assert.ok(ms < BUDGET_MS, `isOutcomeLine took ${ms.toFixed(0)} ms`);
});

test("'exit' followed by a long run of whitespace is judged in linear time", () => {
  const pattern = statusMarkerPattern();
  for (const line of [
    "exit" + " ".repeat(1_500) + "x",
    "exited" + "\t".repeat(1_500) + "code" + " ".repeat(1_500) + "x",
  ]) {
    const ms = elapsedMs(() => pattern.test(line));
    assert.ok(ms < BUDGET_MS, `status pattern took ${ms.toFixed(0)} ms on ${line.length} chars`);
  }
});

test("a file-header-like line padded with 40,000 tabs is split in linear time", () => {
  const text = "--- a" + "\t".repeat(40_000) + "z\n--- b.ts ---\nx\n--- c.ts ---\ny";
  const ms = elapsedMs(() => splitFileSegments(text));
  assert.ok(ms < BUDGET_MS, `splitFileSegments took ${ms.toFixed(0)} ms`);
});
