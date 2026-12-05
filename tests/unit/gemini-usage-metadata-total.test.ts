import test from "node:test";
import assert from "node:assert/strict";

import { buildGeminiUsageMetadata } from "../../open-sse/translator/response/geminiUsageMetadata.ts";

test("totalTokenCount is prompt + completion when the upstream sends no total_tokens", () => {
  assert.equal(
    buildGeminiUsageMetadata({ prompt_tokens: 10, completion_tokens: 5 }).totalTokenCount,
    15
  );
});

test("totalTokenCount is input + output for Responses-style usage without a total", () => {
  assert.equal(
    buildGeminiUsageMetadata({ input_tokens: 10, output_tokens: 5 }).totalTokenCount,
    15
  );
});

test("totalTokenCount keeps the total the upstream reports", () => {
  assert.equal(
    buildGeminiUsageMetadata({ prompt_tokens: 10, completion_tokens: 5, total_tokens: 99 })
      .totalTokenCount,
    99
  );
});

test("totalTokenCount counts reasoning tokens once: completion_tokens already includes them", () => {
  const usage = buildGeminiUsageMetadata({
    prompt_tokens: 10,
    completion_tokens: 8,
    completion_tokens_details: { reasoning_tokens: 3 },
  });
  assert.equal(usage.candidatesTokenCount, 5);
  assert.equal(usage.thoughtsTokenCount, 3);
  assert.equal(usage.totalTokenCount, 18);
});
