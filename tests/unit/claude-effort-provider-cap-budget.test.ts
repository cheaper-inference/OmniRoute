import test from "node:test";
import assert from "node:assert/strict";
import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { openaiToClaudeRequest } from "../../open-sse/translator/request/openai-to-claude.ts";

test.after(() => resetDbInstance());

const PROVIDER_CAP = 65536;

function translate(model: string, effort: string, maxTokens?: number) {
  const body = {
    messages: [{ role: "user", content: "hi" }],
    reasoning_effort: effort,
    ...(maxTokens === undefined ? {} : { max_tokens: maxTokens }),
  };
  const out = openaiToClaudeRequest(model, body, false, { _provider: "anthropic" }) as {
    max_tokens: number;
    thinking: { budget_tokens: number };
  };
  return { max: out.max_tokens, budget: out.thinking.budget_tokens };
}

for (const model of ["claude-sonnet-4-6", "claude-opus-4-6", "claude-haiku-4-5"]) {
  for (const maxTokens of [undefined, 64000]) {
    test(`${model}: a higher effort thinks more, max_tokens ${maxTokens ?? "not set"}`, () => {
      const low = translate(model, "low", maxTokens);
      const medium = translate(model, "medium", maxTokens);
      const high = translate(model, "high", maxTokens);
      assert.ok(low.budget < medium.budget, `low ${low.budget}, medium ${medium.budget}`);
      assert.ok(medium.budget < high.budget, `medium ${medium.budget}, high ${high.budget}`);
      assert.equal(medium.budget, 10240);
      for (const { max, budget } of [low, medium, high]) {
        assert.ok(max <= PROVIDER_CAP, `max_tokens ${max} is above the provider cap`);
        assert.ok(max - budget >= 8192, `only ${max - budget} tokens stay for the answer`);
      }
    });
  }
}

test("a small caller limit keeps its answer room on top of the budget", () => {
  assert.deepEqual(translate("claude-sonnet-4-6", "medium", 8000), { max: 18240, budget: 10240 });
});

for (const model of ["claude-haiku-4-5-20251001", "claude-sonnet-4-5-20250929"]) {
  test(`${model}: its own 64000 cap is below the provider cap, so its budgets stay as they were`, () => {
    assert.deepEqual(translate(model, "medium"), { max: 64000, budget: 10240 });
    assert.deepEqual(translate(model, "high"), { max: 64000, budget: 62976 });
  });
}
