import assert from "node:assert/strict";
import test from "node:test";
import { createErrorResponse } from "../../src/shared/constants/errorCodes.ts";

test("rate limit responses place retry timing outside the error details", () => {
  const response = createErrorResponse("RATE_001", {
    detail: "Wait",
    requestId: "req-42",
    retryAfter: 15,
  });
  assert.deepEqual(response, {
    status: 429,
    retryAfter: 15,
    error: {
      code: "RATE_001",
      message: "Rate limit exceeded",
      category: "RATE_LIMIT",
      detail: "Wait",
      requestId: "req-42",
    },
  });
});

test("zero retry timing and empty details are omitted", () => {
  const response = createErrorResponse("RATE_001", { detail: "", requestId: "", retryAfter: 0 });
  assert.equal("retryAfter" in response, false);
  assert.equal("detail" in response.error, false);
  assert.equal("requestId" in response.error, false);
});

test("unknown codes return a generic response without caller details", () => {
  assert.deepEqual(
    createErrorResponse("UNKNOWN_CODE", { detail: "extra", requestId: "req-1", retryAfter: 60 }),
    {
      status: 500,
      error: {
        code: "INTERNAL_001",
        message: "Unknown error code: UNKNOWN_CODE",
        category: "INTERNAL",
      },
    }
  );
});
