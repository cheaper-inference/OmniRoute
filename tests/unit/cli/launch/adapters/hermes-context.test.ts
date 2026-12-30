import assert from "node:assert/strict";
import test from "node:test";

import { load } from "js-yaml";

import adapter from "../../../../../bin/cli/launch/adapters/hermes.mjs";
import { fixtureCtx } from "../_helpers/fixtureCtx.mjs";

function contextFor(contextTokens: number) {
  const view = adapter.capabilities.modelList.view;
  const model = { kind: "model", capabilities: ["tool_calling"] };
  return fixtureCtx({
    tool: adapter.id,
    viewSpec: {
      ...view,
      filter: { ...view.filter, minContextTokens: undefined, requireKnownContext: false },
    },
    rows: [
      { ...model, id: "sample/selected", contextTokens },
      { ...model, id: "sample/unknown" },
    ],
    model: "sample/selected",
  });
}

test("Hermes pins the minimum context without copying it to an unknown sibling", () => {
  const plan = adapter.plan(contextFor(64000));
  const contents = plan.tempFiles.find((file) => file.path === "config.yaml")?.contents;
  assert.ok(contents);
  const config = load(contents) as {
    model: { default: string; context_length: number };
    providers: { omniroute: { models: Record<string, unknown> } };
  };
  assert.equal(config.model.default, "sample/selected");
  assert.equal(config.model.context_length, 64000);
  assert.deepEqual(config.providers.omniroute.models, {
    "sample/selected": { context_length: 64000 },
    "sample/unknown": {},
  });
});

test("Hermes rejects a selected context one token below the minimum even in a relaxed view", () => {
  const ctx = contextFor(63999);
  assert.throws(() => adapter.plan(ctx), { code: "ModelUnsuitable", message: /63999.*64,000/ });
});
