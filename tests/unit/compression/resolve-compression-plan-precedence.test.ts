import assert from "node:assert/strict";
import test from "node:test";

import { resolveCompressionPlan } from "@omniroute/open-sse/services/compression/resolveCompressionPlan.ts";

const context = { comboId: "route", combos: { profile: [{ engine: "rtk" }] } };
const config = { activeComboId: "profile", comboOverrides: { route: "stacked" } };

test("a stacked route override selects its own ordered pipeline ahead of the active profile", () => {
  const stackedPipeline = [{ engine: "lite" }, { engine: "caveman", intensity: "full" }];
  const plan = resolveCompressionPlan({ ...config, stackedPipeline }, context);
  assert.deepEqual(plan, {
    mode: "stacked",
    stackedPipeline: [{ engine: "lite" }, { engine: "caveman", intensity: "full" }],
  });
  assert.deepEqual(resolveCompressionPlan(config, context), {
    mode: "stacked",
    stackedPipeline: [],
  });
});

test("disabling compression takes precedence over both a route override and an active profile", () => {
  assert.deepEqual(
    resolveCompressionPlan(
      { ...config, enabled: false, stackedPipeline: [{ engine: "lite" }] },
      context
    ),
    { mode: "off", stackedPipeline: [] }
  );
});

test("missing route and profile matches fall back to enabled engines or off", () => {
  const unmatched = { comboId: "other", combos: {} };
  assert.deepEqual(
    resolveCompressionPlan({ ...config, engines: { lite: { enabled: true } } }, unmatched),
    { mode: "lite", stackedPipeline: [] }
  );
  assert.deepEqual(resolveCompressionPlan(config, unmatched), { mode: "off", stackedPipeline: [] });
});
