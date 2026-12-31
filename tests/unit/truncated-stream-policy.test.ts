import assert from "node:assert/strict";
import test from "node:test";

import {
  inheritTruncatedStreamPolicy,
  isTruncatedStreamResponse,
  markTruncatedStreamResponse,
} from "../../open-sse/utils/truncatedStreamPolicy.ts";

test("truncation follows response identity only through explicit inheritance", () => {
  const original = new Response(null);
  assert.equal(markTruncatedStreamResponse(original), original);
  assert.equal(isTruncatedStreamResponse(original), true);
  const copy = original.clone();
  assert.equal(isTruncatedStreamResponse(copy), false);
  assert.equal(inheritTruncatedStreamPolicy(original, copy), copy);
  assert.equal(isTruncatedStreamResponse(copy), true);
});

test("unknown values and unmarked responses cannot supply a truncation marker", () => {
  for (const candidate of [
    null,
    undefined,
    1,
    "length",
    {},
    { truncated: true },
    new Response(null),
  ]) {
    assert.equal(isTruncatedStreamResponse(candidate), false);
  }
  const target = new Response(null);
  inheritTruncatedStreamPolicy(new Response(null), target);
  assert.equal(isTruncatedStreamResponse(target), false);
});
