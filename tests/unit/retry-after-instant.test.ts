import test from "node:test";
import assert from "node:assert/strict";

import {
  parseRetryAfterHeader,
  resolveRetryAfterInstant,
} from "../../open-sse/utils/retryAfterInstant.ts";

const now = Date.UTC(2026, 0, 1);

test("a retry instant equal to the current time has already elapsed", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now });
  const headers = new Headers({ "Retry-After": new Date(now).toUTCString() });
  assert.equal(resolveRetryAfterInstant(now), null);
  assert.equal(parseRetryAfterHeader(headers), null);
});

test("fractional waits round up to whole seconds but the body keeps the precise reset instant", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now });
  assert.deepEqual(resolveRetryAfterInstant(1.25), {
    retry_after: 2,
    reset_at: new Date(now + 1_250).toISOString(),
  });
  const headers = new Headers({ "Retry-After": "1.25" });
  assert.equal(parseRetryAfterHeader(headers), new Date(now + 2_000).toISOString());
});
