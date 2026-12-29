import assert from "node:assert/strict";
import test from "node:test";

import { describeUpstreamFailure, toJsonErrorPayload } from "@/shared/utils/upstreamError";

test("encoded errors preserve diagnostic primitives and omit unrelated fields", () => {
  const body = {
    error: {
      message: "busy",
      type: "limit",
      code: "later",
      reason: false,
      status: 429,
      extra: "unused",
    },
  };
  const expected = {
    error: { message: "busy", type: "limit", code: "later", reason: false, status: 429 },
  };
  for (const value of [body, JSON.stringify(body), JSON.stringify(JSON.stringify(body))]) {
    assert.deepEqual(toJsonErrorPayload(value), expected);
  }
});

test("nested message arrays retain order in the message and plain details", () => {
  const body = { errors: ["first", { detail: "second" }] };
  const result = toJsonErrorPayload(JSON.stringify(body));
  assert.equal(result.error.message, "first, second");
  assert.deepEqual(result.error.details, body);
});

test("only string transport codes contribute to a failure description", () => {
  assert.equal(
    describeUpstreamFailure({ message: "busy", cause: { code: "ETIMEDOUT" } }),
    "busy (ETIMEDOUT)"
  );
  assert.equal(describeUpstreamFailure({ message: "busy", cause: { code: 42 } }), "busy");
});
