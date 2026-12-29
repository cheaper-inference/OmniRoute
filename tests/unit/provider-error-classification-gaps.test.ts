import test from "node:test";
import assert from "node:assert/strict";

import { classify429, looksLikeQuotaExhausted } from "../../src/shared/utils/classify429.ts";
import { isContentPolicyRefusal } from "../../open-sse/utils/contentPolicyError.ts";
import { checkFallbackError, getProviderProfile } from "../../open-sse/services/accountFallback.ts";
import { buildErrorBody } from "../../open-sse/utils/error.ts";
import { setOperatorProviderErrorRules } from "../../open-sse/config/providerErrorRules.ts";

const HOUR_MS = 3_600_000;

// ── Cerebras: token_quota_exceeded is the per-minute token throttle ─────────────────
const CEREBRAS_BODY = {
  message: "Tokens per minute limit exceeded - too many tokens processed.",
  type: "too_many_tokens_error",
  param: "quota",
  code: "token_quota_exceeded",
};

test("Cerebras token_quota_exceeded 429 is a rate limit, not an account quota", () => {
  assert.equal(classify429({ status: 429, body: CEREBRAS_BODY }), "rate_limit");
  assert.equal(classify429({ status: 429, body: { error: CEREBRAS_BODY } }), "rate_limit");
  assert.equal(classify429({ status: 429, body: JSON.stringify(CEREBRAS_BODY) }), "rate_limit");
  assert.equal(looksLikeQuotaExhausted(CEREBRAS_BODY), false);
});

test("token_quota_exceeded beside a longer window or a spent balance stays quota", () => {
  assert.equal(
    classify429({
      status: 429,
      body: { code: "token_quota_exceeded", message: "daily token allocation is spent" },
    }),
    "quota_exhausted"
  );
  assert.equal(
    classify429({
      status: 429,
      body: { code: "token_quota_exceeded", message: "insufficient balance, please recharge" },
    }),
    "quota_exhausted"
  );
});

// ── Z.ai plan problems on 429 ───────────────────────────────────────────────────────
const ZAI_PLAN_TEXTS = [
  "Your GLM Coding Plan package has expired and is temporarily unavailable. You can resume using it after renewing the subscription on the official website.",
  "Your current subscription plan does not yet include access to glm-5",
];

for (const text of ZAI_PLAN_TEXTS) {
  test(`Z.ai plan text is quota, not a throttle: ${text.slice(0, 40)}`, () => {
    assert.equal(
      classify429({ status: 429, body: { error: { message: text } } }),
      "quota_exhausted"
    );
    assert.equal(looksLikeQuotaExhausted(text), true);
    const fallback = checkFallbackError(429, text, 0, "glm-5", "glm", null, null, { code: "1309" });
    assert.equal(fallback.shouldFallback, true);
    assert.equal(fallback.reason, "quota_exhausted");
    assert.ok(
      fallback.cooldownMs >= HOUR_MS,
      `cooldown ${fallback.cooldownMs}ms is not a long lock`
    );
  });
}

test("Z.ai code 1308 with a Chinese-only message cools down like a usage cap", () => {
  const fallback = checkFallbackError(
    429,
    "已达到 5 小时的使用上限。",
    0,
    "glm-5",
    "glm",
    null,
    null,
    { code: "1308" }
  );
  assert.equal(fallback.reason, "quota_exhausted");
  assert.ok(fallback.cooldownMs >= HOUR_MS, `cooldown ${fallback.cooldownMs}ms is not a long lock`);
});

test("Z.ai code 1308 or 1310 alone is a usage cap, as a string or a number", () => {
  for (const code of ["1308", 1310]) {
    const fallback = checkFallbackError(429, "request rejected", 0, "glm-5", "glm", null, null, {
      code: code as unknown as string,
    });
    assert.equal(fallback.reason, "quota_exhausted", `code ${code}`);
    assert.ok(fallback.cooldownMs >= HOUR_MS, `code ${code}`);
  }
});

test("code 1308 from a provider that is not Z.ai is not a usage cap", () => {
  const fallback = checkFallbackError(429, "request rejected", 0, "m", "openai", null, null, {
    code: "1308",
  });
  assert.equal(fallback.reason, "rate_limit_exceeded");
});

test("a plain Z.ai concurrency or rate 429 keeps its short cooldown", () => {
  const fallback = checkFallbackError(429, "rate limit reached", 0, "glm-5", "glm", null, null, {
    code: "1302",
  });
  assert.equal(fallback.reason, "rate_limit_exceeded");
  assert.ok(fallback.cooldownMs < HOUR_MS);
});

// ── Content-policy refusals from other gateways ─────────────────────────────────────
const REFUSALS: Array<[string, number, { code?: string; type?: string }]> = [
  ["Azure content_filter", 400, { code: "content_filter" }],
  ["Azure ResponsibleAIPolicyViolation", 400, { code: "ResponsibleAIPolicyViolation" }],
  ["Alibaba DataInspectionFailed", 400, { code: "DataInspectionFailed" }],
  ["Alibaba data_inspection_failed (compat mode)", 400, { code: "data_inspection_failed" }],
  ["NewAPI sensitive_words_detected on HTTP 500", 500, { code: "sensitive_words_detected" }],
  ["moderation_blocked", 400, { code: "moderation_blocked" }],
];

for (const [name, status, structured] of REFUSALS) {
  test(`content-policy refusal: ${name}`, () => {
    assert.equal(isContentPolicyRefusal(structured), true);
    const fallback = checkFallbackError(
      status,
      "Synthetic refusal",
      0,
      "m",
      "openai",
      null,
      null,
      structured
    );
    assert.equal(fallback.shouldFallback, false);
    assert.equal(fallback.cooldownMs, 0);
    assert.equal(fallback.reason, "content_policy_refusal");
    assert.equal(fallback.skipProviderBreaker, true);
  });
}

test("the new refusal codes survive the public error projection", () => {
  for (const [, status, structured] of REFUSALS) {
    const body = buildErrorBody(status, "Synthetic refusal", undefined, structured);
    assert.equal(body.error.code, structured.code);
  }
});

test("refusal codes match exactly, never as a prefix or from message text", () => {
  assert.equal(isContentPolicyRefusal({ code: "content_filter_unrelated" }), false);
  assert.equal(isContentPolicyRefusal({ code: "server_error" }), false);
  const fallback = checkFallbackError(
    500,
    "content_filter sensitive_words_detected",
    0,
    "m",
    "openai",
    null,
    null,
    {
      code: "server_error",
    }
  );
  assert.equal(fallback.shouldFallback, true);
});

// ── OpenCode Zen / Go typed account caps ────────────────────────────────────────────
for (const type of ["GoUsageLimitError", "BudgetLimitError", "CreditLimitExceeded"]) {
  test(`OpenCode ${type} 429 is an account cap with a long cooldown`, () => {
    const fallback = checkFallbackError(
      429,
      "Usage cap reached for this account.",
      0,
      "glm-5",
      "opencode-go",
      null,
      null,
      { type }
    );
    assert.equal(fallback.reason, "quota_exhausted");
    assert.ok(
      fallback.cooldownMs >= HOUR_MS,
      `cooldown ${fallback.cooldownMs}ms is not a long lock`
    );
  });
}

test("OpenCode FreeUsageLimitError keeps its existing handling", () => {
  const fallback = checkFallbackError(
    429,
    "Rate limit exceeded. Please try again later.",
    0,
    "m",
    "opencode-zen",
    null,
    null,
    { type: "FreeUsageLimitError" }
  );
  assert.equal(fallback.reason, "rate_limit_exceeded");
  assert.ok(fallback.cooldownMs < HOUR_MS);
});

test("OpenCode CreditLimitExceeded on 402 stays quota_exhausted", () => {
  const fallback = checkFallbackError(
    402,
    "Credit limit exceeded.",
    0,
    "m",
    "opencode-zen",
    null,
    null,
    {
      type: "CreditLimitExceeded",
    }
  );
  assert.equal(fallback.reason, "quota_exhausted");
});

// ── A typed account cap yields to an operator rule and to the upstream's own weekly reset ──
const DAY_MS = 24 * HOUR_MS;
// A profile that ignores Retry-After style hints: only the weekly body parse can see the reset.
const NO_HINTS = { ...getProviderProfile("glm"), useUpstreamRetryHints: false };

test("Z.ai 1310 with 'Resets in 6 days' waits six days when the profile ignores retry hints", () => {
  const fallback = checkFallbackError(
    429,
    "[1310][Weekly/Monthly Limit Exhausted. Resets in 6 days.]",
    0,
    "glm-5",
    "glm",
    null,
    NO_HINTS,
    { code: "1310" }
  );
  assert.equal(fallback.reason, "quota_exhausted");
  assert.equal(fallback.cooldownMs, 6 * DAY_MS);
});

test("Z.ai 1310 with an absolute reset time waits until that time when hints are ignored", () => {
  const resetAt = new Date(Date.now() + 3 * DAY_MS).toISOString().slice(0, 19).replace("T", " ");
  const fallback = checkFallbackError(
    429,
    `[1310][Weekly/Monthly Limit Exhausted. Your limit will reset at ${resetAt}]`,
    0,
    "glm-5",
    "glm",
    null,
    NO_HINTS,
    { code: "1310" }
  );
  assert.ok(fallback.cooldownMs > 2 * DAY_MS, `cooldown ${fallback.cooldownMs}ms`);
});

test("Z.ai 1310 without any reset text keeps the one-hour default", () => {
  const fallback = checkFallbackError(429, "request rejected", 0, "glm-5", "glm", null, NO_HINTS, {
    code: "1310",
  });
  assert.equal(fallback.cooldownMs, HOUR_MS);
});

test("an operator rule that matches a typed account cap sets its cooldown and scope", () => {
  setOperatorProviderErrorRules({
    "opencode-go": [
      { status: 429, match: "budget cap", scope: "provider", cooldownMs: 2 * DAY_MS },
    ],
  });
  try {
    const fallback = checkFallbackError(
      429,
      "Budget cap reached for this account.",
      0,
      "m",
      "opencode-go",
      null,
      null,
      { type: "BudgetLimitError" }
    );
    assert.equal(fallback.cooldownMs, 2 * DAY_MS);
    assert.equal(fallback.ruleScope, "provider");
  } finally {
    setOperatorProviderErrorRules(undefined);
  }
});

test("an operator rule that does not match leaves the typed cap on its default window", () => {
  setOperatorProviderErrorRules({
    "opencode-go": [
      { status: 429, match: "something else", scope: "provider", cooldownMs: 2 * DAY_MS },
    ],
  });
  try {
    const fallback = checkFallbackError(
      429,
      "Budget cap reached for this account.",
      0,
      "m",
      "opencode-go",
      null,
      null,
      { type: "BudgetLimitError" }
    );
    assert.equal(fallback.cooldownMs, HOUR_MS);
  } finally {
    setOperatorProviderErrorRules(undefined);
  }
});
