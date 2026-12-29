import assert from "node:assert/strict";
import test from "node:test";

import adapter from "../../../../../bin/cli/launch/adapters/opencode.mjs";
import { fixtureCtx } from "../_helpers/fixtureCtx.mjs";

function launch(version: string, features: Record<string, boolean> = {}) {
  const ctx = fixtureCtx({
    tool: adapter.id,
    viewSpec: adapter.capabilities.modelList.view,
    version,
    features,
  });
  const plan = adapter.plan(ctx);
  return { argv: plan.argv, config: JSON.parse(plan.env.set.OPENCODE_CONFIG_CONTENT) };
}

test("OpenCode uses v1 for an unknown version or an explicit v2 opt-out", () => {
  for (const { argv, config } of [launch("vunknown"), launch("2.3.0", { v2: false })]) {
    assert.ok(config.provider.omniroute);
    assert.equal(config.providers, undefined);
    assert.deepEqual(argv, ["--model", config.model]);
  }
});

test("OpenCode infers v2 from the version and honors an explicit v2 feature on older builds", () => {
  for (const { argv, config } of [launch("OpenCode v2.3.0"), launch("1.18.30", { v2: true })]) {
    assert.ok(config.providers.omniroute);
    assert.equal(config.provider, undefined);
    assert.equal(config.agents.title.model, config.model);
    assert.deepEqual(argv, ["--standalone"]);
  }
});
