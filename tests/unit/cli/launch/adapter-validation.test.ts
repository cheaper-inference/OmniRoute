import assert from "node:assert/strict";
import { test } from "node:test";

import { createPlan, defineAdapter } from "../../../../bin/cli/launch/contract.mjs";

test("defineAdapter identifies the first missing field even without an adapter ID", () => {
  for (const [input, reason] of [
    [null, "adapter must be an object"],
    [{}, "contract.major must be 1"],
    [{ contract: { major: 1, minor: 0 } }, "id must be a lowercase manifest id"],
  ] as const) {
    assert.throws(() => Reflect.apply(defineAdapter, undefined, [input]), {
      name: "TypeError",
      message: "defineAdapter(?): " + reason,
    });
  }
});

test("defineAdapter accepts omitted passthrough rules without executing the plan", (t) => {
  const plan = t.mock.fn(() => createPlan("sample"));
  const adapter = defineAdapter({
    id: "sample",
    contract: { major: 1, minor: 0 },
    binaries: ["sample"],
    capabilities: {
      protocol: "openai-chat",
      modelList: { strategy: "inject", view: { name: "sample", filter: {} }, injectLimit: 2 },
      model: "optional",
      install: { commands: { any: ["install sample"] } },
      supportsProfile: false,
      platforms: ["linux"],
      tier: "core",
    },
    plan,
  });

  assert.equal(plan.mock.callCount(), 0);
  assert.equal(adapter.plan, plan);
  assert.equal("passthrough" in adapter.capabilities, false);
  assert.ok(Object.isFrozen(adapter.capabilities));
});
