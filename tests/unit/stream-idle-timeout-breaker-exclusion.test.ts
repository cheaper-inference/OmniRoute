import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Pure predicates — no DB/combo harness needed (mirrors the inline-assertion style
// used for the other REQUEST_SCOPED_UPSTREAM_ERROR_CODES entries in
// tests/unit/rate-limit-local-error-classification.test.ts).
const { isRequestScopedUpstreamFailure } =
  await import("../../open-sse/services/combo/comboPredicates.ts");
const { shouldTripProviderBreakerForResult } =
  await import("../../src/sse/handlers/chatPredicates.ts");

// Regression for the Codex/Responses long-reasoning duration cut: OmniRoute's own
// SSE idle-timeout guard (open-sse/utils/stream.ts, STREAM_IDLE_TIMEOUT_MS) closes
// the response with HTTP 504 and `code: "stream_idle_timeout"` when the UPSTREAM has
// gone quiet longer than the configured idle window — a duration cut OmniRoute imposes
// on itself, not evidence the provider connection is unhealthy. 504 is in
// PROVIDER_BREAKER_FAILURE_STATUSES, so without this exclusion every idle-timeout cut
// on such a provider (e.g. `codex`) counts as a real failure and can open the
// whole-provider circuit breaker after just a couple of legitimately long reasoning
// turns.
test("stream_idle_timeout is request-scoped and must not trip the provider breaker", () => {
  assert.equal(
    isRequestScopedUpstreamFailure({ code: "stream_idle_timeout", type: "timeout_error" }),
    true,
    "OmniRoute's own idle-timeout cut must classify as request-scoped, not a provider failure"
  );

  assert.equal(
    shouldTripProviderBreakerForResult(
      {
        status: 504,
        errorCode: "stream_idle_timeout",
        errorType: "timeout_error",
      },
      false,
      false
    ),
    false,
    "a self-inflicted idle-timeout 504 must not open the codex/provider circuit breaker"
  );
});

test("a genuine upstream 504 with no OmniRoute-owned code still trips the breaker", () => {
  // Guard against over-broadening the exclusion to `type: "timeout_error"` in general:
  // a real provider-side gateway timeout must keep counting as a health signal.
  assert.equal(
    shouldTripProviderBreakerForResult(
      {
        status: 504,
        errorCode: undefined,
        errorType: "timeout_error",
      },
      false,
      false
    ),
    true,
    "a genuine upstream 504 (no stream_idle_timeout code) must still count toward the breaker"
  );
});

test("chatHelpers evicts session affinity on stream_idle_timeout while skipping account cooldown", () => {
  const source = readFileSync(
    new URL("../../src/sse/handlers/chatHelpers.ts", import.meta.url),
    "utf8"
  );
  const firstGuard = source.indexOf("isRequestScopedUpstreamFailure(failure)");
  const evictCall = source.indexOf("evictAffinityAfterStreamFailure(");
  const secondGuard = source.indexOf('failure?.code === "stream_idle_timeout"');
  assert.ok(firstGuard > 0 && evictCall > firstGuard && secondGuard > evictCall);
  assert.match(
    source.slice(firstGuard, evictCall),
    /isRequestScopedUpstreamFailure\(failure\)\s*&&\s*failure\?\.code !== "stream_idle_timeout"/
  );
});
