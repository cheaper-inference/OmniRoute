/**
 * A release must retire the lease of the request that settled. Reading the
 * counter drops expired leases, so a request that outlived its own lease has
 * nothing left to retire; its release must not take a neighbour's live lease.
 */

import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

import { selectQuotaShareTarget } from "../../open-sse/services/combo/quotaShareStrategy.ts";
import {
  reserveInflight,
  getInflight,
  _clearInflightForTest,
  DEFAULT_LEASE_MS,
} from "../../open-sse/services/combo/quotaShareInflight.ts";
import { _clearDrrStateForTest } from "../../open-sse/services/combo/quotaShareStrategy.ts";
import { _clearBucketsForTest } from "../../src/lib/quota/accountBuckets.ts";
import type { ResolvedComboTarget } from "../../open-sse/services/combo/types.ts";

const NOW = Date.UTC(2026, 5, 24, 12, 0, 0);

function makeTarget(connectionId: string): ResolvedComboTarget {
  return {
    kind: "model",
    stepId: `step-${connectionId}`,
    executionKey: `ek-${connectionId}`,
    modelStr: "anthropic/claude-sonnet-4-5",
    provider: "anthropic",
    providerId: null,
    connectionId,
    weight: 100,
    label: null,
  };
}

beforeEach(() => {
  _clearBucketsForTest();
  _clearDrrStateForTest();
  _clearInflightForTest();
});

test("a release after the lease expired leaves a live neighbour counted", () => {
  const releaseFirst = reserveInflight("conn", DEFAULT_LEASE_MS, NOW);
  reserveInflight("conn", DEFAULT_LEASE_MS, NOW + 100_000);
  // Any read past NOW+120s drops the first lease.
  assert.equal(getInflight("conn", NOW + 130_000), 1);

  releaseFirst();

  assert.equal(getInflight("conn", NOW + 131_000), 1);
});

test("a release before expiry retires its own lease, whichever was reserved first", () => {
  const releaseFirst = reserveInflight("conn", DEFAULT_LEASE_MS, NOW);
  reserveInflight("conn", DEFAULT_LEASE_MS, NOW + 100_000);

  releaseFirst();

  // The second lease is the one left: still counted after the first would have expired.
  assert.equal(getInflight("conn", NOW + 130_000), 1);
  assert.equal(getInflight("conn", NOW + 100_000 + DEFAULT_LEASE_MS), 0);
});

test("a release is idempotent", () => {
  const release = reserveInflight("conn", DEFAULT_LEASE_MS, NOW);
  reserveInflight("conn", DEFAULT_LEASE_MS, NOW);

  release();
  release();

  assert.equal(getInflight("conn", NOW), 1);
});

test("a release after eviction leaves leases with the same expiry counted", () => {
  const leaseLimit = 4096;
  const releaseEvicted = reserveInflight("conn", DEFAULT_LEASE_MS, NOW);
  const releaseRetained = reserveInflight("conn", DEFAULT_LEASE_MS, NOW);
  for (let i = 1; i < leaseLimit; i++) {
    reserveInflight("conn", DEFAULT_LEASE_MS, NOW);
  }
  assert.equal(getInflight("conn", NOW), leaseLimit);

  releaseEvicted();
  assert.equal(getInflight("conn", NOW), leaseLimit);

  releaseRetained();
  assert.equal(getInflight("conn", NOW), leaseLimit - 1);
  assert.equal(getInflight("conn", NOW + DEFAULT_LEASE_MS), 0);
});

test("quota-share: a request that outlived its lease does not free a neighbour's slot", () => {
  const target = makeTarget("conn-qs");
  const first = selectQuotaShareTarget([target], "combo", NOW);
  selectQuotaShareTarget([target], "combo", NOW + 100_000);
  assert.equal(getInflight("conn-qs", NOW + 130_000), 1);

  first.decrementInflight();

  assert.equal(getInflight("conn-qs", NOW + 131_000), 1);
});
