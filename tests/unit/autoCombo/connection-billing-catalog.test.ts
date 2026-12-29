/**
 * Pins the owner-approved #20061 entries against the real billing catalog, and
 * the fail-closed overage tri-state that upgrades them into strict
 * `auto/*:subscription`. subscription-ladder.test.ts exercises the ladder with
 * a synthetic catalog.
 */
import { test } from "vitest";
import assert from "node:assert/strict";

import { CONNECTION_BILLING_CATALOG } from "@omniroute/open-sse/config/connectionBillingCatalog.ts";
import {
  classifyConnectionBilling,
  isOverageSafe,
  isPlanIncluded,
} from "@omniroute/open-sse/services/autoCombo/connectionBilling.ts";
import {
  assignRung,
  filterSubscriptionOnlyCandidates,
  orderPoolByRung,
  type LadderCandidate,
  type LadderOptions,
} from "@omniroute/open-sse/services/autoCombo/subscriptionLadder.ts";
import type { FreeAccessState } from "@omniroute/open-sse/services/autoCombo/strictZeroCostFilter.ts";

const NOW = Date.parse("2026-08-22T12:00:00.000Z");

function state(overrides: Partial<FreeAccessState> = {}): FreeAccessState {
  return {
    status: "SAFE",
    remainingFreeAllowance: 50,
    resetAt: null,
    checkedAt: new Date(NOW - 1000).toISOString(),
    ...overrides,
  };
}

function options(overrides: Partial<LadderOptions> = {}): LadderOptions {
  return {
    enabled: true,
    resolveFreeAccessState: () => state(),
    resolveAuthType: () => "oauth",
    resolveEconomicTier: () => "cheap",
    maxStateAgeMs: 180_000,
    admitUnknownQuota: false,
    now: () => NOW,
    ...overrides,
  };
}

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

test("an unknown OAuth provider stays unknown", () => {
  const verdict = classifyConnectionBilling({ provider: "brand-new", authType: "oauth" });

  assert.equal(verdict.billing, "unknown");
  assert.equal(isPlanIncluded(verdict), false);
});

test("a missing authType does not match an oauth-only entry", () => {
  for (const provider of ["grok-cli", "kimi-coding"]) {
    assert.equal(classifyConnectionBilling({ provider }).billing, "unknown", provider);
    assert.equal(
      classifyConnectionBilling({ provider, authType: null }).billing,
      "unknown",
      provider
    );
  }
});

test("strict subscription excludes Grok/Kimi without live hard-stop proof, keeps Claude", () => {
  const pool: LadderCandidate[] = [
    { provider: "grok-cli", model: "m1", connectionId: "g1" },
    { provider: "kimi-coding", model: "m1", connectionId: "k1" },
    { provider: "claude", model: "m1", connectionId: "c1" },
  ];
  const kept = filterSubscriptionOnlyCandidates(pool, options());

  assert.deepEqual(
    kept.map((c) => c.provider),
    ["claude"]
  );
});

test("live hard-stop proof admits Grok/Kimi to strict subscription", () => {
  const pool: LadderCandidate[] = [
    { provider: "grok-cli", model: "m1", connectionId: "g1" },
    { provider: "kimi-coding", model: "m1", connectionId: "k1" },
  ];
  const kept = filterSubscriptionOnlyCandidates(
    pool,
    options({ resolveFreeAccessState: () => state({ overage: "hard-stop" }) })
  );

  assert.deepEqual(kept, pool);
});

test("live meters-to-paid or unknown overage never admits Grok/Kimi to strict subscription", () => {
  const pool: LadderCandidate[] = [
    { provider: "grok-cli", model: "m1", connectionId: "g1" },
    { provider: "kimi-coding", model: "m1", connectionId: "k1" },
  ];
  for (const overage of ["meters-to-paid", "unknown"] as const) {
    assert.deepEqual(
      filterSubscriptionOnlyCandidates(
        pool,
        options({ resolveFreeAccessState: () => state({ overage }) })
      ),
      [],
      overage
    );
  }
});

test("a stale hard-stop reading does not admit", () => {
  const pool: LadderCandidate[] = [{ provider: "grok-cli", model: "m1", connectionId: "g1" }];
  const stale = state({
    overage: "hard-stop",
    checkedAt: new Date(NOW - 10 * 60_000).toISOString(),
  });

  assert.deepEqual(
    filterSubscriptionOnlyCandidates(pool, options({ resolveFreeAccessState: () => stale })),
    []
  );
});

test("live hard-stop proof cannot upgrade a meters-to-paid catalog entry", () => {
  // devin-desktop is curated meters-to-paid; a (forged) live hard-stop claim
  // must not admit it — the upgrade is unknown -> hard-stop only.
  const entry = CONNECTION_BILLING_CATALOG.find((e) => e.provider === "devin-desktop");
  assert.equal(entry?.overage, "meters-to-paid");

  const pool: LadderCandidate[] = [{ provider: "devin-desktop", model: "m1", connectionId: "d1" }];
  assert.deepEqual(
    filterSubscriptionOnlyCandidates(
      pool,
      options({ resolveFreeAccessState: () => state({ overage: "hard-stop" }) })
    ),
    []
  );
});

test("live hard-stop proof cannot admit an uncurated provider", () => {
  const pool: LadderCandidate[] = [{ provider: "brand-new", model: "m1", connectionId: "b1" }];
  assert.deepEqual(
    filterSubscriptionOnlyCandidates(
      pool,
      options({ resolveFreeAccessState: () => state({ overage: "hard-stop" }) })
    ),
    []
  );
});

test("Grok/Kimi OAuth join the thrifty plan rung ahead of paid capacity", () => {
  const pool: LadderCandidate[] = [
    { provider: "metered-co", model: "paid", connectionId: "p1" },
    { provider: "grok-cli", model: "m1", connectionId: "g1" },
    { provider: "kimi-coding", model: "m1", connectionId: "k1" },
  ];
  const ordered = orderPoolByRung(
    pool,
    options({
      admitUnknownQuota: true,
      resolveAuthType: (id) => (id === "p1" ? "apikey" : "oauth"),
    })
  );

  assert.deepEqual(
    ordered.map((c) => c.provider),
    ["grok-cli", "kimi-coding", "metered-co"]
  );
});

test("per-connection proof narrows a multi-account Grok candidate", () => {
  const pool: LadderCandidate[] = [
    { provider: "grok-cli", model: "m1", connectionId: null, allowedConnectionIds: ["g1", "g2"] },
  ];
  const kept = filterSubscriptionOnlyCandidates(
    pool,
    options({
      resolveFreeAccessState: (_provider, connectionId) =>
        state({ overage: connectionId === "g1" ? "hard-stop" : "meters-to-paid" }),
    })
  );

  assert.equal(kept.length, 1);
  assert.deepEqual(kept[0].allowedConnectionIds, ["g1"]);
});
