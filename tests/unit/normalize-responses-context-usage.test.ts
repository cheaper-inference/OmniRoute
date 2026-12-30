import assert from "node:assert/strict";
import test from "node:test";

import { normalizeResponsesContextUsage } from "../../open-sse/utils/normalizeResponsesContextUsage.ts";

test("excluded writes enter Responses context once without mutating upstream details", () => {
  const details = Object.freeze({
    cache_creation_in_prompt: false,
    cache_creation_tokens: 5,
    cached_tokens: 2,
  });
  const usage = Object.freeze({
    input_tokens: 10,
    output_tokens: 3,
    input_tokens_details: details,
  });
  const normalized = normalizeResponsesContextUsage(usage);
  assert.deepEqual(normalized, {
    input_tokens: 15,
    output_tokens: 3,
    total_tokens: 18,
    input_tokens_details: { ...details, cache_creation_in_prompt: true },
  });
  assert.equal(normalizeResponsesContextUsage(normalized), normalized);
});

test("incomplete or invalid cache write details leave usage untouched", () => {
  const excluded = { cache_creation_in_prompt: false };
  for (const details of [
    null,
    [],
    { cache_creation_tokens: 3 },
    { ...excluded, cache_creation_tokens: "3" },
    { ...excluded, cache_creation_tokens: Infinity },
    { ...excluded, cache_creation_tokens: 0 },
    Object.assign([], excluded, { cache_creation_tokens: 3 }),
  ]) {
    const usage = { input_tokens: 10, input_tokens_details: details };
    assert.equal(normalizeResponsesContextUsage(usage), usage);
  }
});

test("the normalized total uses the same cache count that was validated", () => {
  let count = 4;
  const input_tokens_details = {
    cache_creation_in_prompt: false,
    get cache_creation_tokens() {
      return count++;
    },
  };
  const result = normalizeResponsesContextUsage({
    input_tokens: 10,
    total_tokens: 12,
    input_tokens_details,
  });
  assert.equal(result.input_tokens, 14);
  assert.equal(result.total_tokens, 16);
});
