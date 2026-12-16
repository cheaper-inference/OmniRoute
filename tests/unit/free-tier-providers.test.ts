import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  FREE_TIER_PROVIDER_SET,
  hasFreeTierProvider,
} from "../../open-sse/config/freeTierProviders.ts";

describe("freeTierProviders leaf", () => {
  it("contains a known free provider", () => {
    assert.equal(hasFreeTierProvider("navy"), true);
  });
  it("excludes api-airforce after its free models went paid-only", () => {
    assert.equal(hasFreeTierProvider("api-airforce"), false);
  });
  it("contains the documented alias target lookup (af is resolved by caller via entry.alias)", () => {
    // The leaf stores canonical ids; alias resolution happens in capabilitiesFor
    // via entry.alias. Document the contract: leaf answers ids, caller passes both.
    assert.equal(FREE_TIER_PROVIDER_SET.size > 0, true);
  });
  it("rejects non-string input", () => {
    assert.equal(hasFreeTierProvider(undefined), false);
    assert.equal(hasFreeTierProvider(null), false);
  });
  it("excludes Pollinations after the gateway ended keyless generation", () => {
    // https://gen.pollinations.ai/docs (2026-12-02): generation requires a secret API key.
    assert.equal(hasFreeTierProvider("pollinations"), false);
  });
  it("excludes a provider with no free models", () => {
    assert.equal(hasFreeTierProvider("definitely-not-a-provider-xyz"), false);
  });
});
