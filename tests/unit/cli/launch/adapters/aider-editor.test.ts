import assert from "node:assert/strict";
import test from "node:test";

import adapter from "../../../../../bin/cli/launch/adapters/aider.mjs";
import { fixtureCtx } from "../_helpers/fixtureCtx.mjs";

function planWith(args: string[]) {
  return adapter.plan(
    fixtureCtx({ tool: adapter.id, viewSpec: adapter.capabilities.modelList.view, args })
  );
}

test("aider keeps a pinned editor while the weak model follows the user's main model", () => {
  const args = ["--model=openai/main", "--editor-model", "openai/editor"];
  const plan = planWith(args);
  assert.deepEqual(plan.argv.slice(2, 4), ["--weak-model", "openai/main"]);
  assert.deepEqual(plan.argv.slice(-args.length), args);
  assert.equal(plan.argv.filter((arg: string) => arg === "--editor-model").length, 1);
  assert.deepEqual(plan.warnings, []);
});

test("aider warns for a trailing --model without a value and keeps the selected model for both helpers", () => {
  const ctx = fixtureCtx({
    tool: adapter.id,
    viewSpec: adapter.capabilities.modelList.view,
    args: ["--model"],
  });
  assert.ok(ctx.model);
  const selected = "openai/" + ctx.model.id;
  const plan = adapter.plan(ctx);
  assert.deepEqual(plan.argv.slice(2, 6), ["--weak-model", selected, "--editor-model", selected]);
  assert.equal(plan.argv.at(-1), "--model");
  assert.equal(plan.warnings.length, 1);
  assert.match(plan.warnings[0], /--model .*has no "openai\/" prefix/);
});
