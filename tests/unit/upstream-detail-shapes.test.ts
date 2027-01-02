import assert from "node:assert/strict";
import test from "node:test";

import { withUpstreamErrorDetail } from "../../open-sse/utils/upstreamErrorDetail.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

test("display details keep provider order even for frozen responses", () => {
  const details = Object.freeze({
    detail: "Invalid input",
    message: "Check request",
    error: Object.freeze({ message: "Missing field" }),
  });
  assert.equal(
    withUpstreamErrorDetail("Rejected", details),
    "Rejected (Invalid input; Missing field; Check request)"
  );
});

test("invalid nested shapes cannot supply a message or hide the top-level message", () => {
  const list = Object.assign([], { message: "ignored" });
  for (const error of [list, false, 3, "ignored", { message: ["ignored"] }]) {
    assert.equal(
      withUpstreamErrorDetail("Rejected", { error, message: "Check request" }),
      "Rejected (Check request)"
    );
  }
});
