/**
 * Pins the owner-approved entries from #20061 against the real billing catalog.
 * subscription-ladder.test.ts exercises the ladder with a synthetic catalog.
 */
import { test } from "vitest";
import assert from "node:assert/strict";

import {
  classifyConnectionBilling,
  isOverageSafe,
  isPlanIncluded,
} from "@omniroute/open-sse/services/autoCombo/connectionBilling.ts";
import {
  assignRung,
  filterSubscriptionOnlyCandidates,
  type LadderOptions,
} from "@omniroute/open-sse/services/autoCombo/subscriptionLadder.ts";

test("Grok Build OAuth is plan-included with unknown overage", () => {
  const verdict = classifyConnectionBilling({
    provider: "grok-cli",
    authType: "oauth",
    connectionId: "c1",
  });

  assert.equal(verdict.billing, "subscription");
  assert.equal(verdict.overage, "unknown");
  assert.equal(isPlanIncluded(verdict), true);
  assert.equal(isOverageSafe(verdict), false);
});

test("Kimi Code OAuth is plan-included with unknown overage", () => {
  const verdict = classifyConnectionBilling({ provider: "kimi-coding", authType: "oauth" });

  assert.equal(verdict.billing, "subscription");
  assert.equal(verdict.overage, "unknown");
  assert.equal(isPlanIncluded(verdict), true);
  assert.equal(isOverageSafe(verdict), false);
});

test("Kimi Coding API-key billing remains uncurated", () => {
  const verdict = classifyConnectionBilling({ provider: "kimi-coding-apikey", authType: "apikey" });

  assert.equal(verdict.billing, "unknown");
  assert.equal(isPlanIncluded(verdict), false);
});

test("Grok CLI API-key billing remains uncurated", () => {
  const verdict = classifyConnectionBilling({ provider: "grok-cli", authType: "apikey" });

  assert.equal(verdict.billing, "unknown");
});

test("Grok and Kimi OAuth join the subscription rung and fail the strict filter", () => {
  const grok = { provider: "grok-cli", model: "m1", connectionId: "c1" };
  const kimi = { provider: "kimi-coding", model: "m1", connectionId: "c2" };
  const claude = { provider: "claude", model: "m1", connectionId: "c3" };
  const checkedAt = "2026-08-22T12:00:00.000Z";
  const options: LadderOptions = {
    enabled: true,
    resolveFreeAccessState: () => ({
      status: "SAFE",
      remainingFreeAllowance: 50,
      resetAt: null,
      checkedAt,
    }),
    resolveAuthType: () => "oauth",
    resolveEconomicTier: () => "cheap",
    maxStateAgeMs: 180_000,
    admitUnknownQuota: false,
    now: () => Date.parse(checkedAt),
  };

  for (const candidate of [grok, kimi]) {
    const { provider, connectionId } = candidate;
    assert.equal(
      assignRung(candidate, { provider, authType: "oauth", connectionId }, options),
      "subscription",
      provider
    );
  }

  assert.deepEqual(filterSubscriptionOnlyCandidates([grok, kimi, claude], options), [claude]);
});
