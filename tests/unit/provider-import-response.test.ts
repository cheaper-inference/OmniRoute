import assert from "node:assert/strict";
import test from "node:test";

import { sanitizeConnectionForResponse } from "../../src/app/api/providers/sanitizeConnectionForResponse";

test("provider import responses omit credentials without changing the saved connection", () => {
  const connection = Object.freeze({
    id: "example",
    accessToken: "fixture",
    refreshToken: "fixture",
    idToken: "fixture",
    apiKey: "fixture",
    providerSpecificData: Object.freeze({ apiKey: "fixture", region: "local" }),
  });
  assert.deepEqual(sanitizeConnectionForResponse(connection), {
    id: "example",
    providerSpecificData: { region: "local" },
  });
});

test("connections without provider data keep their response shape", () => {
  assert.deepEqual(sanitizeConnectionForResponse({ id: "example" }), { id: "example" });
  assert.deepEqual(sanitizeConnectionForResponse({ providerSpecificData: null }), {
    providerSpecificData: null,
  });
});
