import test from "node:test";
import assert from "node:assert/strict";

import {
  classifyProviderError,
  PROVIDER_ERROR_TYPES,
} from "../../open-sse/services/errorClassifier.ts";
import { isModelScopedAccessDenial } from "../../open-sse/services/accountFallback/modelScopedAccessDenial.ts";
import { checkFallbackError } from "../../open-sse/services/accountFallback.ts";

const KIMI = ["kimi-coding", "kimi-coding-apikey"] as const;
const body = (message: string, type = "access_terminated_error") => ({ error: { message, type } });

// Official error reference, read on 2026-12-25:
// https://www.kimi.com/code/docs/en/kimi-code/error-reference.html
const OFFICIAL_MODEL = [
  "Your current subscription does not have access to k3.1-pro. Upgrade to higher-tier Kimi Code plans. Upgrade: https://www.kimi.com/code?from=server_k31-pro_error#pricing",
  "Your current subscription does not have access to k3.2-flash. Upgrade to higher-tier Kimi Code plans. Upgrade: https://www.kimi.com/code?from=server_k32-flash_error#pricing",
  "Your current subscription does not have access to k3. Upgrade to higher-tier Kimi Code plans. Upgrade: Upgrade: https://www.kimi.com/code?from=server_k3_error#pricing",
  "Your current subscription does not have access to kimi-for-coding-highspeed. Upgrade to higher-tier Kimi Code plans. Upgrade: Upgrade: https://www.kimi.com/code?from=server_highspeed_error#pricing",
  "Your current subscription does not have access to k3.1-pro-highspeed. Upgrade to higher-tier Kimi Code plans. Upgrade: https://www.kimi.com/code?from=server_k31-pro-highspeed_error#pricing",
];
const OFFICIAL_CONTEXT = [
  "Your current plan supports only k3.1-pro up to 256K context. 1M context is available on higher-tier Kimi Code plans. Upgrade: https://www.kimi.com/code?from=server_k31-pro_error#pricing",
  "Your current plan supports only k3 up to 256K context. 1M context is available on higher-tier Kimi Code plans. Upgrade: https://www.kimi.com/code?from=server_k3_error#pricing",
];
const OFFICIAL_MEMBERSHIP =
  "We're unable to verify your membership benefits at this time. Please ensure your membership is active.";
// The reference lists the window texts under 429. The weekly one was also reported as a 403:
// https://github.com/openclaw/openclaw/issues/142524
const WINDOWS = [
  "You've reached your weekly (7-day) usage limit. Your quota will reset when the current 7-day window ends. To continue now, purchase extra usage or upgrade your plan: https://www.kimi.com/membership/subscription?tab=quota",
  "You've reached your 5-hour usage limit. Your quota will reset when the current 5-hour window ends. To continue now, purchase extra usage or upgrade your plan: https://www.kimi.com/membership/subscription?tab=quota",
  "You've reached your monthly usage limit for this billing cycle",
];
// https://github.com/MoonshotAI/kimi-code/issues/413 and
// https://github.com/openclaw/openclaw/issues/8803
const CLIENT =
  "Kimi For Coding is currently only available for Coding Agents such as Kimi CLI, Claude Code, Roo Code, Kilo Code, etc.";
// https://github.com/MoonshotAI/kimi-code/issues/6318 ("Kimi Code" is the product, not a model)
const PRODUCT = "Your current subscription does not have access to Kimi Code";

test("a Kimi model outside the plan is a model fact on 403 and 401", () => {
  for (const provider of KIMI) {
    for (const message of OFFICIAL_MODEL) {
      // 401 for the same wording: https://github.com/MoonshotAI/kimi-code/issues/3899
      for (const status of [401, 403]) {
        for (const payload of [body(message), message]) {
          assert.equal(
            classifyProviderError(status, payload, provider),
            PROVIDER_ERROR_TYPES.MODEL_NOT_FOUND,
            `${provider} ${status} ${message}`
          );
        }
        assert.equal(isModelScopedAccessDenial(provider, status, message), true, message);
      }
    }
  }
});

test("a Kimi context size above the plan refuses the request", () => {
  for (const provider of KIMI) {
    for (const message of OFFICIAL_CONTEXT) {
      assert.equal(
        classifyProviderError(403, body(message), provider),
        PROVIDER_ERROR_TYPES.CONTEXT_OVERFLOW,
        message
      );
    }
  }
});

test("a spent Kimi usage window sent as 403 does not ban the login", () => {
  const [weekly, fiveHour, monthly] = WINDOWS;
  const expected = [
    [weekly, PROVIDER_ERROR_TYPES.RATE_LIMITED],
    [fiveHour, PROVIDER_ERROR_TYPES.RATE_LIMITED],
    [monthly, PROVIDER_ERROR_TYPES.QUOTA_EXHAUSTED],
  ];
  for (const [message, type] of expected) {
    assert.equal(classifyProviderError(403, body(message), "kimi-coding"), type, message);
    // An API key was never banned by these texts and already gets a pause.
    assert.equal(classifyProviderError(403, body(message), "kimi-coding-apikey"), null, message);
  }
});

test("an unverified Kimi membership or a refused client does not ban the login", () => {
  for (const message of [OFFICIAL_MEMBERSHIP, CLIENT, PRODUCT]) {
    assert.equal(
      classifyProviderError(403, body(message), "kimi-coding"),
      PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR,
      message
    );
    // An API key was never banned by these texts and keeps its short pause.
    assert.equal(classifyProviderError(403, body(message), "kimi-coding-apikey"), null, message);
    assert.equal(isModelScopedAccessDenial("kimi-coding", 403, message), false, message);
  }
});

test("a cut text is recognised up to the words that name the refusal", () => {
  const cut: Array<[string, string]> = [
    ["Your current subscription does not have access to k3.1-p", "MODEL_NOT_FOUND"],
    ["Your current subscription does not have access", "PROJECT_ROUTE_ERROR"],
    ["Your current plan supports only k3 up to 25", "CONTEXT_OVERFLOW"],
    ["You've reached your weekly (7-da", "RATE_LIMITED"],
    ["You\u2019ve reached your 5-hour usage limit", "RATE_LIMITED"],
    ["We're unable to verify your membership ben", "PROJECT_ROUTE_ERROR"],
    ["Kimi For Coding is currently only available for Coding Ag", "PROJECT_ROUTE_ERROR"],
  ];
  for (const [message, type] of cut) {
    assert.equal(
      classifyProviderError(403, message, "kimi-coding"),
      PROVIDER_ERROR_TYPES[type as keyof typeof PROVIDER_ERROR_TYPES],
      message
    );
  }
  // Cut before any of those words, it is an unknown refusal.
  assert.equal(
    classifyProviderError(403, "Your current subs", "kimi-coding"),
    PROVIDER_ERROR_TYPES.FORBIDDEN
  );
});

test("Chinese text around the English message changes nothing, Chinese alone is unknown", () => {
  // The Chinese reference prints the server messages in English:
  // https://www.kimi.com/code/docs/kimi-code/error-reference.html
  assert.equal(
    classifyProviderError(403, `权限错误：${OFFICIAL_MODEL[0]}（升级套餐）`, "kimi-coding"),
    PROVIDER_ERROR_TYPES.MODEL_NOT_FOUND
  );
  assert.equal(
    classifyProviderError(403, body("当前订阅未包含 k3.1-pro 的访问权限。"), "kimi-coding"),
    PROVIDER_ERROR_TYPES.FORBIDDEN
  );
});

test("an unknown Kimi 403 and a real account penalty keep their verdict", () => {
  for (const message of [
    "Access denied for this account.",
    "Your account has been terminated.",
    "Access terminated. Review our Community Guidelines",
  ]) {
    assert.equal(
      classifyProviderError(403, body(message), "kimi-coding"),
      PROVIDER_ERROR_TYPES.FORBIDDEN,
      message
    );
    assert.equal(classifyProviderError(403, body(message), "kimi-coding-apikey"), null, message);
  }
  for (const text of [CLIENT, OFFICIAL_MEMBERSHIP, OFFICIAL_CONTEXT[0], WINDOWS[1]]) {
    assert.notEqual(
      classifyProviderError(403, body(`Your account has been suspended. ${text}`), "kimi-coding"),
      PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR,
      text
    );
  }
  assert.equal(
    classifyProviderError(403, body(`Your account has been suspended. ${CLIENT}`), "kimi-coding"),
    PROVIDER_ERROR_TYPES.ACCOUNT_DEACTIVATED
  );
});

test("the same texts change nothing for other providers or for a Kimi 429", () => {
  assert.equal(
    classifyProviderError(403, body("Access denied."), "claude"),
    PROVIDER_ERROR_TYPES.FORBIDDEN
  );
  const all = [...OFFICIAL_MODEL, ...OFFICIAL_CONTEXT, ...WINDOWS, OFFICIAL_MEMBERSHIP, CLIENT];
  for (const message of all) {
    for (const provider of ["claude", "codex", "kiro", "moonshot", "kimi-web", "openrouter"]) {
      const unknown = classifyProviderError(403, body("Access denied."), provider);
      assert.equal(
        classifyProviderError(403, body(message), provider),
        unknown,
        `${provider} ${message}`
      );
      assert.equal(isModelScopedAccessDenial(provider, 403, message), false, message);
    }
  }
  for (const message of WINDOWS) {
    assert.equal(
      classifyProviderError(429, body(message), "kimi-coding"),
      PROVIDER_ERROR_TYPES.RATE_LIMITED,
      message
    );
  }
});

test("the weekly pause uses the date in the body and falls back to a day without one", () => {
  const without = checkFallbackError(403, WINDOWS[0], 0, "k3", "kimi-coding");
  assert.equal(without.reason, "quota_exhausted");
  assert.equal(without.cooldownMs, 24 * 60 * 60 * 1000);

  // The published text carries no date. This wording is ours, to cover a body that does.
  const reset = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString();
  const dated = checkFallbackError(
    403,
    `You've reached your weekly (7-day) usage limit. Your quota will reset at ${reset}`,
    0,
    "k3",
    "kimi-coding"
  );
  assert.equal(dated.reason, "quota_exhausted");
  assert.ok(Math.abs(dated.cooldownMs - 3 * 24 * 60 * 60 * 1000) < 5_000, String(dated.cooldownMs));
});
