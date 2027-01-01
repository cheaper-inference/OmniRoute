import assert from "node:assert/strict";
import test from "node:test";

import { readDigitalOceanError } from "../../open-sse/utils/digitaloceanError.ts";

test("DigitalOcean errors retain each string field independently", () => {
  assert.deepEqual(
    readDigitalOceanError({ id: "limit", message: "Too many requests", request_id: "abc" }),
    { code: "limit", message: "Too many requests" }
  );
  assert.deepEqual(readDigitalOceanError({ id: 42, message: "" }), {
    code: undefined,
    message: "",
  });
  assert.deepEqual(readDigitalOceanError({ id: "invalid", message: ["bad"] }), {
    code: "invalid",
    message: undefined,
  });
});

test("non-object, array and nested envelopes preserve the empty error shape", () => {
  const error = { id: "bad", message: "ignored" };
  for (const body of [null, undefined, "text", 1, Object.assign([], error), { error }]) {
    assert.deepEqual(readDigitalOceanError(body), { message: undefined, code: undefined });
  }
});
