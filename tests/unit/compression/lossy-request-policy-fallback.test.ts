import assert from "node:assert/strict";
import { test } from "node:test";

import type { DerivedPlan } from "../../../open-sse/services/compression/deriveDefaultPlan.ts";
import { applyLossyRequestPolicy } from "../../../open-sse/services/compression/lossyRequestPolicy.ts";

test("reserved headers do not opt a request into a lossy mode without a configured pipeline", () => {
  const plan: DerivedPlan = { mode: "ultra", source: "request-header", stackedPipeline: [] };
  for (const header of ["  ", " OFF ", "Default", " safe "]) {
    assert.deepEqual(
      applyLossyRequestPolicy(plan, header),
      {
        mode: "stacked",
        source: "request-header",
        stackedPipeline: [
          { engine: "session-dedup" },
          { engine: "lite", config: { compressToolResults: false, preserveToolWhitespace: true } },
        ],
      },
      header
    );
  }
});

test("an unresolved profile name cannot opt an active profile into lossy steps", () => {
  const plan: DerivedPlan = {
    mode: "stacked",
    source: "active-profile",
    stackedPipeline: [{ engine: "retired-engine" }, { engine: "session-dedup" }, { engine: "rtk" }],
  };
  const result = applyLossyRequestPolicy(plan, "missing-profile");
  assert.deepEqual(result.stackedPipeline, [{ engine: "session-dedup" }]);
  assert.equal(result.source, "active-profile");
  assert.deepEqual(
    plan.stackedPipeline.map((step) => step.engine),
    ["retired-engine", "session-dedup", "rtk"]
  );
});

test("disabled and non-lossy single modes do not activate a configured fallback", () => {
  for (const mode of ["off", "session-dedup"]) {
    const plan: DerivedPlan = { mode, stackedPipeline: [] };
    assert.deepEqual(applyLossyRequestPolicy(plan, null, [{ engine: "lite" }]), {
      mode,
      stackedPipeline: [],
    });
  }
});
