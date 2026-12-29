import assert from "node:assert/strict";
import test from "node:test";

import { openaiToClaudeResponse } from "../../open-sse/translator/response/openai-to-claude.ts";

type Usage = { input_tokens: number; output_tokens: number; cache_read_input_tokens?: number };

// A trailing usage-only chunk, the way an OpenAI-format upstream reports a prompt-cache hit.
function usageAfter(usage: Record<string, unknown>): Usage | undefined {
  const state: Record<string, unknown> & { toolCalls: Map<number, unknown>; usage?: Usage } = {
    toolCalls: new Map(),
  };
  openaiToClaudeResponse({ id: "c1", model: "m", choices: [], usage }, state);
  return state.usage;
}

test("a flat usage.cached_tokens is read as the cache hit (Moonshot / Kimi style)", () => {
  const usage = usageAfter({ prompt_tokens: 100, completion_tokens: 5, cached_tokens: 40 });
  assert.equal(usage?.cache_read_input_tokens, 40);
  assert.equal(usage?.input_tokens, 60);
});

test("prompt_tokens_details.cached_tokens still wins over the flat field", () => {
  const usage = usageAfter({
    prompt_tokens: 100,
    completion_tokens: 5,
    cached_tokens: 10,
    prompt_tokens_details: { cached_tokens: 40 },
  });
  assert.equal(usage?.cache_read_input_tokens, 40);
  assert.equal(usage?.input_tokens, 60);
});

test("a flat cached_tokens of 0 reports no cache hit; a missing field reports none", () => {
  const zero = usageAfter({ prompt_tokens: 100, completion_tokens: 5, cached_tokens: 0 });
  assert.equal(zero?.cache_read_input_tokens, 0);
  assert.equal(zero?.input_tokens, 100);
  const missing = usageAfter({ prompt_tokens: 100, completion_tokens: 5 });
  assert.equal(missing?.cache_read_input_tokens, undefined);
  assert.equal(missing?.input_tokens, 100);
});
