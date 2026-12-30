import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { smartTruncate } from "../../../open-sse/services/compression/engines/rtk/smartTruncate.ts";

describe("RTK smart truncate", () => {
  it("leaves short text unchanged", () => {
    const result = smartTruncate("short\ntext", { maxLines: 10 });
    assert.equal(result.truncated, false);
    assert.equal(result.text, "short\ntext");
  });

  it("preserves head, tail and priority lines", () => {
    const text = Array.from({ length: 20 }, (_, index) =>
      index === 10 ? "ERROR important failure" : `line ${index}`
    ).join("\n");
    const result = smartTruncate(text, {
      maxLines: 8,
      preserveHead: 2,
      preserveTail: 2,
      priorityPatterns: [/ERROR/],
    });

    assert.equal(result.truncated, true);
    assert.ok(result.text.includes("line 0"));
    assert.ok(result.text.includes("ERROR important failure"));
    assert.ok(result.text.includes("line 19"));
    assert.ok(result.text.includes("[rtk:truncated"));
  });

  it("respects maxChars as alternate limit", () => {
    const result = smartTruncate("x".repeat(500), { maxChars: 80 });
    assert.equal(result.truncated, true);
    assert.ok(result.text.length <= 80);
  });

  it("respects maxChars when the marker consumes the full char budget", () => {
    const result = smartTruncate("x".repeat(500), { maxChars: 10 });

    assert.equal(result.truncated, true);
    assert.ok(result.text.length <= 10);
  });

  // Char cap cut whole lines only, and the marker must name what was really dropped: a
  // `[rtk:truncated 0 lines]` next to a halved grep result is worse than no marker at all.
  it("reports the real dropped count and never cuts a line in half when maxChars binds", () => {
    const lines = Array.from(
      { length: 400 },
      (_, i) => `src/lib/queue${i}.ts:${i * 3}:export function fn${i}(wid: string): Result`
    );
    const result = smartTruncate(lines.join("\n"), {
      maxLines: 300,
      maxChars: 12000,
      preserveHead: 200,
      preserveTail: 100,
      priorityPatterns: [/export/], // matches every line: must not claim 0 dropped
    });
    const out = result.text.split("\n");

    assert.equal(result.truncated, true);
    assert.ok(result.text.length <= 12000);
    for (const line of out) {
      if (line === "" || line.startsWith("[rtk:")) continue;
      assert.ok(lines.includes(line), `partial line survived the cut: ${JSON.stringify(line)}`);
    }
    assert.match(result.text, /\[rtk:truncated/);
    assert.doesNotMatch(result.text, /truncated 0 lines/);
    assert.ok(result.droppedLines > 100, `claims ${result.droppedLines} dropped lines`);
  });
});

it("reserves character space for a rarer diagnostic before repeated warnings", () => {
  const lines = [
    "a".repeat(90),
    "b".repeat(90),
    "WARN 1234567890",
    "WARN 0987654321",
    "FATAL",
    "c".repeat(90),
    "d".repeat(90),
    "e".repeat(90),
  ];
  const result = smartTruncate(lines.join("\n"), {
    maxChars: 60,
    priorityPatterns: [/WARN/, /FATAL/],
  });
  assert.match(result.text, /\nFATAL\n/);
  assert.doesNotMatch(result.text, /WARN/);
  assert.ok(result.text.length <= 60);
});

it("fits the head/tail slices to a small line budget", () => {
  // rtk/index.ts hardcodes preserveHead/Tail at 16/24 whatever budget the
  // operator configured, so the slices alone used to blow a small
  // maxLinesPerResult: a 10-line budget returned 33 lines, and a one-line
  // budget returned 49.
  const text = Array.from({ length: 100 }, (_, index) => `line ${index}`).join("\n");

  const small = smartTruncate(text, {
    maxLines: 10,
    preserveHead: 16,
    preserveTail: 16,
    fitSlicesToMaxLines: true,
  });
  assert.equal(small.truncated, true);
  assert.ok(
    small.text.split("\n").length <= 10,
    `expected at most 10 lines, got ${small.text.split("\n").length}`
  );
  assert.ok(small.text.includes("line 0"), "head line must survive");
  assert.ok(small.text.includes("line 99"), "tail line must survive");
  assert.match(small.text, new RegExp(`\\[rtk:truncated ${small.droppedLines} lines\\]`));

  // Too small for both ends: the first and the last line stay anyway.
  const oneLine = smartTruncate(text, {
    maxLines: 1,
    preserveHead: 24,
    preserveTail: 24,
    fitSlicesToMaxLines: true,
  });
  assert.equal(oneLine.text, "line 0\n[rtk:truncated 98 lines]\nline 99");
  assert.equal(oneLine.droppedLines, 98);
});

it("keeps a small head slice when the tail slice dominates the budget", () => {
  const text = Array.from({ length: 100 }, (_, index) => `line ${index}`).join("\n");
  const result = smartTruncate(text, {
    maxLines: 10,
    preserveHead: 1,
    preserveTail: 100,
    fitSlicesToMaxLines: true,
  });

  assert.ok(result.text.split("\n").length <= 10);
  assert.ok(result.text.includes("line 0"), "the one head line must survive");
  assert.ok(result.text.includes("line 99"), "tail line must survive");
});
