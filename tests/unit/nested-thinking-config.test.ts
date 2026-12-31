import assert from "node:assert/strict";
import test from "node:test";

import { stripCloudCodeThinkingConfig } from "../../open-sse/services/cloudCodeThinking.ts";
import {
  clampNestedThinkingBudget,
  collectThinkingConfigs,
  hasActiveClaudeThinking,
  readNestedThinkingBudget,
} from "../../open-sse/utils/thinkingBudget.ts";

test("both envelopes keep their original objects and native budget takes precedence", () => {
  const native = { thinkingBudget: "800" };
  const nested = { thinking_budget: 1200 };
  const body = {
    generationConfig: { thinkingConfig: native },
    request: { generationConfig: { thinkingConfig: nested } },
  };
  const configs = collectThinkingConfigs(body);
  assert.equal(configs.length, 2);
  assert.equal(configs[0], native);
  assert.equal(configs[1], nested);
  assert.equal(readNestedThinkingBudget(body), 800);
  assert.equal(clampNestedThinkingBudget(body, 900), true);
  assert.equal(native.thinkingBudget, "800");
  assert.equal(nested.thinking_budget, 900);
  assert.equal(clampNestedThinkingBudget(body, 900), false);
});

test("incomplete or primitive configuration values do not create budgets", () => {
  for (const value of [null, undefined, false, 1, "enabled", [], {}]) {
    const body = { request: value, generationConfig: { thinkingConfig: value } };
    assert.equal(hasActiveClaudeThinking({ thinking: value }), false);
    assert.deepEqual(collectThinkingConfigs(body), []);
    assert.equal(readNestedThinkingBudget(body), null);
    assert.equal(clampNestedThinkingBudget(body, 100), false);
  }
});

test("Cloud Code filtering removes both budgets only from the copy", () => {
  const body = {
    generationConfig: { thinkingConfig: { thinkingBudget: 800 } },
    request: { generationConfig: { thinkingConfig: { thinking_budget: 1200 } } },
  };
  const filtered = stripCloudCodeThinkingConfig(body);
  assert.equal(readNestedThinkingBudget(filtered), null);
  assert.equal(readNestedThinkingBudget(body), 800);
  assert.equal(readNestedThinkingBudget(body.request), 1200);
});
