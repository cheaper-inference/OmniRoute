import assert from "node:assert/strict";
import test from "node:test";

import { getAdaptiveTargetSummary } from "../../../src/app/(dashboard)/dashboard/context/settings/adaptiveTargetLabel.ts";

const config = {
  mode: "floor",
  policy: "reserve-output",
  outputReserve: 4096,
  safetyMargin: 1024,
  pct: 0.75,
  absoluteBudget: 6000,
} as const;

test("disabled budgets omit target and policy even with configured values", () => {
  assert.deepEqual(getAdaptiveTargetSummary({ ...config, mode: "off" }, 8192), { enabled: false });
});

test("exhausted output reserves still describe an enabled budget with a zero target", () => {
  assert.deepEqual(getAdaptiveTargetSummary(config, 4096), {
    enabled: true,
    mode: "floor",
    policy: "reserve-output",
    target: 0,
    contextLimit: 4096,
  });
});

test("the summary reports the selected policy separately from the representative window", () => {
  const mode = "replace-autotrigger";
  for (const [policy, target] of [
    ["absolute", 6000],
    ["percentage", 6144],
    ["reserve-output", 3073],
  ] as const) {
    assert.deepEqual(getAdaptiveTargetSummary({ ...config, mode, policy }, 8193), {
      enabled: true,
      mode,
      policy,
      target,
      contextLimit: 8193,
    });
  }
});
