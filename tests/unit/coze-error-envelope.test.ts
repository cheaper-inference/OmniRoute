import assert from "node:assert/strict";
import test from "node:test";

import { extractCozeValidationError } from "@/lib/providers/validation/cozeError";

test("Coze log IDs identify an envelope without appearing in the fallback message", () => {
  const body = { logId: "internal-id", msg: 42, code: " 4100 " };
  const expected = "Coze rejected the key: the API key was rejected (code 4100)";
  assert.equal(extractCozeValidationError(body), expected);
  assert.equal(extractCozeValidationError(JSON.stringify(body)), expected);
});

test("Coze handles zero codes identically in objects and JSON text", () => {
  const body = { msg: " retry later ", code: 0 };
  const expected = "Coze rejected the key: retry later (code 0)";
  assert.equal(extractCozeValidationError(body), expected);
  assert.equal(extractCozeValidationError(JSON.stringify(body)), expected);
});

test("Coze only inspects the outer JSON object", () => {
  const nested = { msg: "nested detail" };
  for (const body of [[nested], { error: nested }, JSON.stringify(nested), null, 1]) {
    assert.equal(extractCozeValidationError(JSON.stringify(body)), null);
  }
});
