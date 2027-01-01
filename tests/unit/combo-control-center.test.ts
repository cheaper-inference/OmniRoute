import test from "node:test";
import assert from "node:assert/strict";

import {
  extractComboRuntimeConfig,
  getComboControlCenterTargets,
  getResolvedComboControlCenterTargets,
  getVirtualComboResolvedTargets,
  summarizeComboControlCenter,
} from "../../src/lib/combos/controlCenter.ts";

test("getComboControlCenterTargets normalizes legacy, structured and nested combo targets", () => {
  const targets = getComboControlCenterTargets(
    {
      name: "coding-fast",
      models: [
        "openai/gpt-4.1-mini",
        {
          id: "claude-primary",
          kind: "model",
          providerId: "anthropic",
          model: "claude-3-7-sonnet",
          connectionId: "conn-1234567890",
          weight: 80,
          label: "Primary Claude",
          tags: ["coding"],
        },
        {
          id: "fallback-combo",
          kind: "combo-ref",
          comboName: "cheap-fallback",
          weight: 20,
        },
      ],
    },
    {
      targetHealth: [
        {
          stepId: "claude-primary",
          model: "anthropic/claude-3-7-sonnet",
          provider: "anthropic",
          requests: 12,
          successRate: 100,
          avgLatencyMs: 850,
        },
      ],
    }
  );

  assert.equal(targets.length, 3);
  assert.equal(targets[0].kind, "model");
  assert.equal(targets[0].provider, "openai");
  assert.equal(targets[1].label, "Primary Claude");
  assert.equal(targets[1].connectionId, "conn-1234567890");
  assert.equal(targets[1].health?.requests, 12);
  assert.deepEqual(targets[1].tags, ["coding"]);
  assert.equal(targets[2].kind, "combo-ref");
  assert.equal(targets[2].label, "Combo → cheap-fallback");
});

test("getComboControlCenterTargets normalizes provider-wildcard steps", () => {
  const targets = getComboControlCenterTargets({
    name: "alibabafree",
    models: [
      {
        id: "alibaba-main",
        kind: "provider-wildcard",
        providerId: "alibaba",
        modelPattern: "*",
        connectionId: "conn-main",
        weight: 0,
        label: "main",
      },
    ],
  });

  assert.equal(targets.length, 1);
  assert.equal(targets[0].kind, "provider-wildcard");
  assert.equal(targets[0].model, "alibaba/*");
  assert.equal(targets[0].provider, "alibaba");
  assert.equal(targets[0].connectionId, "conn-main");
  assert.equal(targets[0].label, "main");
});

test("summarizeComboControlCenter combines health and runtime metrics", () => {
  const summary = summarizeComboControlCenter(
    {
      name: "prod-combo",
      strategy: "weighted",
      isActive: true,
      models: ["openai/gpt-4.1", "anthropic/claude-sonnet"],
    },
    {
      totalRequests: 20,
      successRate: 90,
      avgLatencyMs: 1200,
      fallbackRate: 15,
    },
    {
      performance: {
        totalRequests: 10,
        successRate: 0.9,
        avgLatencyMs: 900,
      },
      quotaHealth: {
        worstRemainingPct: 18,
        providers: [
          { provider: "openai", remainingPct: 18, isExhausted: false, trend: "declining" },
          { provider: "anthropic", remainingPct: 80, isExhausted: false, trend: "stable" },
        ],
      },
      usageSkew: { giniCoefficient: 0.2, modelDistribution: [] },
      targetHealth: [
        { model: "openai/gpt-4.1", provider: "openai" },
        { model: "anthropic/claude-sonnet", provider: "anthropic" },
      ],
    }
  );

  assert.equal(summary.strategy, "weighted");
  assert.equal(summary.targetCount, 2);
  assert.equal(summary.providerCount, 2);
  assert.equal(summary.totalRequests, 10);
  assert.equal(summary.successRate, 90);
  assert.equal(summary.avgLatencyMs, 900);
  assert.equal(summary.fallbackRate, 15);
  assert.equal(summary.worstQuotaRemainingPct, 18);
  assert.equal(summary.healthState, "warning");
  assert.ok(summary.healthReasons.includes("Success rate below target"));
  assert.ok(summary.healthReasons.includes("Elevated fallback rate"));
  assert.ok(summary.healthReasons.includes("Quota is getting low"));
});

test("summarizeComboControlCenter marks exhausted quota as critical", () => {
  const summary = summarizeComboControlCenter(
    { name: "quota-risk", models: ["openai/gpt-4.1"] },
    null,
    {
      performance: { totalRequests: 5, successRate: 1, avgLatencyMs: 300 },
      quotaHealth: {
        worstRemainingPct: 0,
        providers: [{ provider: "openai", remainingPct: 0, isExhausted: true, trend: "declining" }],
      },
    }
  );

  assert.equal(summary.healthState, "critical");
  assert.ok(summary.healthReasons.includes("At least one quota is exhausted"));
});

test("resolved targets and runtime config helpers are defensive", () => {
  assert.deepEqual(getResolvedComboControlCenterTargets(null), []);
  assert.deepEqual(extractComboRuntimeConfig({ config: null }), {});
  assert.deepEqual(extractComboRuntimeConfig({ config: { maxRetries: 2 } }), { maxRetries: 2 });
});

test("extractComboRuntimeConfig unwraps the nested `auto` config on virtual combos", () => {
  const autoConfig = {
    candidatePool: ["openai", "groq"],
    weights: { quota: 0.14, health: 0.16 },
    explorationRate: 0.05,
    routerStrategy: "lkgp",
  };
  // The whole point: the `auto` key no longer renders one giant JSON blob.
  assert.deepEqual(
    extractComboRuntimeConfig({ type: "auto", config: { auto: autoConfig } }),
    autoConfig
  );
  // Sibling keys survive the unwrap (e.g. the chaos panel config on auto/chaos).
  assert.deepEqual(
    extractComboRuntimeConfig({
      type: "auto",
      config: { auto: { routerStrategy: "lkgp" }, chaos: { enabled: true } },
    }),
    { routerStrategy: "lkgp", chaos: { enabled: true } }
  );
  // Persisted combos keep config verbatim — even an `auto` key stays nested.
  assert.deepEqual(
    extractComboRuntimeConfig({ config: { auto: { nested: true }, maxRetries: 2 } }),
    { auto: { nested: true }, maxRetries: 2 }
  );
});

test("getVirtualComboResolvedTargets synthesizes rows from materialized models", () => {
  const resolved = getVirtualComboResolvedTargets({
    name: "auto/fast",
    type: "auto",
    models: [
      {
        id: "virtual-auto-default-1-openai",
        kind: "model",
        providerId: "openai",
        model: "openai/gpt-4.1-mini",
        connectionId: "conn-1234567890",
        weight: 0.9,
        label: "openai",
      },
      "groq/llama-3.3-70b-versatile",
    ],
  });

  assert.equal(resolved.length, 2);
  assert.equal(resolved[0].stepId, "virtual-auto-default-1-openai");
  assert.equal(resolved[0].model, "openai/gpt-4.1-mini");
  assert.equal(resolved[0].provider, "openai");
  assert.equal(resolved[0].connectionId, "conn-1234567890");
  // No fabricated metrics — health fields stay absent, quotaScope "none".
  assert.equal(resolved[0].requests, undefined);
  assert.equal(resolved[0].successRate, undefined);
  assert.equal(resolved[0].quotaScope, "none");
  // String entries normalize too (provider parsed from the `provider/model` prefix).
  assert.equal(resolved[1].model, "groq/llama-3.3-70b-versatile");
  assert.equal(resolved[1].provider, "groq");
});

test("getVirtualComboResolvedTargets is defensive on empty shapes", () => {
  assert.deepEqual(getVirtualComboResolvedTargets({}), []);
  assert.deepEqual(getVirtualComboResolvedTargets({ type: "auto", models: [] }), []);
});

/**
 * #17393: the configured-target row renders the pinned ACCOUNT. The label the
 * combo builder stores is only a fallback — the connection's current display
 * name wins, and a connection without any name falls back to the full
 * (untruncated) connection id.
 */
test("getComboControlCenterTargets resolves the pinned account label", () => {
  const targets = getComboControlCenterTargets(
    {
      name: "coding-fast",
      models: [
        {
          id: "named-step",
          kind: "model",
          providerId: "openai",
          model: "openai/gpt-5-codex",
          connectionId: "conn-named",
          weight: 0,
          label: "stale@example.com",
        },
        {
          id: "nameless-step",
          kind: "model",
          providerId: "openai",
          model: "openai/gpt-5-mini",
          connectionId: "conn-nameless",
          weight: 0,
        },
        {
          id: "unpinned-step",
          kind: "model",
          providerId: "openai",
          model: "openai/gpt-5-nano",
          weight: 0,
        },
      ],
    },
    null,
    { "conn-named": "renamed@example.com" }
  );

  assert.equal(targets[0].accountLabel, "renamed@example.com");
  assert.equal(targets[1].accountLabel, "conn-nameless");
  assert.equal(targets[2].accountLabel, null);
});

test("getComboControlCenterTargets falls back to the step label when the connection is unknown", () => {
  const targets = getComboControlCenterTargets({
    name: "coding-fast",
    models: [
      {
        id: "named-step",
        kind: "model",
        providerId: "openai",
        model: "openai/gpt-5-codex",
        connectionId: "conn-named",
        weight: 0,
        label: "user@example.com",
      },
    ],
  });

  assert.equal(targets[0].accountLabel, "user@example.com");
});

test("combo health keeps idle precedence without dropping reasons", () => {
  const summary = summarizeComboControlCenter(
    { name: "idle", models: [] },
    { totalRequests: 0, successRate: 79, fallbackRate: 20 }
  );
  assert.equal(summary.healthState, "idle");
  assert.deepEqual(summary.healthReasons, [
    "No recent combo traffic",
    "Low success rate",
    "High fallback rate",
  ]);
});

test("combo health distinguishes a known quota from missing traffic at the thresholds", () => {
  for (const [worstRemainingPct, state] of [
    [9, "critical"],
    [10, "warning"],
    [25, "healthy"],
  ] as const) {
    const summary = summarizeComboControlCenter({ name: "quiet", models: [] }, null, {
      quotaHealth: { worstRemainingPct, providers: [] },
    });
    assert.equal(summary.healthState, state);
    assert.equal(summary.healthReasons[0], "No recent combo traffic");
  }
});
