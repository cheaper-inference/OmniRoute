/**
 * `extractRemainingAllowance` treats an all-unlimited quota as proven-safe headroom
 * only for providers with a documented free tier; anything else stays unknown.
 *
 * `extractOverageState` (#20061) is the fail-closed overage tri-state: only a
 * positively-read "off" proves hard-stop; unavailable/missing shapes stay unknown.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { __testing } from "../../open-sse/services/autoCombo/freeAccessQuota.ts";

describe("extractRemainingAllowance unlimited gate", () => {
  it("reports full headroom for an all-unlimited free-tier quota", () => {
    const usage = { quotas: { a: { unlimited: true }, b: { unlimited: true } } };
    assert.equal(__testing.extractRemainingAllowance(usage, { isFreeTier: true }), 100);
  });

  it("stays unknown for an all-unlimited quota outside the free tier", () => {
    const usage = { quotas: { a: { unlimited: true } } };
    assert.equal(__testing.extractRemainingAllowance(usage, { isFreeTier: false }), null);
  });

  it("prefers the worst limited reading when unlimited and limited quotas mix", () => {
    const usage = { quotas: { a: { unlimited: true }, b: { remainingPercentage: 42 } } };
    assert.equal(__testing.extractRemainingAllowance(usage, { isFreeTier: true }), 42);
  });
});

describe("extractOverageState fail-closed tri-state (#20061)", () => {
  const grok = (autoTopUp: unknown) => ({ billing: { autoTopUp } });
  const kimi = (extraUsageStatus: unknown) => ({ billing: { extraUsageStatus } });

  it("Grok: available + disabled proves hard-stop, available + enabled meters", () => {
    assert.equal(
      __testing.extractOverageState("grok-cli", grok({ available: true, enabled: false })),
      "hard-stop"
    );
    assert.equal(
      __testing.extractOverageState("grok-cli", grok({ available: true, enabled: true })),
      "meters-to-paid"
    );
  });

  it("Grok: unavailable (failed read) is unknown, never read as off", () => {
    assert.equal(__testing.extractOverageState("grok-cli", grok({ available: false })), "unknown");
    assert.equal(__testing.extractOverageState("grok-cli", grok({ available: true })), "unknown");
    assert.equal(__testing.extractOverageState("grok-cli", grok(null)), "unknown");
  });

  it("Grok: a positive prepaid balance stays unknown even with auto top-up disabled", () => {
    const prepaid = (extraCreditsMinorUnits: unknown) => ({
      billing: { autoTopUp: { available: true, enabled: false }, extraCreditsMinorUnits },
    });
    assert.equal(__testing.extractOverageState("grok-cli", prepaid(500)), "unknown");
    // Zero or absent balance keeps the hard-stop reading.
    assert.equal(__testing.extractOverageState("grok-cli", prepaid(0)), "hard-stop");
    assert.equal(
      __testing.extractOverageState("grok-cli", {
        billing: { autoTopUp: { available: true, enabled: false } },
      }),
      "hard-stop"
    );
  });

  it("Kimi: disabled proves hard-stop, enabled meters, frozen/unavailable stay unknown", () => {
    assert.equal(__testing.extractOverageState("kimi-coding", kimi("disabled")), "hard-stop");
    assert.equal(__testing.extractOverageState("kimi-coding", kimi("enabled")), "meters-to-paid");
    assert.equal(__testing.extractOverageState("kimi-coding", kimi("frozen")), "unknown");
    assert.equal(__testing.extractOverageState("kimi-coding", kimi("unavailable")), "unknown");
  });

  it("missing or malformed payloads stay unknown for every provider", () => {
    for (const usage of [null, undefined, {}, { billing: null }, { billing: "x" }, "junk"]) {
      assert.equal(__testing.extractOverageState("grok-cli", usage), "unknown");
      assert.equal(__testing.extractOverageState("kimi-coding", usage), "unknown");
      assert.equal(__testing.extractOverageState("claude", usage), "unknown");
    }
    // A shape from the other provider must not cross-apply.
    assert.equal(
      __testing.extractOverageState("kimi-coding", grok({ available: true, enabled: false })),
      "unknown"
    );
    assert.equal(__testing.extractOverageState("grok-cli", kimi("enabled")), "unknown");
  });
});
