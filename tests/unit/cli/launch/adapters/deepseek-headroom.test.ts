import assert from "node:assert/strict";
import test from "node:test";

import { load } from "js-yaml";

import adapter from "../../../../../bin/cli/launch/adapters/deepseek.mjs";
import { fixtureCtx } from "../_helpers/fixtureCtx.mjs";

function patchedModel(contextTokens: number, maxOutputTokens: number) {
  const row = {
    id: "sample/chat",
    kind: "model",
    capabilities: ["tool_calling"],
    contextTokens,
    maxOutputTokens,
  };
  const ctx = fixtureCtx({
    tool: adapter.id,
    viewSpec: adapter.capabilities.modelList.view,
    rows: [row],
  });
  const contents = adapter.plan(ctx).tempFiles[0].contents;
  assert.ok(contents);
  const patch = load(contents) as Array<{
    id: string;
    config: { providers: { omniroute: { models: Record<string, unknown>[] } } };
  }>;
  const provider = patch.find((entry) => entry.id === "llm-pi-ai");
  assert.ok(provider);
  const [model] = provider.config.providers.omniroute.models;
  assert.equal(model.id, row.id);
  assert.equal(model.contextWindow, contextTokens);
  return model;
}

test("DeepSeek includes the output limit only when enough context remains for compaction", () => {
  const reserve = 2 * 65536;
  const output = 8192;
  assert.equal(patchedModel(reserve + output, output).maxTokens, output);
  assert.equal(Object.hasOwn(patchedModel(reserve + output - 1, output), "maxTokens"), false);
});

test("DeepSeek rounds the one-eighth cap down and uses the ID for an unlabeled model", () => {
  const model = patchedModel(200007, 64000);
  assert.equal(model.maxTokens, 25000);
  assert.equal(model.name, "sample/chat");
});
