import assert from "node:assert/strict";
import { test } from "node:test";

import { unwrapClinepassEnvelope } from "../../open-sse/utils/clinepassEnvelope";

test("unwrapClinepassEnvelope preserves incomplete success payloads by reference", () => {
  for (const payload of [
    { success: true },
    { success: true, data: null },
    { success: true, data: "pending" },
    { success: "true", data: { choices: [] } },
    { success: "false", error: "not a boolean flag" },
  ]) {
    const result = unwrapClinepassEnvelope(payload, "clinepass");
    assert.equal(result.body, payload);
    assert.equal(result.error, null);
  }
});

test("unwrapClinepassEnvelope falls back to a generic error when no message is usable", () => {
  for (const payload of [
    { success: false },
    { success: false, error: { code: 42 }, message: 42 },
  ]) {
    assert.deepEqual(unwrapClinepassEnvelope(payload, "clinepass"), {
      body: null,
      error: { message: "Upstream error", status: null },
    });
  }
});
