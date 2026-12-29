import assert from "node:assert/strict";
import { test } from "node:test";

import { extractApiErrorMessage } from "../../src/shared/http/apiErrorMessage.ts";

test("API error formatting never coerces non-string messages or field labels", () => {
  const opaque = {
    toString() {
      throw new Error("unexpected coercion");
    },
  };
  const error = {
    message: opaque,
    details: [
      { field: "name", message: opaque },
      { field: opaque, message: " Required " },
    ],
  };
  assert.equal(extractApiErrorMessage({ error }, "fallback"), "Required");
  assert.equal(
    extractApiErrorMessage(
      { error: { message: opaque, details: [{ message: opaque }] } },
      "fallback"
    ),
    "fallback"
  );
});

test("array-like validation details leave the trimmed summary intact", () => {
  const details = { 0: { field: "id", message: "invalid" }, length: 1 };
  assert.equal(
    extractApiErrorMessage({ error: { message: " Retry ", details } }, "fallback"),
    "Retry"
  );
});
