import assert from "node:assert/strict";
import test from "node:test";

import {
  parseGoogleQuotaViolations,
  parseRetryHintFromJsonBody,
  retryInfoDetailsMs,
} from "../../open-sse/services/retryAfterJson";

test("RetryInfo selects the longest valid delay in mixed details", () => {
  const hint = { "@type": "type.googleapis.com/google.rpc.RetryInfo", retryDelay: "7s" };
  assert.equal(retryInfoDetailsMs(hint), null);
  assert.equal(
    retryInfoDetailsMs([null, hint, { retryDelay: "20s" }, 1, { ...hint, retryDelay: "2s" }]),
    7000
  );
});

test("ErrorInfo reset delays respect the caller's cap", () => {
  const details = [
    false,
    { "@type": "type.googleapis.com/google.rpc.ErrorInfo", metadata: { quotaResetDelay: "10s" } },
  ];
  assert.equal(parseRetryHintFromJsonBody(JSON.stringify({ error: { details } }), 4000), 4000);
});

test("quota parsing skips malformed lists and entries without losing later IDs", () => {
  const failure = { "@type": "type.googleapis.com/google.rpc.QuotaFailure" };
  const quotaId = "GenerateRequestsPerDayPerProjectPerModel";
  const details = [
    null,
    { ...failure, violations: { quotaId } },
    { ...failure, violations: [null, { quotaId: 5 }, { quotaId }] },
  ];
  assert.deepEqual(parseGoogleQuotaViolations({ error: { details } }), [
    { quotaId, window: "per_day" },
  ]);
});

test("numeric retry_after seconds prefer the nested value and reject numeric strings", () => {
  const hint = (retry_after: unknown) =>
    parseRetryHintFromJsonBody(JSON.stringify({ retry_after: 3, error: { retry_after } }), 10000);
  assert.equal(hint(2), 2000);
  assert.equal(hint(null), 3000);
  assert.equal(hint("2"), null);
});
