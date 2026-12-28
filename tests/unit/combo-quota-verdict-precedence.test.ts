import assert from "node:assert/strict";
import test from "node:test";

import { isQuotaExhaustionResponse } from "../../open-sse/services/combo/quotaExhaustion";

function verdict(metric: string, status: number, code: string, type: string) {
  const message = `Rate limit for metric generativelanguage.googleapis.com/${metric}`;
  return isQuotaExhaustionResponse(
    Response.json({ error: { message, code, type } }, { status }),
    "gemini",
    "model"
  );
}

test("Gemini minute limits override terminal codes only on 429 responses", async () => {
  for (const metric of ["generate_content_requests", "generate_content_input_token_count"]) {
    assert.equal(await verdict(metric, 429, "insufficient_quota", "quota_exhausted"), false);
    assert.equal(await verdict(metric, 403, "insufficient_quota", "quota_exhausted"), true);
  }
});

test("unknown Gemini metrics defer to the structured error type when the code is generic", async () => {
  assert.equal(await verdict("custom_limit", 429, "generic_error", "rate_limit_error"), false);
  assert.equal(await verdict("custom_limit", 429, "generic_error", "Credits_Exhausted"), true);
});
