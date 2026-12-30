import assert from "node:assert/strict";
import test from "node:test";

import { RateLimitReason } from "../../open-sse/config/constants.ts";
import {
  isModelScopedFailure,
  isQuotaExhaustedSignal,
  isWorkspacePolicyBudget429,
} from "../../src/sse/services/modelScopedQuotaFailure.ts";

test("rate limits can be model scoped without exhausting the quota", () => {
  const rate = { reason: RateLimitReason.RATE_LIMIT_EXCEEDED };
  assert.equal(isQuotaExhaustedSignal(rate), false);
  assert.equal(isModelScopedFailure(400, false, rate), true);
  assert.equal(isModelScopedFailure(400, false, {}), false);
});

test("permanent failures and dedicated billing responses skip the quota fallback", () => {
  for (const signal of [{ reason: RateLimitReason.QUOTA_EXHAUSTED }, { creditsExhausted: true }]) {
    assert.equal(isQuotaExhaustedSignal(signal), true);
    assert.equal(isModelScopedFailure(400, false, signal), true);
    assert.equal(isModelScopedFailure(400, false, { ...signal, permanent: true }), false);
    assert.equal(isModelScopedFailure(402, false, signal), false);
  }
});

test("model retirement and unsupported model messages distinguish otherwise identical statuses", () => {
  assert.equal(isModelScopedFailure(410, true, {}), true);
  assert.equal(isModelScopedFailure(410, false, {}), false);
  assert.equal(isModelScopedFailure(401, false, {}, "Model alpha is not supported"), true);
  assert.equal(isModelScopedFailure(401, false, {}, "Operation is not supported"), false);
});

test("a payload size error must identify the exact requested model", () => {
  const message = "Request too large for model alpha-pro";
  assert.equal(isModelScopedFailure(413, false, {}, message, "alpha-pro"), true);
  assert.equal(isModelScopedFailure(413, false, {}, message, "alpha"), false);
});

test("workspace budget detection requires a complete phrase in text", () => {
  assert.equal(isWorkspacePolicyBudget429("WORKSPACE   BUDGET exceeded"), true);
  assert.equal(isWorkspacePolicyBudget429("Workspace policy limit reached"), true);
  assert.equal(isWorkspacePolicyBudget429("policy budgeting"), false);
  assert.equal(isWorkspacePolicyBudget429({ message: "workspace budget" }), false);
});
