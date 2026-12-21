import test from "node:test";
import assert from "node:assert/strict";
import { providerAllowsOptionalApiKey } from "../../src/shared/constants/providers.js";

// https://gen.pollinations.ai/docs (2026-12-02): generation requires a secret API key.
test("pollinations requires an API key for generation", () => {
  assert.equal(
    providerAllowsOptionalApiKey("pollinations"),
    false,
    "the gateway rejects generation requests without a key"
  );
});
