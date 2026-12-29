import assert from "node:assert/strict";
import test from "node:test";

import { validateCustomJsonConnection } from "../../src/lib/providers/validation/customJson.ts";

test("custom JSON validation preserves the endpoint diagnostic", () => {
  assert.deepEqual(validateCustomJsonConnection({ baseUrl: "incomplete" }), {
    valid: false,
    unsupported: false,
    error: "A complete HTTP(S) endpoint URL is required",
  });
});

test("custom JSON validation hides unexpected configuration read errors", () => {
  const result = validateCustomJsonConnection({
    get customJson(): never {
      throw new Error("internal configuration detail");
    },
  });
  assert.deepEqual(result, {
    valid: false,
    unsupported: false,
    error: "Invalid custom JSON configuration",
  });
});
