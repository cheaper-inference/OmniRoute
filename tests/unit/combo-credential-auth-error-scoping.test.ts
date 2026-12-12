import test from "node:test";
import assert from "node:assert/strict";
import {
  isRequestScopedUpstreamFailure,
  shouldSkipConnDisable,
} from "../../open-sse/services/combo/comboPredicates.ts";

const authCodes = [
  "token_expired",
  "expired_token",
  "token_invalidated",
  "token_revoked",
  "invalid_token",
  "invalid_api_key",
  "authentication_error",
  "unauthorized",
];

test("credential errors remain account-scoped under invalid_request_error wrappers", () => {
  for (const code of authCodes) {
    assert.equal(
      isRequestScopedUpstreamFailure({ code, type: "invalid_request_error" }),
      false,
      code
    );
    assert.equal(
      shouldSkipConnDisable(
        {
          status: 401,
          errorCode: code,
          errorType: "invalid_request_error",
          error: "invalid credential",
        },
        true,
        false,
        "codex"
      ),
      false,
      "allow the failed connection to be excluded and a sibling attempted"
    );
  }
});

test("genuine malformed request stays request-scoped", () => {
  assert.equal(
    isRequestScopedUpstreamFailure({ code: "invalid_request", type: "invalid_request_error" }),
    true
  );
  assert.equal(
    shouldSkipConnDisable(
      {
        status: 400,
        errorCode: "invalid_request",
        errorType: "invalid_request_error",
        error: "Invalid request body",
      },
      false,
      false,
      "codex"
    ),
    true
  );
});

test("any 401 is credential-scoped, even with a bare invalid_request_error body (#20814)", () => {
  assert.equal(
    isRequestScopedUpstreamFailure({ status: 401, type: "invalid_request_error" }),
    false
  );
  assert.equal(
    isRequestScopedUpstreamFailure({
      status: 401,
      code: "token_invalidated",
      type: "invalid_request_error",
    }),
    false
  );
  assert.equal(
    shouldSkipConnDisable(
      {
        status: 401,
        errorType: "invalid_request_error",
        error: "Your authentication token has been invalidated. Please try signing in again.",
      },
      true,
      false,
      "codex"
    ),
    false,
    "exclude the revoked connection so a sibling account can serve the request"
  );
});

test("a 401 with extra keys keeps the existing key-level rotation path", () => {
  assert.equal(
    shouldSkipConnDisable(
      { status: 401, errorType: "invalid_request_error", error: "invalid token" },
      true,
      true,
      "codex"
    ),
    true
  );
});

test("explicit request-scoped codes keep their meaning behind a 401 wrapper (#20814 review)", () => {
  for (const code of [
    "context_length_exceeded",
    "context_window_exceeded",
    "rate_limit_queue_full",
    "semaphore_timeout",
  ]) {
    assert.equal(
      isRequestScopedUpstreamFailure({ status: 401, code, type: "invalid_request_error" }),
      true,
      code
    );
  }
  assert.equal(
    isRequestScopedUpstreamFailure({ status: 401, type: "context_length_exceeded" }),
    true,
    "the explicit type also wins over the 401 fallback"
  );
  assert.equal(
    shouldSkipConnDisable(
      {
        status: 401,
        errorCode: "context_length_exceeded",
        errorType: "invalid_request_error",
        error: "prompt is too long",
      },
      false,
      false,
      "codex"
    ),
    true,
    "a request-size failure must not disable the connection"
  );
});
