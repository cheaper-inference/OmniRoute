import test from "node:test";
import assert from "node:assert/strict";

const { buildComboTestRequestBody } = await import("../../src/lib/combos/testHealth.ts");

test("combo test helper gives Muse Ember probes minimal reasoning and headroom", () => {
  const body = buildComboTestRequestBody("kenari/muse-ember-1-1:free", false, { stream: true });
  assert.equal(body.reasoning_effort, "minimal");
  assert.equal(body.max_tokens, 1024);
});

test("combo test helper keeps an explicit larger Ember cap", () => {
  const body = buildComboTestRequestBody("muse-ember-1-1:free", false, { maxTokens: 2048 });
  assert.equal(body.reasoning_effort, "minimal");
  assert.equal(body.max_tokens, 2048);
});

test("combo test helper leaves non-Ember models unchanged", () => {
  const body = buildComboTestRequestBody("openrouter/openai/gpt-5.4");
  assert.equal("reasoning_effort" in body, false);
  assert.equal(body.max_tokens, 64);
});
