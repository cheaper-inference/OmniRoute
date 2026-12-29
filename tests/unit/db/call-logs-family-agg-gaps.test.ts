import assert from "node:assert/strict";
import test from "node:test";

import {
  foldMetricRowsByFamily,
  foldUsageRowsByFamily,
  type FamilyMetricRow,
} from "../../../src/lib/providerFamilyAgg.ts";

const early = "2026-01-01T00:00:00Z";
const middle = "2026-01-02T00:00:00Z";
const late = "2026-01-03T00:00:00Z";

test("usage keeps the latest timestamp and reports unknown latency without usable samples", () => {
  const rows = [
    { provider: "xao", requests: 2, successes: 2, avgLatencyMs: 200, lastRequestAt: late },
    {
      provider: "xai-oauth",
      requests: 0,
      successes: 0,
      avgLatencyMs: null,
      latencySamples: 0,
      lastRequestAt: null,
    },
  ];
  assert.deepEqual(foldUsageRowsByFamily(rows), [
    {
      provider: "xai-oauth",
      requests: 2,
      successes: 2,
      avgLatencyMs: null,
      latencySamples: 0,
      lastRequestAt: late,
    },
  ]);
});

const idle: FamilyMetricRow = {
  provider: "xao",
  totalRequests: 0,
  totalSuccesses: 0,
  lastRequestAt: null,
  lastStatus: null,
  lastErrorAt: null,
  lastErrorStatus: null,
  avgLatencyMs: null,
};

test("an idle alias contributes no error or latency while standalone providers stay separate", () => {
  const active = {
    ...idle,
    provider: "xai-oauth",
    totalRequests: 1,
    totalSuccesses: 1,
    lastRequestAt: late,
    lastStatus: 200,
    avgLatencyMs: 42,
    latencySamples: 1,
  };
  assert.deepEqual(foldMetricRowsByFamily([idle, active, { ...active, provider: "standalone" }]), [
    active,
  ]);
});

test("the latest request and latest error can belong to different family members in either order", () => {
  const recovered = {
    ...idle,
    totalRequests: 2,
    totalSuccesses: 1,
    lastRequestAt: late,
    lastStatus: 200,
    lastErrorAt: early,
    lastErrorStatus: 500,
    avgLatencyMs: 100,
    latencySamples: 2,
  };
  const failed = {
    ...idle,
    provider: "xai-oauth",
    totalRequests: 1,
    lastRequestAt: middle,
    lastStatus: 503,
    lastErrorAt: middle,
    lastErrorStatus: 503,
    avgLatencyMs: 400,
    latencySamples: 1,
  };
  for (const rows of [
    [recovered, failed],
    [failed, recovered],
  ]) {
    assert.deepEqual(foldMetricRowsByFamily(rows), [
      {
        provider: "xai-oauth",
        totalRequests: 3,
        totalSuccesses: 1,
        lastRequestAt: late,
        lastStatus: 200,
        lastErrorAt: middle,
        lastErrorStatus: 503,
        avgLatencyMs: 200,
        latencySamples: 3,
      },
    ]);
  }
});
