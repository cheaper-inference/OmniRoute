import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// The blockedByKeyPolicy sentinel is a LOCAL key-policy refusal
// (getProviderCredentials empties the pool before any upstream call).
// Synthesized as a bare 403 it falls into the combo executor's default failure
// classification — status 403 is in modelLockoutSettings.errorCodes, so one
// request from a connection-restricted key locks the process-global
// (provider, connection, model) tuple, and every OTHER key then skips the
// healthy lane for the cooldown (multi-user deployment wall-window incident:
// a dozen such 403s ratcheted hundreds of lane skips onto a paid tail lane).
//
// The fix tags both refusal builders (chat's handleNoCredentials and the media
// executors' keyScopeBlockedResponse) with the public error code
// `blocked_by_key_policy` for the caller, and with the local key-policy marker
// (resolvedModelAccess.ts) for the combo executor. The marker, not the code,
// makes the refusal request-scoped: a provider can send the code too, see
// key-scope-refusal-local-marker.test.ts. Request-scoped = no model lockout, no
// provider cooldown, no provider breaker — the refusal belongs to the caller
// key, not to the upstream lane: combo lane state is global by design, and a
// per-key restriction is admission policy, not resilience evidence.

// One test reads the warning the refusal logs. Pin the level before the logger loads, so
// an ambient APP_LOG_LEVEL such as `error` cannot hide it.
process.env.APP_LOG_LEVEL = "warn";
const { errorResponse } = await import("../../open-sse/utils/error.ts");
const { HTTP_STATUS } = await import("../../open-sse/config/constants.ts");
const { isComboRequestScopedFailure, shouldRecordModelLockoutForComboFailure } =
  await import("../../open-sse/services/combo/comboPredicates.ts");
const { keyScopeBlockedResponse } = await import("../../open-sse/services/comboKeyScope.ts");

// The chat-lane branch lives behind app-side modules that need DATA_DIR fixed
// before load (same seam as chat-helpers.test.ts).
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-keyscope-blocked-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const { seedDataDirFromTemplate } = await import("../_setup/dbTemplate.ts");
const core = await import("../../src/lib/db/core.ts");
fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
seedDataDirFromTemplate(core, TEST_DATA_DIR);
const { handleNoCredentials } = await import("../../src/sse/handlers/chatHelpers.ts");

const CHAT_SENTINEL = {
  blockedByKeyPolicy: true,
  blockedCount: 3,
  connectionRestrictionSources: ["api_key_allowlist"],
};

test("keyScopeBlockedResponse tags the refusal with the public blocked_by_key_policy code", async (t) => {
  const warn = t.mock.method(console, "warn", () => {});
  const response = keyScopeBlockedResponse("ctyun", {
    blockedByKeyPolicy: true,
    blockedCount: 2,
  });
  assert.equal(response.status, HTTP_STATUS.FORBIDDEN);
  const body = (await response.clone().json()) as { error?: { message?: string; code?: string } };
  assert.equal(body.error?.code, "blocked_by_key_policy");
  // The #13832 caller guidance stays intact — only the structured code is new.
  assert.match(body.error?.message ?? "", /excluded by/);
  assert.match(body.error?.message ?? "", /dashboard/);
  // #25145: the provider and how many connections it has go to the server log only.
  assert.doesNotMatch(body.error?.message ?? "", /ctyun/);
  assert.doesNotMatch(body.error?.message ?? "", /\d/, "no count, whatever the wording");
  const logged = warn.mock.calls.map((call) => String(call.arguments[0])).join("\n");
  assert.match(logged, /\[ctyun\] 2 connection\(s\) exist but are excluded/);
});

test("handleNoCredentials sentinel branch tags the same public code and names no provider", async () => {
  const response = handleNoCredentials(
    CHAT_SENTINEL,
    null,
    "nvidia",
    "nvidia/nemotron",
    null,
    null,
    undefined,
    /* isCombo */ false
  );
  assert.equal(response.status, HTTP_STATUS.FORBIDDEN);
  const body = (await response.json()) as { error?: { message?: string; code?: string } };
  assert.equal(body.error?.code, "blocked_by_key_policy");
  // #25145: the reason stays, the provider and its connection count do not.
  assert.doesNotMatch(body.error?.message ?? "", /nvidia/);
  assert.doesNotMatch(body.error?.message ?? "", /\d/, "no count, whatever the wording");
  assert.match(body.error?.message ?? "", /allowlist|quota scope/i);
});

test("combo executor classifies the sentinel 403 as request-scoped — the lockout gate stays shut", async () => {
  const response = keyScopeBlockedResponse("ctyun", CHAT_SENTINEL);
  const body = (await response.clone().json()) as { error?: { code?: string } };
  // This is the exact predicate executeTargetAttempt feeds to scopedFailure.
  assert.equal(isComboRequestScopedFailure(response, body.error?.message ?? "", body.error), true);
  // …and shouldRecordModelLockoutForComboFailure(scopedFailure, …) then returns
  // false, so neither recordModelLockoutFailure call site (first-transient nor
  // done-retrying) can write the process-global lock.
  const scopedFailure = isComboRequestScopedFailure(
    response,
    body.error?.message ?? "",
    body.error
  );
  assert.equal(shouldRecordModelLockoutForComboFailure(scopedFailure, body.error), false);
});

test("a real upstream 403 keeps its existing classification (no over-narrowing)", async () => {
  // Quota-proof 403 (durable wallet exhaustion, #10966): NOT request-scoped —
  // it must keep feeding connection/quota-family state exactly as before.
  const balance = errorResponse(HTTP_STATUS.FORBIDDEN, "Insufficient account balance", {
    code: "authz_insufficient_balance",
  });
  const balanceBody = (await balance.clone().json()) as { error?: { code?: string } };
  assert.equal(
    isComboRequestScopedFailure(balance, "Insufficient account balance", balanceBody.error),
    false
  );
  // A plain upstream 403 (forbidden route / restricted model) also stays
  // non-request-scoped: classifyLockoutScope still narrows it to the exact
  // model lock, which is upstream's own documented behavior.
  const plain = errorResponse(HTTP_STATUS.FORBIDDEN, "You are not allowed to use this model");
  const plainBody = (await plain.clone().json()) as { error?: { message?: string } };
  assert.equal(
    isComboRequestScopedFailure(plain, plainBody.error?.message ?? "", plainBody.error),
    false
  );
  assert.equal(shouldRecordModelLockoutForComboFailure(false, plainBody.error), true);
});

test("the new code passes the public identifier projection; private ones still project away", async () => {
  const ok = errorResponse(HTTP_STATUS.FORBIDDEN, "msg", { code: "blocked_by_key_policy" });
  const okBody = (await ok.json()) as { error?: { code?: string } };
  assert.equal(okBody.error?.code, "blocked_by_key_policy");

  const projected = errorResponse(HTTP_STATUS.FORBIDDEN, "msg", {
    code: "internal_blocked_by_key_policy_xyz",
  });
  const projectedBody = (await projected.json()) as { error?: { code?: string } };
  assert.equal(projectedBody.error?.code, "permission_denied");
});
