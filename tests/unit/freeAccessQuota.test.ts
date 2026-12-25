/**
 * `extractRemainingAllowance` treats an all-unlimited quota as proven-safe headroom
 * only for providers with a documented free tier; anything else stays unknown.
 *
 * `extractOverageState` (#20061) requires positive proof of a hard stop:
 * Grok needs both a verified "off" setting and an explicit zero prepaid balance.
 */
import assert from "node:assert/strict";
import { after, describe, it } from "node:test";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { __testing } from "../../open-sse/services/autoCombo/freeAccessQuota.ts";

after(() => resetDbInstance());

describe("extractRemainingAllowance unlimited gate", () => {
  it("prefers explicit percentages and includes valid ratios in the minimum", () => {
    const quotas = {
      explicit: { remainingPercentage: 60, total: 100, remaining: 1 },
      ratio: { total: 8, remaining: 3 },
      unknown: { total: 0, remaining: 0 },
      unlimited: { unlimited: true, remainingPercentage: 0 },
    };
    assert.equal(__testing.extractRemainingAllowance({ quotas }, { isFreeTier: true }), 37.5);
    assert.equal(
      __testing.extractRemainingAllowance({ quotas: { invalid: quotas.unknown } }),
      null
    );
  });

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

  it("ignores display-only rows when computing remaining allowance", () => {
    // A spent display-only coding-plan window must not drag down the allowance.
    const usage = {
      quotas: {
        balance: { remainingPercentage: 80 },
        codingPlan_byteplus_sub_a_monthly: {
          remainingPercentage: 0,
          displayOnly: true,
        },
      },
    };
    assert.equal(__testing.extractRemainingAllowance(usage, { isFreeTier: true }), 80);
  });

  it("display-only rows alone yield null (unknown), not 0", () => {
    const usage = {
      quotas: {
        codingPlan_byteplus_sub_a_monthly: {
          remainingPercentage: 0,
          displayOnly: true,
        },
      },
    };
    assert.equal(__testing.extractRemainingAllowance(usage, { isFreeTier: true }), null);
  });
});

describe("extractOverageState fail-closed tri-state (#20061)", () => {
  const grok = (autoTopUp: unknown, extraCreditsMinorUnits: unknown) => ({
    billing: { autoTopUp, extraCreditsMinorUnits },
  });
  const kimi = (extraUsageStatus: unknown) => ({ billing: { extraUsageStatus } });

  it("Grok: with zero prepaid, disabled proves hard-stop and enabled meters", () => {
    assert.equal(
      __testing.extractOverageState("grok-cli", grok({ available: true, enabled: false }, 0)),
      "hard-stop"
    );
    assert.equal(
      __testing.extractOverageState("grok-cli", grok({ available: true, enabled: true }, 0)),
      "meters-to-paid"
    );
  });

  it("Grok: even with zero prepaid, an unreadable switch stays unknown", () => {
    for (const autoTopUp of [null, { available: false, enabled: false }, { available: true }]) {
      assert.equal(__testing.extractOverageState("grok-cli", grok(autoTopUp, 0)), "unknown");
    }
  });

  for (const enabled of [false, true]) {
    it(`Grok: missing, unreadable, or nonzero prepaid stays unknown with enabled=${enabled}`, () => {
      const autoTopUp = { available: true, enabled };
      assert.equal(
        __testing.extractOverageState("grok-cli", { billing: { autoTopUp } }),
        "unknown"
      );
      for (const balance of ["0", NaN, -1, 500]) {
        assert.equal(
          __testing.extractOverageState("grok-cli", grok(autoTopUp, balance)),
          "unknown",
          `balance: ${String(balance)} (${typeof balance})`
        );
      }
    });
  }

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
      __testing.extractOverageState("kimi-coding", grok({ available: true, enabled: false }, 0)),
      "unknown"
    );
    assert.equal(__testing.extractOverageState("grok-cli", kimi("enabled")), "unknown");
  });
});
