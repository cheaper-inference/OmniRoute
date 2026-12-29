import assert from "node:assert/strict";
import test from "node:test";

import { getStatusPresentation } from "../../src/app/(dashboard)/dashboard/providers/[id]/components/connectionRowStatus.ts";

const translate = Object.assign((key: string) => "translated:" + key, { has: () => true });
type Connection = Parameters<typeof getStatusPresentation>[0];

test("disabled and recovered rows suppress stale error details", () => {
  const stale = { lastErrorType: "network_error", errorCode: 503 };
  const disabled = getStatusPresentation({ ...stale, isActive: false }, "success", true, translate);
  const recovered = getStatusPresentation(stale, "success", false, translate);
  assert.equal(disabled.statusLabel, translate("statusDisabled"));
  assert.equal(recovered.statusLabel, translate("statusConnected"));
  for (const row of [disabled, recovered]) {
    assert.equal(row.errorType, null);
    assert.equal(row.errorBadge, null);
  }
});

test("a live cooldown takes precedence over the last recorded failure", () => {
  const row = getStatusPresentation(
    { lastErrorType: "runtime_error", errorCode: 503 },
    "unavailable",
    true,
    translate
  );
  assert.equal(row.statusLabel, translate("statusRateLimited"));
  assert.equal(row.statusVariant, "warning");
  assert.equal(row.errorBadge?.labelKey, "errorTypeRateLimited");
});

const conflicts: [Connection, string, string, string][] = [
  [{ testStatus: "banned", errorCode: 403 }, "banned", "statusBanned", "error"],
  [
    { testStatus: "credits_exhausted", lastErrorType: "network_error" },
    "credits_exhausted",
    "statusCreditsExhausted",
    "warning",
  ],
  [
    { lastErrorType: "account_deactivated", errorCode: 401 },
    "account_deactivated",
    "statusDeactivated",
    "error",
  ],
  [{ lastErrorType: "auth_missing", errorCode: 429 }, "auth_missing", "statusAuthFailed", "error"],
  [
    { errorCode: "429", lastError: "network timeout" },
    "upstream_rate_limited",
    "statusRateLimited",
    "warning",
  ],
  [{ errorCode: 503, lastError: "quota" }, "upstream_unavailable", "statusUnavailable", "error"],
  [
    { errorCode: 403, lastError: "not supported" },
    "upstream_auth_error",
    "statusAuthFailed",
    "error",
  ],
];

for (const [connection, type, label, variant] of conflicts) {
  test(`connection status prefers ${type} over conflicting details`, () => {
    const row = getStatusPresentation(connection, "unavailable", false, translate);
    assert.equal(row.errorType, type);
    assert.equal(row.statusLabel, translate(label));
    assert.equal(row.statusVariant, variant);
    assert.ok(row.errorBadge);
  });
}

test("unstructured failures use the most specific matching message category", () => {
  for (const [lastError, type, label] of [
    ["Healthcheck timeout", "runtime_error", "statusRuntimeIssue"],
    ["Refresh failed: token expired", "token_refresh_failed", "statusAuthFailed"],
    ["Session expired", "token_expired", "statusAuthFailed"],
    ["Access denied", "upstream_auth_error", "statusAuthFailed"],
    ["Too many requests", "upstream_rate_limited", "statusRateLimited"],
    ["ENOTFOUND", "network_error", "statusNetworkIssue"],
    ["Test not supported", "unsupported", "statusTestUnsupported"],
    ["Unexpected response", "upstream_error", "statusFailed"],
  ]) {
    const row = getStatusPresentation({ lastError }, "failed", false, translate);
    assert.equal(row.errorType, type, lastError);
    assert.equal(row.statusLabel, translate(label), lastError);
  }
});

test("missing and unfamiliar error details do not invent a badge", () => {
  const missing = getStatusPresentation({}, undefined, false, translate);
  assert.equal(missing.statusLabel, translate("statusError"));
  assert.equal(missing.errorType, null);
  assert.equal(missing.errorBadge, null);
  const custom = getStatusPresentation(
    { lastErrorType: "custom_failure" },
    "paused",
    false,
    translate
  );
  assert.equal(custom.statusLabel, "paused");
  assert.equal(custom.errorBadge, null);
});

test("terminal account states retain readable labels without translations", () => {
  for (const [testStatus, label] of [
    ["banned", "Banned (403)"],
    ["credits_exhausted", "Out of Credits"],
  ]) {
    const row = getStatusPresentation({ testStatus }, "unavailable", false, (key) => key);
    assert.equal(row.statusLabel, label);
  }
});
