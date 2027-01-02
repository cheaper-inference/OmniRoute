/**
 * DashScope answers the per-minute throttle and a spent free quota with the same 429 code,
 * `Throttling.AllocationQuota`, and words a spent Coding Plan window alike. Only the first one
 * is a short rate limit.
 * An error rule or default that the operator configured applies to the throttle too.
 * https://www.alibabacloud.com/help/en/model-studio/error-code
 */
import test from "node:test";
import assert from "node:assert/strict";
import { checkFallbackError } from "../../open-sse/services/accountFallback.ts";
import { isDashScopeTokenThrottle } from "../../open-sse/services/accountFallback/creditExhaustionSignals.ts";
import {
  setOperatorProviderErrorDefaults,
  setOperatorProviderErrorRules,
} from "../../open-sse/config/providerErrorRules.ts";

const SENTENCE = "You exceeded your current quota, please check your plan and billing details.";
const ALLOCATED = "Allocated quota exceeded, please increase your quota limit.";
const THROTTLING = "Throttling.AllocationQuota";

const read = (provider: string, message: string, code: string) =>
  checkFallbackError(
    429,
    JSON.stringify({ error: { message, type: code, code } }),
    0,
    "qwen3-max",
    provider,
    null,
    null,
    { code, type: code }
  );

test.afterEach(() => {
  setOperatorProviderErrorRules(null);
  setOperatorProviderErrorDefaults(null);
});

for (const [provider, message] of [
  ["alibaba", "Free allocated quota exceeded."],
  ["qwen-cloud-token-plan", "hour allocated quota exceeded"],
  ["qwen-cloud-token-plan", "week allocated quota exceeded"],
  ["qwen-cloud-token-plan", "month allocated quota exceeded"],
]) {
  test(`a spent allowance is not a short rate limit: ${message}`, () => {
    assert.equal(read(provider, message, THROTTLING).reason, "quota_exhausted");
  });
}

test("an operator error rule wins over the throttle reading", () => {
  setOperatorProviderErrorRules({
    alibaba: [{ status: 429, scope: "connection", reason: "quota_exhausted", cooldownMs: 900_000 }],
  });
  for (const code of ["insufficient_quota", THROTTLING]) {
    const result = read("alibaba", SENTENCE, code);
    assert.equal(result.reason, "quota_exhausted", code);
    assert.equal(result.cooldownMs, 900_000, code);
  }
});

test("an operator default cooldown applies to the throttle", () => {
  setOperatorProviderErrorDefaults({ alibaba: { cooldownMs: 600_000 } });
  assert.equal(read("alibaba", SENTENCE, "insufficient_quota").cooldownMs, 600_000);
});

test("both documented throttle sentences are a rate limit, on the China site too", () => {
  for (const provider of ["alibaba", "alibaba-cn", "qwen-cloud"]) {
    for (const message of [SENTENCE, ALLOCATED]) {
      const result = read(provider, message, "insufficient_quota");
      assert.equal(result.reason, "rate_limit_exceeded", `${provider}: ${message}`);
      assert.ok(result.cooldownMs <= 70_000, `rests ${result.cooldownMs} ms`);
      assert.ok(!result.creditsExhausted);
    }
  }
});

test("the documented link is read after the sentence, in linear time", () => {
  const link = "https://www.alibabacloud.com/help/en/model-studio/error-code#token-limit";
  assert.equal(isDashScopeTokenThrottle("openai", `${SENTENCE} ${link}`), true);
  assert.equal(isDashScopeTokenThrottle("openai", `${link} ${SENTENCE}`), false);

  const started = performance.now();
  assert.equal(
    isDashScopeTokenThrottle("openai", "exceeded your current quota ".repeat(20_000)),
    false
  );
  assert.ok(performance.now() - started < 1_000, "a long error text must not block the server");
});
