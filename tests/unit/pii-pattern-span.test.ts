import test from "node:test";
import assert from "node:assert/strict";
import { getPiiPatternSpanUpperBound } from "../../src/shared/utils/piiPatternSpan.ts";
import { compilePiiCustomPattern } from "../../src/shared/utils/piiCustomPatterns.ts";

test("bounded pattern grammar counts concatenation, classes and finite repeats", () => {
  const examples = [
    [/receipt/, 7],
    [/ID-[0-9]{2,4}/, 7],
    [/(ab){3}Z/, 7],
    [/ID\.\d{2}/, 5],
    [/a{0}b/, 1],
  ] as const;
  for (const [regex, expected] of examples) {
    assert.equal(getPiiPatternSpanUpperBound(regex, expected), expected);
    if (expected > 1) assert.equal(getPiiPatternSpanUpperBound(regex, expected - 1), null);
  }
});

test("unsupported grammar gives no finite-window qualification", () => {
  for (const regex of [/a+/, /ab?/, /x{2,}/, /red|blue/, /(?=abc)abc/, /(ab)\1/, /^abc$/]) {
    assert.equal(getPiiPatternSpanUpperBound(regex, 100), null);
  }
});

test("Unicode bound conservatively includes two UTF-16 units per atom", () => {
  assert.equal(getPiiPatternSpanUpperBound(/\[😀\]/u, 6), 6);
  assert.equal(getPiiPatternSpanUpperBound(/[😀a]{2}/u, 4), 4);
  assert.equal(getPiiPatternSpanUpperBound(/😀{3}/u, 5), null);
});

test("explicit bound is required and arithmetic cannot exceed it", () => {
  for (const budget of [0, -1, Infinity, NaN, 2.5]) {
    assert.equal(getPiiPatternSpanUpperBound(/abc/, budget), null);
  }
  assert.equal(getPiiPatternSpanUpperBound(/(ab{100}){100}/, 4096), null);
});

test("span analysis admits the last supported group depth", () => {
  const nested = (depth: number) => new RegExp("(".repeat(depth) + "x" + ")".repeat(depth));
  assert.equal(getPiiPatternSpanUpperBound(nested(31), 1), 1);
  assert.equal(getPiiPatternSpanUpperBound(nested(32), 1), 1);
  assert.equal(getPiiPatternSpanUpperBound(nested(33), 1), null);
});

test("span analysis independently bounds compiled regex source length", () => {
  // The operator-facing compiler has a smaller input limit; test this helper directly.
  const atLimit = new RegExp("x".repeat(8192));
  const overLimit = new RegExp("x".repeat(8193));
  assert.equal(getPiiPatternSpanUpperBound(atLimit, 8193), 8192);
  assert.equal(getPiiPatternSpanUpperBound(overLimit, 8193), null);
});

test("bounded compilation preserves the existing operator pattern length limit", () => {
  const atLimit = { type: "regex" as const, pattern: "x".repeat(500) };
  const overLimit = { type: "regex" as const, pattern: "x".repeat(501) };
  assert.equal(compilePiiCustomPattern(atLimit).ok, true);
  const accepted = compilePiiCustomPattern(atLimit, { maxCodeUnits: 500 });
  assert.equal(accepted.ok, true);
  if (accepted.ok) assert.equal(accepted.maxMatchCodeUnits, 500);
  assert.deepEqual(compilePiiCustomPattern(overLimit), { ok: false, reason: "too_long" });
  assert.deepEqual(compilePiiCustomPattern(overLimit, { maxCodeUnits: 8193 }), {
    ok: false,
    reason: "too_long",
  });
});

test("bounded admission reuses the original compiler without changing its behavior", () => {
  const finite = { type: "regex" as const, pattern: "REF-[0-9]{2}" };
  const original = compilePiiCustomPattern(finite);
  assert.equal(original.ok, true);
  assert.deepEqual(Object.keys(original).sort(), ["ok", "regex"]);
  const accepted = compilePiiCustomPattern(finite, { maxCodeUnits: 6 });
  assert.equal(accepted.ok, true);
  if (accepted.ok && original.ok) {
    assert.equal(accepted.maxMatchCodeUnits, 6);
    assert.equal(accepted.regex.source, original.regex.source);
    assert.equal(accepted.regex.flags, original.regex.flags);
  }
  assert.deepEqual(compilePiiCustomPattern(finite, { maxCodeUnits: 5 }), {
    ok: false,
    reason: "span_unavailable",
  });
  const broad = { type: "regex" as const, pattern: "REF-[0-9]+" };
  assert.equal(compilePiiCustomPattern(broad).ok, true);
  assert.deepEqual(compilePiiCustomPattern(broad, { maxCodeUnits: 100 }), {
    ok: false,
    reason: "span_unavailable",
  });
  const invalid = { type: "regex" as const, pattern: "[" };
  assert.deepEqual(
    compilePiiCustomPattern(invalid, { maxCodeUnits: 100 }),
    compilePiiCustomPattern(invalid)
  );
});

test("wildcard admission measures the compiled bounded pattern", () => {
  const pattern = { type: "wildcard" as const, pattern: "REF-**?" };
  const result = compilePiiCustomPattern(pattern, { maxCodeUnits: 69 });
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.maxMatchCodeUnits, 69);
  assert.deepEqual(compilePiiCustomPattern(pattern, { maxCodeUnits: 68 }), {
    ok: false,
    reason: "span_unavailable",
  });
});

test("every observed ordinary match fits the returned conservative bound", () => {
  const regexes = [/a[bc]{0,2}d/g, /(ab){1,2}c/g, /[😀a]{1,3}/gu];
  const samples = ["ad", "abcd", "abbcd", "abcabc", "ababcd", "😀a😀", "😀😀😀a"];
  for (const regex of regexes) {
    const bound = getPiiPatternSpanUpperBound(regex, 32);
    assert.notEqual(bound, null);
    for (const sample of samples) {
      for (const match of sample.matchAll(regex)) assert.ok(match[0].length <= bound!);
    }
  }
});
