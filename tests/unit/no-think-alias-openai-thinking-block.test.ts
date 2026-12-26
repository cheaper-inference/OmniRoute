import assert from "node:assert/strict";
import { test } from "node:test";

import { openaiToClaudeRequest } from "../../open-sse/translator/request/openai-to-claude.ts";
import { applyNoThinkingAlias } from "../../open-sse/utils/noThinkingAlias.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

const MODEL = "claude-haiku-4-5-20251001";
const QUALIFIED_MODEL = `claude/${MODEL}`;

test.after(resetDbInstance);

function openAIRequest(fields: Record<string, unknown>) {
  return {
    model: `no-think/${QUALIFIED_MODEL}`,
    messages: [{ role: "user", content: "Hello" }],
    reasoning_effort: "high",
    reasoning: { effort: "high" },
    ...fields,
  };
}

const cases = [
  ["with enabled thinking", { thinking: { type: "enabled", budget_tokens: 2048 } }],
  ["with adaptive thinking", { thinking: { type: "adaptive" } }],
  ["without a thinking block", {}],
] as const;

for (const [scenario, fields] of cases) {
  test(`applyNoThinkingAlias suppresses OpenAI reasoning ${scenario}`, () => {
    const body = openAIRequest(fields);

    assert.deepEqual(applyNoThinkingAlias(body, { claudeFormat: false }), {
      applied: true,
      realModel: QUALIFIED_MODEL,
    });
    assert.equal(body.model, QUALIFIED_MODEL);
    assert.equal(body.reasoning_effort, "none");
    assert.equal(Object.hasOwn(body, "reasoning"), false);
    assert.equal(Object.hasOwn(body, "thinking"), false);
  });

  test(`OpenAI to Claude translation sends thinking disabled for a no-think alias ${scenario}`, () => {
    const body = openAIRequest(fields);
    applyNoThinkingAlias(body, { claudeFormat: false });

    const translated = openaiToClaudeRequest(MODEL, body, false, { _provider: "claude" });
    assert.deepEqual(translated.thinking, { type: "disabled" });
  });
}

test("OpenAI to Claude translation sends thinking disabled with other client thinking options", () => {
  const body = openAIRequest({
    enable_thinking: true,
    chat_template_kwargs: { enable_thinking: true },
    thinking_budget: 2048,
  });
  applyNoThinkingAlias(body, { claudeFormat: false });

  const translated = openaiToClaudeRequest(MODEL, body, false, { _provider: "claude" });
  assert.deepEqual(translated.thinking, { type: "disabled" });
});
