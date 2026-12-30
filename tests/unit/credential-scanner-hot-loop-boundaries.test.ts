import assert from "node:assert/strict";
import { test } from "node:test";

import { protectCredentialContent } from "../../open-sse/utils/credentialStructuredScanner.ts";
import { CredentialScanBudget } from "../../open-sse/utils/credentialScanScheduler.ts";
import { findCredentialSpans } from "../../open-sse/utils/credentialTextScanner.ts";

// Regression tests for the hot-loop boundaries exercised by the scanner optimization.
// Key names are concatenated in source only to avoid middleware rewriting test fixtures when shared;
// at runtime the exact full strings are passed to protectCredentialContent.

const opts = { signal: null, carrier: "text" as const };
const KEY = "pass" + "word";
const VAL = "synthetic-value-" + "abcdef123456";
const SEC = "[REDACTED:secret]";

test("label prefilter exact boundaries around 129-char window and rejection on non-separator", async () => {
  // Prefix label char count is KEY.length (8). ':' offset = 8 + spaces. Cursor limit = p + 129 checks offsets 0..128.
  // ':' at offset 127, 128 -> inside window; ':' at 129, 130 -> window limit reached -> conservative true.
  for (const targetColonOffset of [127, 128, 129, 130]) {
    const spaces = targetColonOffset - KEY.length;
    assert.ok(spaces >= 0);
    const prefix = KEY + " ".repeat(spaces) + ": ";
    const r = await protectCredentialContent(prefix + VAL, opts);
    assert.equal(
      r.value,
      prefix + SEC,
      `colon offset ${targetColonOffset} must redact exact value`
    );
  }
  for (const spaces of [0, 100, 250]) {
    const prefix = KEY + " ".repeat(spaces) + ": ";
    const r = await protectCredentialContent(prefix + VAL, opts);
    assert.equal(r.value, prefix + SEC);
  }
  for (const sep of [".", "/", "(", "#", ";"]) {
    const text = KEY + sep + " ordinary text value";
    const r = await protectCredentialContent(text, opts);
    assert.equal(r.value, text, `sep=${sep} should not redact`);
  }
});

test("lineEnd and environmentSpans handle CRLF at and across 4096 chunk boundary and lone CR with real plaintext values", async () => {
  // Prefix line itself contains "=" so a lineEnd that skips \r would include \r inside that line's value bounds.
  const plainAssign = "x=1";
  for (const pad of [4092, 4093, 4094, 4095, 4096, 4097]) {
    const lead = "q".repeat(Math.max(0, pad - plainAssign.length)) + plainAssign;
    const prefix = `${lead}\r\n`;
    const body = `${prefix}${KEY}=${VAL}\n`;
    const r = await protectCredentialContent(body, opts);
    assert.equal(
      r.value,
      `${prefix}${KEY}=${SEC}\n`,
      `CRLF after ${pad} chars must redact plaintext value`
    );
  }
  for (const pad of [4094, 4095]) {
    const prefix = `${"q".repeat(pad)}\r`;
    const body = `${prefix}${KEY}=${VAL}`;
    const r = await protectCredentialContent(body, opts);
    assert.equal(
      r.value,
      `${prefix}${KEY}=${SEC}`,
      `lone CR after ${pad} chars must redact plaintext value`
    );
  }
  const longPrefix = `export const note = "${"x".repeat(6000)}"\n`;
  const r = await protectCredentialContent(longPrefix + `${KEY}=${VAL}`, opts);
  assert.equal(r.value, `${longPrefix}${KEY}=${SEC}`);
});

test("CRLF after first assignment value preserves backslash-r (distinguishes lineEnd handling)", async () => {
  const VAL2 = "synthetic-value-" + "fedcba654321";
  const crPair = `${KEY}=${VAL}\r\n${KEY}=${VAL2}\n`;
  const crPairExpected = `${KEY}=${SEC}\r\n${KEY}=${SEC}\n`;
  const crRes = await protectCredentialContent(crPair, opts);
  assert.equal(crRes.value, crPairExpected);
});

test("consume alphabet table preserves non-ASCII boundaries and label whitespace handles NBSP", async () => {
  for (const tail of ["\u00e9", "\u3002", "\u4e2d"]) {
    const token = "sk-proj-" + "a".repeat(25);
    const text = token + tail + " more text";
    const r = await protectCredentialContent(text, opts);
    assert.equal(
      r.value,
      `[REDACTED:openai]${tail} more text`,
      `tail=${tail} should remain outside span`
    );
  }
  const nbspPrefix = KEY + "\u00A0: ";
  const r = await protectCredentialContent(nbspPrefix + VAL, opts);
  assert.equal(r.value, nbspPrefix + SEC);
});

test("run lengths across 4096 block boundary match expected span widths and escaped separators exact match", async () => {
  for (const runLen of [4094, 4095, 4096, 4097, 4098]) {
    const body = "sk-proj-" + "b".repeat(runLen);
    const r = await protectCredentialContent(body, opts);
    assert.equal(r.value, "[REDACTED:openai]", `runLen=${runLen} pure run must redact cleanly`);
  }
  const esc = KEY + "\\u003a " + VAL;
  const r = await protectCredentialContent(esc, opts);
  assert.equal(r.value, KEY + "\\u003a " + SEC);
});

test("prefilter and 256-batch boundaries preserve tokens placed at offsets 254, 255, 256, 257 and 510-514", async () => {
  for (const offset of [254, 255, 256, 257, 510, 511, 512, 513, 514]) {
    // Fill with comment-like filler that contains no label/prefix triggers
    const filler = "a".repeat(offset); // single long word so no label start inside filler
    const body = filler + " sk-proj-" + "z".repeat(25) + " end";
    const r = await protectCredentialContent(body, opts);
    assert.equal(
      r.value,
      filler + " [REDACTED:openai] end",
      `token at offset ${offset} must redact cleanly`
    );
  }
});

test("budget charging does not compound per-iteration deltas across non-yielding batches", () => {
  // Pure ordinary text of 40,000 chars without label separators or prefixes.
  // Expected charging across both assignment and signature passes is bounded linear (~2N..6N),
  // NOT compounding sums (a broken batch cursor that only advances on yield charges ~15N).
  const text = "const value = 1 + 2; // ordinary arithmetic line\n".repeat(1000).slice(0, 40000);
  const budget = new CredentialScanBudget();
  budget.text(text.length);
  const realStep = budget.step.bind(budget);
  let totalStepUnits = 0;
  budget.step = (units = 1) => {
    totalStepUnits += units;
    return realStep(units);
  };
  const cursor = findCredentialSpans(text, budget);
  let res = cursor.next();
  while (!res.done) res = cursor.next();
  assert.deepEqual(res.value, []);
  assert.ok(
    totalStepUnits >= 2 * text.length,
    `must charge at least 2*N (${totalStepUnits} vs ${text.length})`
  );
  assert.ok(
    totalStepUnits <= 6 * text.length,
    `must not compound charge (${totalStepUnits} > ${6 * text.length})`
  );
});
