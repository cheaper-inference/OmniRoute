import assert from "node:assert/strict";
import test from "node:test";
import { webhookDisplayStatus } from "../../src/app/(dashboard)/dashboard/webhooks/webhookDisplayStatus.ts";

test("disabled webhooks stay inactive even after failures", () => {
  assert.equal(
    webhookDisplayStatus({ enabled: false, failure_count: 2, last_status: 500 }),
    "inactive"
  );
});
test("webhook cards and totals count failures and HTTP errors", () => {
  for (const [failure_count, last_status, expected] of [
    [0, null, "active"],
    [0, 399, "active"],
    [0, 400, "errored"],
    [1, 200, "errored"],
  ] as const) {
    assert.equal(webhookDisplayStatus({ enabled: true, failure_count, last_status }), expected);
  }
});
