import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// When every connection of a provider is cooling down, handleNoCredentials →
// credentialCooldownResponse synthesizes the client answer from STORED state
// (lastStatus || 503) with a bare envelope — no structured code. The combo
// executor then read that bare 503/502 as fresh upstream evidence and fed the
// model lockout (escalation ladder) AND the provider breaker — while zero
// upstream calls were dialled. Each client retry during the cooldown re-fed
// both gates: "cooldown → local synthesized failure → lock/breaker upgraded"
// self-excitation that outlived the cooldown TTL itself.
//
// The fix tags the synthesized cooldown answer with the public error code
// `credentials_cooldown` and adds that code to
// REQUEST_SCOPED_UPSTREAM_ERROR_CODES — the same classification channel the
// quota_share_blocked (#17132), revoked_credential_failover_blocked (#18019)
// and blocked_by_key_policy local refusals already use. Request-scoped: the
// combo only skips this one target; no model lockout, no provider breaker, no
// connection cooldown. A REAL upstream 5xx (with no such code) keeps its
// existing classification — the sensitivity controls below pin that.

import { errorResponse } from "../../open-sse/utils/error.ts";
import { HTTP_STATUS } from "../../open-sse/config/constants.ts";
import {
  isComboRequestScopedFailure,
  isRequestScopedUpstreamFailure,
  shouldRecordModelLockoutForComboFailure,
  shouldRecordProviderBreakerFailure,
} from "../../open-sse/services/combo/comboPredicates.ts";
import { applyComboTargetExhaustion } from "../../open-sse/services/combo/targetExhaustion.ts";

// The chat-lane branch lives behind app-side modules that need DATA_DIR fixed
// before load (same seam as key-scope-blocked-403-request-scoped.test.ts).
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cooldown-echo-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const { seedDataDirFromTemplate } = await import("../_setup/dbTemplate.ts");
const core = await import("../../src/lib/db/core.ts");
fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
seedDataDirFromTemplate(core, TEST_DATA_DIR);
const { credentialCooldownResponse } =
  await import("../../src/sse/handlers/credentialCooldownResponse.ts");

async function bodyOf(
  response: Response
): Promise<{ error?: { message?: string; code?: string } }> {
  return (await response.json()) as { error?: { message?: string; code?: string } };
}

test("connection-scope cooldown echo tags the public credentials_cooldown code (message unchanged)", async () => {
  const response = credentialCooldownResponse(
    { allRateLimited: true, lastError: "upstream exploded", lastStatus: 502 },
    "glm",
    "glm-5.3",
    "upstream exploded",
    502
  );
  assert.equal(response.status, 502);
  const body = await bodyOf(response);
  // The stored upstream status still surfaces as the HTTP status; only the
  // structured code is new (the blocked_by_key_policy shape: message untouched,
  // code added).
  assert.equal(body.error?.code, "credentials_cooldown");
  assert.match(body.error?.message ?? "", /upstream exploded/);
});

test("default 503 with no stored status still tags the code", async () => {
  const response = credentialCooldownResponse(
    { allRateLimited: true },
    "glm",
    "glm-5.3",
    null,
    null
  );
  assert.equal(response.status, HTTP_STATUS.SERVICE_UNAVAILABLE);
  const body = await bodyOf(response);
  assert.equal(body.error?.code, "credentials_cooldown");
});

test("model-scope billing echo (400) keeps its echoed status and tags the same code", async () => {
  const response = credentialCooldownResponse(
    {
      allRateLimited: true,
      cooldownScope: "model",
      lastErrorCode: "400",
      lastError: "credit balance is too low",
    },
    "codex",
    "gpt-5.2",
    null,
    null
  );
  // #20969: only the billing class is echoed — the status must stay 400.
  assert.equal(response.status, HTTP_STATUS.BAD_REQUEST);
  const body = await bodyOf(response);
  assert.match(body.error?.message ?? "", /credit balance is too low/);
  assert.equal(body.error?.code, "credentials_cooldown");
});

test("model-scope 429 keeps returning modelCooldownResponse (its own evaluation, unchanged here)", async () => {
  const response = credentialCooldownResponse(
    { allRateLimited: true, cooldownScope: "model", lastErrorCode: "429" },
    "glm",
    "glm-5.3",
    null,
    null
  );
  assert.equal(response.status, HTTP_STATUS.RATE_LIMITED);
  const body = await bodyOf(response);
  assert.equal(body.error?.code, "model_cooldown");
});

test("combo executor classifies the echo as request-scoped — the lockout and breaker gates stay shut", async () => {
  const response = credentialCooldownResponse(
    { allRateLimited: true, lastError: "upstream exploded", lastStatus: 503 },
    "glm",
    "glm-5.3",
    "upstream exploded",
    503
  );
  const body = await bodyOf(response);
  // The exact predicate executeTargetAttempt feeds to scopedFailure.
  const scopedFailure = isComboRequestScopedFailure(
    response,
    body.error?.message ?? "",
    body.error
  );
  assert.equal(scopedFailure, true);
  // Neither recordModelLockoutFailure call site may write the lock…
  assert.equal(shouldRecordModelLockoutForComboFailure(scopedFailure, body.error), false);
  // …and shouldRecordProviderBreakerFailure must stay off for the echo.
  assert.equal(
    shouldRecordProviderBreakerFailure({
      isStreamReadinessFailure: false,
      status: 503,
      sameProviderNext: false,
      requestScopedFailure: scopedFailure,
      error: body.error?.message,
    }),
    false
  );
});

test("the chat lane (shouldSkipConnDisable channel) classifies the code request-scoped too", () => {
  // isRequestScopedUpstreamFailure is what shouldSkipConnDisable consults with
  // the dispatch result's structured code — the markAccountUnavailable gate.
  assert.equal(isRequestScopedUpstreamFailure({ code: "credentials_cooldown", status: 503 }), true);
  assert.equal(isRequestScopedUpstreamFailure({ code: "credentials_cooldown", status: 502 }), true);
});

test("a real upstream 5xx keeps its existing classification — sensitivity stays", async () => {
  // A genuine upstream 503 passthrough carries no credentials_cooldown code:
  // not request-scoped, the model lockout gate stays OPEN for it.
  const real = errorResponse(HTTP_STATUS.SERVICE_UNAVAILABLE, "upstream hard down");
  const realBody = await bodyOf(real);
  assert.notEqual(realBody.error?.code, "credentials_cooldown");
  assert.equal(
    isComboRequestScopedFailure(real, "upstream hard down", realBody.error),
    false,
    "a generic upstream 503 must stay non-request-scoped"
  );
  assert.equal(shouldRecordModelLockoutForComboFailure(false, realBody.error), true);
  // A quota-proof 403 (#10966) also keeps feeding connection state exactly as before.
  const balance = errorResponse(HTTP_STATUS.FORBIDDEN, "Insufficient account balance", {
    code: "authz_insufficient_balance",
  });
  const balanceBody = await bodyOf(balance);
  assert.equal(
    isComboRequestScopedFailure(balance, "Insufficient account balance", balanceBody.error),
    false
  );
});

test("the echo still marks provider exhaustion for the in-request walk (fast-skip parity)", () => {
  // Request-scoped for the resilience WRITES, but still exhaustion evidence: every
  // remaining same-provider target would hit the same cooldown wall and synthesize the
  // same echo, so the walk keeps fast-skipping them (the bare synthesis exhausted the
  // provider before the echo gained its public code — #1731 round-robin parity).
  const sets = {
    exhaustedProviders: new Set<string>(),
    exhaustedConnections: new Set<string>(),
    transientRateLimitedProviders: new Set<string>(),
  };
  const { providerExhausted: exhausted } = applyComboTargetExhaustion(
    {
      kind: "model",
      executionKey: "ek",
      modelStr: "openai/gpt-4o-mini",
      provider: "openai",
      providerId: null,
      connectionId: "conn-openai-1",
    } as Parameters<typeof applyComboTargetExhaustion>[0],
    {
      result: { status: HTTP_STATUS.RATE_LIMITED },
      fallbackResult: {},
      errorText: "[openai] All 2 connection(s) cooling down",
      rawModel: "gpt-4o-mini",
      isTokenLimitBreach: false,
      allAccountsRateLimited: true,
      // isComboRequestScopedFailure returns true for the echo (the request-scoped
      // channel) — the walk must carve it out anyway.
      requestScopedFailure: true,
      sets,
      log: { info() {}, warn() {}, error() {}, debug() {} },
      tag: "COMBO",
      exhaustedLogLevel: "info",
      structuredError: { code: "credentials_cooldown", message: "all connections cooling" },
    } as Parameters<typeof applyComboTargetExhaustion>[1]
  );
  assert.equal(exhausted, true);
  assert.equal(sets.exhaustedProviders.has("openai"), true);
});

test("other request-scoped failures still refuse exhaustion — the carve-out stays echo-specific", () => {
  const sets = {
    exhaustedProviders: new Set<string>(),
    exhaustedConnections: new Set<string>(),
    transientRateLimitedProviders: new Set<string>(),
  };
  const { providerExhausted: exhausted } = applyComboTargetExhaustion(
    {
      kind: "model",
      executionKey: "ek",
      modelStr: "openai/gpt-4o-mini",
      provider: "openai",
      providerId: null,
      connectionId: "conn-openai-1",
    } as Parameters<typeof applyComboTargetExhaustion>[0],
    {
      result: { status: HTTP_STATUS.SERVICE_UNAVAILABLE },
      fallbackResult: {},
      errorText: "context_length_exceeded",
      rawModel: "gpt-4o-mini",
      isTokenLimitBreach: false,
      allAccountsRateLimited: false,
      requestScopedFailure: true,
      sets,
      log: { info() {}, warn() {}, error() {}, debug() {} },
      tag: "COMBO",
      exhaustedLogLevel: "info",
      structuredError: { code: "context_length_exceeded", type: "invalid_request_error" },
    } as Parameters<typeof applyComboTargetExhaustion>[1]
  );
  assert.equal(exhausted, false);
  assert.equal(sets.exhaustedProviders.has("openai"), false);
  assert.equal(sets.exhaustedConnections.has("openai:conn-openai-1"), false);
});
