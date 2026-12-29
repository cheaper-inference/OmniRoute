import assert from "node:assert/strict";
import test from "node:test";

import {
  isCodexUltrafastModel,
  scopeCodexServiceTierDefault,
} from "../../open-sse/config/codexServiceTierModels.ts";

test("Ultrafast resolves both reasoning selector forms on qualified Sol model IDs", () => {
  for (const model of ["codex/gpt-6.2-sol-high", "  team/codex/GPT-6.2-SOL (MAX)  "]) {
    assert.equal(isCodexUltrafastModel(model), true);
    assert.equal(scopeCodexServiceTierDefault("ultrafast", model), "ultrafast");
  }
});

test("unsupported models and malformed selectors lose only the Ultrafast default", () => {
  for (const model of ["codex/gpt-6.2-astra-high", "gpt-6.2-sol-extra", "gpt-6.2-sol/", null, 42]) {
    assert.equal(scopeCodexServiceTierDefault("ultrafast", model), undefined);
    assert.equal(scopeCodexServiceTierDefault("priority", model), "priority");
  }
});
