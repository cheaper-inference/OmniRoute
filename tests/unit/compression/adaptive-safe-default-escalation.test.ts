/**
 * replace-autotrigger + the lossless safe Default (lossy request policy output).
 *
 * Live evidence (2026-11-02): with the base plan `session-dedup -> lite -> ccr -> headroom`,
 * lite truncated every earlier tool result on every request (55% of codex requests lost
 * >10% of their content, most of which already fit the window). The policy now keeps
 * lite lossless; the dial must restore truncation ONLY when a request does not fit,
 * and must still leave explicit operator choices alone.
 */
import { test } from "node:test";
import assert from "node:assert/strict";

import { resolveAdaptivePlan } from "../../../open-sse/services/compression/adaptiveCompression/resolveAdaptivePlan.ts";
import { DEFAULT_CONTEXT_BUDGET } from "../../../open-sse/services/compression/adaptiveCompression/types.ts";
import type { DerivedPlan } from "../../../open-sse/services/compression/deriveDefaultPlan.ts";

const LOSSLESS_LITE = { engine: "lite", config: { compressToolResults: false } };
const safeDefault: DerivedPlan = {
  mode: "stacked",
  source: "default",
  stackedPipeline: [
    { engine: "session-dedup" },
    LOSSLESS_LITE,
    { engine: "ccr" },
    { engine: "headroom" },
  ],
};
const dial = { ...DEFAULT_CONTEXT_BUDGET, mode: "replace-autotrigger" as const };
// gpt-6.1-sol: 872,000 window - 4,096 output reserve - 1,024 margin = 866,880 target.
const WINDOW = 872_000;

test("a request that fits keeps the lossless safe Default byte-for-byte", () => {
  const { plan, telemetry } = resolveAdaptivePlan({
    basePlan: safeDefault,
    estimatedTokens: 500_000,
    modelContextLimit: WINDOW,
    requestMaxTokens: null,
    config: dial,
  });
  assert.equal(plan, safeDefault);
  assert.deepEqual(telemetry?.stagesApplied, []);
});

const escalate = (estimatedTokens: number) =>
  resolveAdaptivePlan({
    basePlan: safeDefault,
    estimatedTokens,
    modelContextLimit: WINDOW,
    requestMaxTokens: null,
    config: dial,
  });

test("slightly over the window: only lite truncation comes back, in place", () => {
  const { plan, telemetry } = escalate(900_000);
  assert.equal(telemetry?.fit, true);
  assert.deepEqual(plan.stackedPipeline, [
    { engine: "session-dedup" },
    { engine: "lite" },
    { engine: "ccr" },
    { engine: "headroom" },
  ]);
});

test("further over (live 1,030,337-token case): truncation first, then the next ladder stage", () => {
  const { plan, telemetry } = escalate(1_030_337);
  assert.equal(telemetry?.fit, true);
  assert.deepEqual(telemetry?.stagesApplied, ["lite", "rtk"]);
  const engines = plan.stackedPipeline.map((s) => s.engine);
  assert.deepEqual(engines, ["session-dedup", "lite", "ccr", "headroom", "rtk"]);
  assert.deepEqual(plan.stackedPipeline[1], { engine: "lite" });
  assert.ok(!engines.includes("aggressive") && !engines.includes("ultra"), "no over-escalation");
});

test("explicit operator choices are still never escalated by replace-autotrigger", () => {
  for (const source of ["active-profile", "routing-override", "request-header"] as const) {
    const explicit: DerivedPlan = { ...safeDefault, source };
    const { plan } = resolveAdaptivePlan({
      basePlan: explicit,
      estimatedTokens: 1_030_337,
      modelContextLimit: WINDOW,
      requestMaxTokens: null,
      config: dial,
    });
    assert.equal(plan, explicit, source);
  }
});

test("a Default plan that already carries a lossy step is not treated as the safe Default", () => {
  const lossyDefault: DerivedPlan = { ...safeDefault, stackedPipeline: [{ engine: "lite" }] };
  const { plan } = resolveAdaptivePlan({
    basePlan: lossyDefault,
    estimatedTokens: 1_030_337,
    modelContextLimit: WINDOW,
    requestMaxTokens: null,
    config: dial,
  });
  assert.equal(plan, lossyDefault);
});

test("an explicit ladderOverride stays authoritative: no lite is forced in", () => {
  const { plan, telemetry } = resolveAdaptivePlan({
    basePlan: safeDefault,
    estimatedTokens: 1_030_337,
    modelContextLimit: WINDOW,
    requestMaxTokens: null,
    config: { ...dial, ladderOverride: [{ engine: "rtk", intensity: "standard" }] },
  });
  assert.deepEqual(telemetry?.stagesApplied, ["rtk"]);
  assert.equal(
    plan.stackedPipeline.find((s) => s.engine === "lite")?.config?.compressToolResults,
    false,
    "lite truncation stays off when the operator's ladder excludes lite"
  );
});

test("a lossless Default without lite gets lite once, never twice", () => {
  const noLite: DerivedPlan = {
    mode: "stacked",
    source: "default",
    stackedPipeline: [{ engine: "session-dedup" }, { engine: "headroom" }],
  };
  const { telemetry } = resolveAdaptivePlan({
    basePlan: noLite,
    estimatedTokens: 5_000_000,
    modelContextLimit: WINDOW,
    requestMaxTokens: null,
    config: dial,
  });
  const stages = telemetry?.stagesApplied ?? [];
  assert.equal(stages.filter((e) => e === "lite").length, 1, JSON.stringify(stages));
});
test("an unknown engine prevents automatic escalation of a default pipeline", () => {
  const basePlan = {
    ...safeDefault,
    stackedPipeline: [LOSSLESS_LITE, { engine: "unregistered-engine" }],
  };
  const { plan, telemetry } = resolveAdaptivePlan({
    basePlan,
    estimatedTokens: WINDOW,
    modelContextLimit: WINDOW,
    requestMaxTokens: null,
    config: dial,
    estimate: () => assert.fail("an unrecognized pipeline must not be escalated"),
  });
  assert.equal(plan, basePlan);
  assert.equal(telemetry?.fit, false);
  assert.deepEqual(telemetry?.stagesApplied, []);
});

test("restoring lite truncation preserves intensity and unrelated step options", () => {
  const lite = {
    engine: "lite",
    intensity: "standard",
    config: { compressToolResults: false, keepFormatting: true },
  };
  const { plan, telemetry } = resolveAdaptivePlan({
    basePlan: { ...safeDefault, stackedPipeline: [lite] },
    estimatedTokens: WINDOW,
    modelContextLimit: WINDOW,
    requestMaxTokens: null,
    config: dial,
    estimate: () => 500_000,
  });
  assert.deepEqual(telemetry?.stagesApplied, ["lite"]);
  assert.deepEqual(plan.stackedPipeline, [
    { engine: "lite", intensity: "standard", config: { keepFormatting: true } },
  ]);
  assert.equal(lite.config.compressToolResults, false);
});

test("an override containing only an active engine cannot claim extra savings", () => {
  const { plan, telemetry } = resolveAdaptivePlan({
    basePlan: safeDefault,
    estimatedTokens: WINDOW,
    modelContextLimit: WINDOW,
    requestMaxTokens: null,
    config: { ...dial, ladderOverride: [{ engine: "headroom", intensity: "standard" }] },
    estimate: () => assert.fail("the base engine must not be counted twice"),
  });
  assert.equal(plan, safeDefault);
  assert.deepEqual(telemetry?.stagesApplied, []);
  assert.equal(telemetry?.fit, false);
  assert.equal(telemetry?.headroomAfter, telemetry?.headroomBefore);
});
test("disabled adaptation leaves an overflowing default untouched without telemetry", () => {
  const { plan, telemetry } = resolveAdaptivePlan({
    basePlan: safeDefault,
    estimatedTokens: WINDOW,
    modelContextLimit: WINDOW,
    requestMaxTokens: null,
    config: { ...dial, mode: "off" },
    estimate: () => assert.fail("disabled adaptation must skip estimation"),
  });
  assert.equal(plan, safeDefault);
  assert.equal(telemetry, null);
});
