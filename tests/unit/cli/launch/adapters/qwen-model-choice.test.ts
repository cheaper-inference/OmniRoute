import assert from "node:assert/strict";
import test from "node:test";

import adapter from "../../../../../bin/cli/launch/adapters/qwen.mjs";
import { fixtureCtx } from "../_helpers/fixtureCtx.mjs";

const base = {
  tool: adapter.id,
  viewSpec: adapter.capabilities.modelList.view,
  version: "0.27.2",
};

test("qwen accepts a model supplied only in tool arguments without adding a settings override", () => {
  const args = ["--model=openai/gpt-5.2", "--output-format", "json"];
  const plan = adapter.plan(fixtureCtx({ ...base, model: null, args }));
  assert.deepEqual(plan.argv, ["--auth-type", "openai", ...args]);
  const contents = plan.tempFiles[0].contents;
  assert.ok(contents);
  const settings = JSON.parse(contents);
  assert.equal(Object.hasOwn(settings, "model"), false);
  assert.ok(
    settings.modelProviders.openai.some((row: { id: string }) => row.id === "openai/gpt-5.2")
  );
});

test("qwen warns about a trailing valueless option without printing undefined or losing the model", () => {
  const args = ["-m", "openai/gpt-5.2", "--auth-type"];
  const plan = adapter.plan(fixtureCtx({ ...base, args }));
  assert.deepEqual(plan.argv, args);
  assert.equal(plan.warnings.length, 1);
  assert.match(plan.warnings[0], /^--auth-type\s+was passed by the user/);
  assert.match(plan.warnings[0], /OmniRoute gateway/);
});
