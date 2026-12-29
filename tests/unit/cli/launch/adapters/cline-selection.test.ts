import assert from "node:assert/strict";
import test from "node:test";

import adapter from "../../../../../bin/cli/launch/adapters/cline.mjs";
import type { LaunchPlan } from "../../../../../bin/cli/launch/contract.d.ts";
import { fixtureCtx } from "../_helpers/fixtureCtx.mjs";

const favorite = "sample/zeta";
const other = "sample/alpha";

function selection(model: string | null) {
  const ctx = fixtureCtx({
    tool: adapter.id,
    viewSpec: adapter.capabilities.modelList.view,
    version: "3.0.74",
    rows: [
      { id: other, label: "Alpha", kind: "model", capabilities: ["tool_calling"] },
      { id: favorite, kind: "model", capabilities: ["tool_calling"] },
    ],
    prefs: { favorites: [favorite] },
    model,
  });
  assert.equal(ctx.view.rows[0].id, favorite);
  const plan: LaunchPlan = adapter.plan(ctx);
  const contents = plan.tempFiles.find((file) => file.path === "settings/models.json")?.contents;
  assert.ok(contents);
  const { provider, models } = JSON.parse(contents).providers.omniroute;
  return { argv: plan.argv, defaultModelId: provider.defaultModelId, models };
}

test("Cline defaults to the first view row even when the serialized model map sorts it last", () => {
  const { argv, defaultModelId, models } = selection(null);
  assert.deepEqual(Object.keys(models), [other, favorite]);
  assert.equal(models[favorite].name, favorite);
  assert.equal(models[other].name, "Alpha");
  assert.equal(defaultModelId, favorite);
  assert.deepEqual(argv, ["-P", "omniroute", "-m", favorite]);
});

test("Cline uses an explicit choice ahead of the favorite in both settings and arguments", () => {
  const { argv, defaultModelId } = selection(other);
  assert.equal(defaultModelId, other);
  assert.deepEqual(argv, ["-P", "omniroute", "-m", other]);
});
