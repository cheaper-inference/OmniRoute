/**
 * iid 271 — provider rate-limit SUBCODE classification (pure half) + its wiring into
 * checkFallbackError: a structured `error.code` on a 429 names the KIND of limit, and the
 * retry policy follows the kind — not the status.
 *
 * Contract under test:
 *  - six Ark codes → six classes → four policies (operator table, iid 271);
 *  - opt-in: a provider absent from the table, or an unknown code, is NOT classified and
 *    checkFallbackError returns exactly what it returned before (zero regression);
 *  - concurrency-hold fails over on the first refusal with a short fixed cooldown and never
 *    climbs the backoff ladder (no retry storm);
 *  - quota-park parks the connection for a day, marks it credits-exhausted, flags haltRetry;
 *  - an upstream Retry-After hint stays authoritative (the slower ladder never overrides it);
 *  - the class lands on the call log through the resilience-action accumulator.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { checkFallbackError } from "../../open-sse/services/accountFallback.ts";
import {
  CONCURRENCY_HOLD_COOLDOWN_MS,
  RATE_LIMIT_POLICY_BY_CLASS,
  RATE_LIMIT_POLICY_PARAMS,
  RATE_LIMIT_SUBCODE_CLASSES,
  RATE_LIMIT_SUBCODE_TABLE,
  SPEND_CAP_COOLDOWN_MS,
  classifyRateLimitCode,
  normalizeRateLimitCode,
  rateLimitPolicyFor,
  resolveRateLimitSubcode,
} from "../../open-sse/services/accountFallback/rateLimitSubcode.ts";
import * as ctx from "../../src/lib/usage/resilienceActionsContext.ts";

const ARK_429_TEXT = "RateLimitExceeded";

test("iid 271: every Ark code maps to its documented class (operator table verified against docs.volcengine.com/docs/ark/error-codes)", () => {
  const expected: Record<string, string> = {
    // operator's eight — verbatim per the official reference
    ModelAccountRpmRateLimitExceeded: "account-rpm",
    ModelAccountTpmRateLimitExceeded: "account-tpm",
    ModelAccountConcurrentRequestsLimitExceeded: "account-concurrency",
    "RateLimitExceeded.EndpointRPMExceeded": "endpoint-limit",
    "RateLimitExceeded.EndpointTPMExceeded": "endpoint-limit",
    ServerOverloaded: "platform-overload",
    RequestBurstTooFast: "platform-overload",
    SetLimitExceeded: "quota-park",
    // rest of the documented 429 family, same class semantics
    ModelAccountFlexTpmRateLimitExceeded: "account-tpm",
    ModelAccountIpmRateLimitExceeded: "account-rpm",
    APIAccountRpmRateLimitExceeded: "account-rpm",
    AccountRateLimitExceeded: "account-rpm",
    "RateLimitExceeded.EndpointFlexTPMExceeded": "endpoint-limit",
    QuotaExceeded: "quota-park",
    "QuotaExceeded.AgentPlanQuotaExceeded": "quota-park",
    ModelAccountTpdRateLimitExceeded: "quota-park",
    AccountQuotaExceeded: "quota-park",
  };
  for (const [code, cls] of Object.entries(expected)) {
    assert.equal(classifyRateLimitCode("volcengine", code), cls, code);
  }
  // the table itself must cover all six classes (no dead class, no missing class)
  const covered = new Set(Object.values(RATE_LIMIT_SUBCODE_TABLE.volcengine));
  assert.deepEqual([...covered].sort(), [...RATE_LIMIT_SUBCODE_CLASSES].sort());
});

test("iid 271: code matching tolerates vendor spelling variants but never substrings", () => {
  assert.equal(
    classifyRateLimitCode("volcengine", " modelaccountrpmratelimitexceeded "),
    "account-rpm"
  );
  assert.equal(
    classifyRateLimitCode("volcengine", "RateLimitExceededEndpointRPMExceeded"),
    "endpoint-limit"
  );
  assert.equal(
    classifyRateLimitCode("volcengine", "rate_limit_exceeded.endpoint_rpm_exceeded"),
    "endpoint-limit"
  );
  assert.equal(classifyRateLimitCode("VOLCENGINE", "SetLimitExceeded"), "quota-park"); // provider case-folded
  assert.equal(normalizeRateLimitCode("  A.b_c-D E "), "abcde");
  // not a substring match: a code that merely CONTAINS a known code is unknown
  assert.equal(classifyRateLimitCode("volcengine", "SetLimitExceededWarning"), null);
  assert.equal(classifyRateLimitCode("volcengine", "PrefixModelAccountRpmRateLimitExceeded"), null);
});

test("iid 271: opt-in — unregistered provider, missing provider, or non-string code is never classified", () => {
  assert.equal(classifyRateLimitCode("openai", "SetLimitExceeded"), null);
  assert.equal(classifyRateLimitCode("glm-cn", "ServerOverloaded"), null);
  assert.equal(classifyRateLimitCode("", "SetLimitExceeded"), null);
  assert.equal(classifyRateLimitCode(null, "SetLimitExceeded"), null);
  assert.equal(classifyRateLimitCode(undefined, "SetLimitExceeded"), null);
  assert.equal(classifyRateLimitCode("volcengine", ""), null);
  assert.equal(classifyRateLimitCode("volcengine", null), null);
  assert.equal(classifyRateLimitCode("volcengine", 429), null);
  assert.equal(classifyRateLimitCode("volcengine", { code: "SetLimitExceeded" }), null);
  assert.equal(resolveRateLimitSubcode("openai", "SetLimitExceeded"), null);
});

test("iid 271: class → policy → params (one knob per policy, operator semantics)", () => {
  assert.equal(rateLimitPolicyFor("account-rpm"), "backoff-slow");
  assert.equal(rateLimitPolicyFor("account-tpm"), "backoff-slow");
  assert.equal(rateLimitPolicyFor("endpoint-limit"), "backoff-slow");
  assert.equal(rateLimitPolicyFor("account-concurrency"), "concurrency-hold");
  assert.equal(rateLimitPolicyFor("platform-overload"), "backoff-long");
  assert.equal(rateLimitPolicyFor("quota-park"), "halt-alert");
  for (const cls of RATE_LIMIT_SUBCODE_CLASSES) {
    assert.ok(RATE_LIMIT_POLICY_BY_CLASS[cls], cls);
  }
  const slow = RATE_LIMIT_POLICY_PARAMS["backoff-slow"];
  assert.equal(slow.cooldownMultiplier, 2);
  assert.equal(slow.halt, false);
  assert.equal(slow.failOverImmediately, false);
  assert.equal(slow.skipProviderBreaker, false);
  const hold = RATE_LIMIT_POLICY_PARAMS["concurrency-hold"];
  assert.equal(hold.failOverImmediately, true);
  assert.equal(hold.skipProviderBreaker, true);
  assert.equal(hold.cooldownMs, CONCURRENCY_HOLD_COOLDOWN_MS);
  assert.equal(hold.cooldownMultiplier, 0);
  assert.equal(hold.concurrencyScale, 0.8);
  assert.equal(hold.halt, false);
  const long = RATE_LIMIT_POLICY_PARAMS["backoff-long"];
  assert.equal(long.cooldownMultiplier, 4);
  assert.equal(long.skipProviderBreaker, true); // platform overload is not the account's fault
  assert.equal(long.concurrencyScale, 0.5);
  const halt = RATE_LIMIT_POLICY_PARAMS["halt-alert"];
  assert.equal(halt.halt, true);
  assert.equal(halt.alert, true);
  assert.equal(halt.failOverImmediately, true);
  assert.equal(halt.cooldownMs, SPEND_CAP_COOLDOWN_MS);
  assert.equal(halt.cooldownMs, 24 * 60 * 60 * 1000);
  // resolveRateLimitSubcode composes the three
  const v = resolveRateLimitSubcode("volcengine", "ModelAccountConcurrentRequestsLimitExceeded");
  assert.deepEqual(v, {
    class: "account-concurrency",
    policy: "concurrency-hold",
    params: hold,
  });
});

// ── checkFallbackError wiring ──────────────────────────────────────────────

const generic = (provider: string, code: string | null) =>
  checkFallbackError(429, ARK_429_TEXT, 0, null, provider, null, null, code ? { code } : null);

test("iid 271: every Ark-platform provider is classified through checkFallbackError; unregistered `ark` is not", () => {
  assert.deepEqual(Object.keys(RATE_LIMIT_SUBCODE_TABLE).sort(), [
    "byteplus",
    "doubao",
    "volcengine",
  ]);
  for (const provider of ["volcengine", "doubao", "byteplus"]) {
    const park = generic(provider, "SetLimitExceeded");
    assert.equal(park.rateLimitClass, "quota-park", provider);
    assert.equal(park.rateLimitPolicy, "halt-alert", provider);
    assert.equal(park.haltRetry, true, provider);
    assert.equal(park.cooldownMs, SPEND_CAP_COOLDOWN_MS, provider);
    const hold = generic(provider, "ModelAccountConcurrentRequestsLimitExceeded");
    assert.equal(hold.rateLimitClass, "account-concurrency", provider);
    assert.equal(hold.reason, "concurrency_limited", provider);
    assert.equal(hold.cooldownMs, CONCURRENCY_HOLD_COOLDOWN_MS, provider);
  }
  // No provider is registered as `ark`: its 429 keeps the generic path.
  const ark = generic("ark", "SetLimitExceeded");
  assert.equal(ark.rateLimitClass, undefined);
  assert.equal(ark.haltRetry, undefined);
  assert.deepEqual(ark, generic("ark", null));
});

test("iid 271: spend cap (SetLimitExceeded) parks the connection for a day and halts retries", () => {
  const r = checkFallbackError(429, ARK_429_TEXT, 0, null, "volcengine", null, null, {
    code: "SetLimitExceeded",
  });
  // plan-quota walls park the same way (Ark Coding/Agent Plan quotas carry reset times we do not parse yet)
  const q = generic("volcengine", "QuotaExceeded");
  assert.equal(q.rateLimitClass, "quota-park");
  assert.equal(q.rateLimitPolicy, "halt-alert");
  assert.equal(r.shouldFallback, true);
  assert.equal(r.cooldownMs, SPEND_CAP_COOLDOWN_MS);
  assert.equal(r.reason, "quota_exhausted");
  assert.equal(r.creditsExhausted, true);
  assert.equal(r.haltRetry, true);
  assert.equal(r.rateLimitClass, "quota-park");
  assert.equal(r.rateLimitPolicy, "halt-alert");
  assert.equal(r.skipProviderBreaker, true);
  assert.equal(r.permanent, undefined); // a day, not forever: the cap resets monthly
});

test("iid 271: concurrency-full fails over on the FIRST refusal — short cooldown, ladder untouched, no breaker", () => {
  const r = checkFallbackError(429, ARK_429_TEXT, 3, null, "volcengine", null, null, {
    code: "ModelAccountConcurrentRequestsLimitExceeded",
  });
  assert.equal(r.shouldFallback, true);
  assert.equal(r.cooldownMs, CONCURRENCY_HOLD_COOLDOWN_MS);
  assert.equal(r.reason, "concurrency_limited");
  assert.equal(r.newBackoffLevel, undefined); // backoff level 3 stays 3 — no climbing
  assert.equal(r.skipProviderBreaker, true);
  assert.equal(r.rateLimitClass, "account-concurrency");
  assert.equal(r.rateLimitPolicy, "concurrency-hold");
  assert.equal(r.concurrencyScale, 0.8);
  assert.equal(r.haltRetry, undefined);
  // same verdict shape as the pre-existing text-based concurrency-limit branch
  const textBased = checkFallbackError(429, "too many concurrent requests", 3, null, "openai");
  assert.equal(textBased.reason, r.reason);
  assert.equal(textBased.cooldownMs, r.cooldownMs);
});

test("iid 271: RPM/TPM/endpoint limits take the generic ladder, one step slower", () => {
  for (const code of [
    "ModelAccountRpmRateLimitExceeded",
    "ModelAccountTpmRateLimitExceeded",
    "RateLimitExceeded.EndpointRPMExceeded",
  ]) {
    const baseline = generic("volcengine", "SomeUnknownCode");
    assert.equal(baseline.rateLimitClass, undefined, "baseline must be the generic path");
    const r = generic("volcengine", code);
    assert.equal(
      r.rateLimitClass,
      code.startsWith("RateLimitExceeded")
        ? "endpoint-limit"
        : code.includes("Tpm")
          ? "account-tpm"
          : "account-rpm"
    );
    assert.equal(r.rateLimitPolicy, "backoff-slow");
    assert.equal(r.shouldFallback, true);
    assert.equal(r.reason, baseline.reason);
    assert.equal(r.newBackoffLevel, baseline.newBackoffLevel);
    assert.equal(r.usedUpstreamRetryHint, false);
    assert.equal(r.cooldownMs, baseline.cooldownMs * 2, code);
    assert.equal(r.baseCooldownMs, (baseline.baseCooldownMs ?? baseline.cooldownMs) * 2);
    assert.equal(r.skipProviderBreaker, false); // a used-up account IS the account's signal
  }
});

test("iid 271: platform overload backs off four steps slower and spares the breaker", () => {
  for (const code of ["ServerOverloaded", "RequestBurstTooFast"]) {
    const baseline = generic("volcengine", "SomeUnknownCode");
    const r = generic("volcengine", code);
    assert.equal(r.rateLimitClass, "platform-overload");
    assert.equal(r.rateLimitPolicy, "backoff-long");
    assert.equal(r.cooldownMs, baseline.cooldownMs * 4, code);
    assert.equal(r.skipProviderBreaker, true);
    assert.equal(r.concurrencyScale, 0.5);
  }
});

test("iid 271: an upstream Retry-After hint stays authoritative — the slower ladder never overrides it", () => {
  const r = checkFallbackError(
    429,
    ARK_429_TEXT,
    0,
    null,
    "volcengine",
    { "retry-after": "7" },
    null,
    { code: "ModelAccountRpmRateLimitExceeded" }
  );
  assert.equal(r.usedUpstreamRetryHint, true);
  assert.equal(r.cooldownMs, 7_000);
  assert.equal(r.rateLimitClass, "account-rpm");
  assert.equal(r.rateLimitPolicy, "backoff-slow");
});

test("iid 271: zero regression — unregistered provider or unknown code is byte-identical to before", () => {
  // provider not opted in: same code, same text → identical verdict, no subcode fields
  const openaiKnown = checkFallbackError(429, ARK_429_TEXT, 0, null, "openai", null, null, {
    code: "SetLimitExceeded",
  });
  const openaiUnknown = checkFallbackError(429, ARK_429_TEXT, 0, null, "openai", null, null, {
    code: "TotallyUnknown",
  });
  assert.deepEqual(openaiKnown, openaiUnknown);
  assert.equal(openaiKnown.rateLimitClass, undefined);
  assert.equal(openaiKnown.haltRetry, undefined);
  // opted-in provider, unknown code → identical to no code at all
  const arkUnknown = generic("volcengine", "TotallyUnknown");
  const arkNoCode = generic("volcengine", null);
  assert.deepEqual(arkUnknown, arkNoCode);
  assert.equal(arkUnknown.rateLimitClass, undefined);
  // only 429 is classified: a 500 carrying a known code keeps the generic 5xx path
  const r500 = checkFallbackError(500, ARK_429_TEXT, 0, null, "volcengine", null, null, {
    code: "SetLimitExceeded",
  });
  assert.equal(r500.rateLimitClass, undefined);
  assert.equal(r500.haltRetry, undefined);
  // quota-exhaustion text still wins for a registered provider when the code is absent:
  // nothing in this change reorders the pre-existing text rules
  const quotaText = checkFallbackError(429, "quota exceeded", 0, null, "volcengine");
  assert.equal(quotaText.reason, "quota_exhausted");
  assert.equal(quotaText.rateLimitClass, undefined);
});

test("iid 271: the subcode class lands on the call log via the resilience-action accumulator", () => {
  const snapshot = ctx.runWithResilienceActionsContext(() => {
    ctx.noteResilienceAction({ rateLimitClass: "account-concurrency" });
    ctx.noteResilienceAction({ rotations: 1 });
    return ctx.readResilienceActions();
  });
  assert.deepEqual(snapshot, { rotations: 1, rate_limit_class: "account-concurrency" });
  // last note wins; empty/invalid notes are ignored
  const last = ctx.runWithResilienceActionsContext(() => {
    ctx.noteResilienceAction({ rateLimitClass: "account-rpm" });
    ctx.noteResilienceAction({ rateLimitClass: "quota-park" });
    ctx.noteResilienceAction({ rateLimitClass: "" });
    return ctx.serializeResilienceActions();
  });
  assert.equal(last, '{"rate_limit_class":"quota-park"}');
  // untouched store still serializes without the new key
  const untouched = ctx.runWithResilienceActionsContext(() => {
    ctx.noteResilienceAction({ buffered: "pass" });
    return ctx.serializeResilienceActions();
  });
  assert.equal(untouched, '{"buffered":"pass"}');
});
