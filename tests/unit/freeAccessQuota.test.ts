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

describe("extractResetAt", () => {
  const at = (hours: number) => new Date(Date.now() + hours * 3_600_000).toISOString();
  const [past, soon, later] = [at(-1), at(2), at(48)];
  const spent = (resetAt: string | null) => ({ remainingPercentage: 0, resetAt });

  for (const [name, usage, expected] of [
    ["the provider's own answer comes first", { resetAt: soon, quotas: { a: spent(later) } }, soon],
    ["one spent window", { quotas: { a: spent(soon), b: { remainingPercentage: 60 } } }, soon],
    ["all spent windows have to be back", { quotas: { a: spent(soon), b: spent(later) } }, later],
    ["a spent window without a date", { quotas: { a: spent(soon), b: spent(null) } }, null],
    ["a date that already passed", { quotas: { a: spent(past) } }, null],
    ["nothing spent", { quotas: { a: { remainingPercentage: 60, resetAt: soon } } }, null],
    ["a display-only row", { quotas: { a: { ...spent(soon), displayOnly: true } } }, null],
    ["no usage", null, null],
  ] as const) {
    it(name, () => assert.equal(__testing.extractResetAt(usage), expected));
  }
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
