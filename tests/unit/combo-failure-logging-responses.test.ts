import assert from "node:assert/strict";
import test from "node:test";
import { getComboFailureLogError } from "../../src/sse/handlers/comboFailureLogging.ts";

test("formats a nested error without consuming the caller's response", async () => {
  const payload = { error: { message: "  unavailable  " } };
  const response = Response.json(payload, { status: 503 });
  assert.equal(await getComboFailureLogError(response, "example"), "[503] unavailable");
  assert.deepEqual(await response.json(), payload);
});

test("uses the combo fallback for unreadable, missing or non-text messages", async () => {
  for (const body of [
    "{",
    "null",
    "42",
    "{}",
    '{"error":null}',
    '{"error":"offline"}',
    '{"error":{"message":["offline"]}}',
    '{"error":{"message":"  "}}',
  ]) {
    const response = new Response(body, { status: 502 });
    assert.equal(
      await getComboFailureLogError(response, "example"),
      '[502] Combo "example" failed',
      body
    );
    assert.equal(await response.text(), body);
  }
});
