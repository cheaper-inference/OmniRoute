import assert from "node:assert/strict";
import test from "node:test";

import adapter from "../../../../../bin/cli/launch/adapters/crush.mjs";
import type { LaunchPlan } from "../../../../../bin/cli/launch/contract.d.ts";
import { fixtureCtx } from "../_helpers/fixtureCtx.mjs";

test("Crush defaults both model roles to the first eligible favorite when no model is selected", () => {
  const base = { kind: "model", capabilities: ["tool_calling"] };
  const ctx = fixtureCtx({
    tool: adapter.id,
    viewSpec: adapter.capabilities.modelList.view,
    model: null,
    rows: [
      { ...base, id: "sample/first", contextTokens: 64000 },
      { ...base, id: "sample/unknown" },
      { ...base, id: "sample/preferred", contextTokens: 128000 },
    ],
    prefs: { favorites: ["sample/unknown", "sample/preferred"] },
  });
  assert.equal(ctx.model, undefined);

  const plan: LaunchPlan = adapter.plan(ctx);
  const contents = plan.tempFiles.find((file) => file.path === "data/crush.json")?.contents;
  assert.ok(contents);
  const config = JSON.parse(contents);
  assert.deepEqual(
    config.providers.omniroute.models.map((row: { id: string }) => row.id),
    ["sample/preferred", "sample/first"]
  );
  const expected = { provider: "omniroute", model: "sample/preferred" };
  assert.deepEqual(config.models.large, expected);
  assert.deepEqual(config.models.small, expected);
});
