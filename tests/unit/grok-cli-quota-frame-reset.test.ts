import assert from "node:assert/strict";
import test from "node:test";

import { decodeGrokCreditsFrame } from "../../open-sse/services/grokCliQuotaFrame.ts";

function credits(ratio: number, timestamp: number[]) {
  // Field 1 is a fixed64 usage ratio, field 5 is a nested Timestamp.
  const usage = Buffer.alloc(9);
  usage[0] = 0x09;
  usage.writeDoubleLE(ratio, 1);
  const info = Buffer.concat([usage, Buffer.from([0x2a, timestamp.length, ...timestamp])]);
  return Buffer.concat([Buffer.from([0x0a, info.length]), info]);
}

test("fixed64 usage preserves fractional percentages and rounds reset nanos to milliseconds", () => {
  // Timestamp with 1 second and 1,500,000 nanoseconds.
  const timestamp = [0x08, 1, 0x10, 0xe0, 0xc6, 0x5b];
  assert.deepEqual(decodeGrokCreditsFrame(credits(0.125, timestamp)), {
    percentUsed: 12.5,
    resetAt: "1970-01-01T00:00:01.002Z",
  });
});

test("a truncated reset timestamp leaves the independently decoded usage intact", () => {
  for (const timestamp of [[0x08], [0x08, 0x80], [0x00]]) {
    assert.deepEqual(decodeGrokCreditsFrame(credits(0.75, timestamp)), {
      percentUsed: 75,
      resetAt: null,
    });
  }
});

test("incomplete or non-finite fixed64 usage cannot be mistaken for an unused quota", () => {
  for (const ratio of [NaN, Infinity, -Infinity]) {
    assert.equal(decodeGrokCreditsFrame(credits(ratio, [0x08, 1])), null);
  }
  // Complete outer message with just seven of the eight bytes required by field 1.
  assert.equal(decodeGrokCreditsFrame(Buffer.from([0x0a, 8, 0x09, 0, 0, 0, 0, 0, 0, 0])), null);
});

test("omitted timestamp components default to zero independently", () => {
  assert.equal(
    decodeGrokCreditsFrame(credits(0.5, [0x08, 2]))?.resetAt,
    "1970-01-01T00:00:02.000Z"
  );
  assert.equal(
    decodeGrokCreditsFrame(credits(0.5, [0x10, 0xe0, 0xc6, 0x5b]))?.resetAt,
    "1970-01-01T00:00:00.002Z"
  );
});

test("incomplete length prefixes and incomplete data after a trailer yield no quota", () => {
  const trailer = Buffer.from([0x80, 0, 0, 0, 0]);
  const missingLength = Buffer.from([0x0a, 0x80]);
  assert.equal(decodeGrokCreditsFrame(missingLength), null);
  assert.equal(decodeGrokCreditsFrame(Buffer.concat([trailer, missingLength])), null);
});
