import assert from "node:assert/strict";
import test from "node:test";

import { parseRequestCapFromBody } from "../../open-sse/services/rateLimitManager/requestCap.ts";

test("a circular provider error cannot supply a partial request cap", () => {
  const body: { message: string; cause?: unknown } = { message: "Rate limit: 20 RPM" };
  body.cause = body;
  assert.equal(parseRequestCapFromBody(body), null);
  assert.equal(body.cause, body);
  assert.deepEqual(parseRequestCapFromBody({ message: body.message }), {
    requests: 20,
    windowMs: 60000,
  });
});

test("a request cap must fit entirely inside the first 4000 characters", () => {
  const atBoundary = "Rate limit: 20 RPM".padStart(4000, " ");
  assert.deepEqual(parseRequestCapFromBody(atBoundary), { requests: 20, windowMs: 60000 });
  assert.equal(parseRequestCapFromBody(" " + atBoundary), null);
});
