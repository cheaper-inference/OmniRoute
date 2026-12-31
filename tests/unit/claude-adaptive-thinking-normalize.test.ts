/**
 * Claude adaptive-thinking normalization — `normalizeClaudeAdaptiveThinking`.
 *
 * Claude Opus 4.7+/Fable 5 removed manual extended thinking: `thinking.type:"enabled"` and
 * any `thinking.budget_tokens` return HTTP 400.
 * These tests pin the final guard that collapses any manual thinking that reached the
 * dispatch point to `{type:"adaptive"}`, while leaving non-adaptive-only models and
 * already-adaptive bodies untouched.
 */
import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeClaudeAdaptiveThinking,
  normalizeClaudeDisabledThinkingEffort,
} from "../../open-sse/services/claudeAdaptiveThinking.ts";

test("manual thinking:{type:'enabled', budget_tokens} → adaptive, budget dropped (Opus 4.8)", () => {
  const body = {
    model: "claude-opus-4-8",
    messages: [],
    thinking: { type: "enabled", budget_tokens: 131072 },
  };
  const result = normalizeClaudeAdaptiveThinking(body, "claude-opus-4-8");
  assert.deepEqual(result.thinking, { type: "adaptive" });
});

test("Claude-shaped thinking:{type:'enabled', max_tokens} → adaptive, max_tokens dropped", () => {
  const body = {
    model: "claude-opus-4-7",
    messages: [],
    thinking: { type: "enabled", budget_tokens: 4096, max_tokens: 8000 },
  };
  const result = normalizeClaudeAdaptiveThinking(body, "claude-opus-4-7");
  assert.deepEqual(result.thinking, { type: "adaptive" });
});

test("type:'enabled' with no budget still flips to adaptive (manual mode is gone)", () => {
  const body = { model: "claude-fable-5", messages: [], thinking: { type: "enabled" } };
  const result = normalizeClaudeAdaptiveThinking(body, "claude-fable-5");
  assert.deepEqual(result.thinking, { type: "adaptive" });
});

test("Opus 5 manual thinking is adaptive and drops fixed budgets", () => {
  const body = {
    model: "claude-opus-5",
    messages: [],
    thinking: { type: "enabled", budget_tokens: 64000 },
  };
  const result = normalizeClaudeAdaptiveThinking(body, "claude-opus-5");
  assert.deepEqual(result.thinking, { type: "adaptive" });
});

test("direct Anthropic API providers clamp Opus 5 disabled thinking to high effort", () => {
  for (const provider of ["anthropic", "claude"]) {
    for (const effort of ["xhigh", "max"]) {
      const body = {
        model: "claude-opus-5",
        request_marker: "preserve-me",
        thinking: { type: "disabled" },
        output_config: { effort, format: "compact" },
      };
      const result = normalizeClaudeDisabledThinkingEffort(body, "claude-opus-5", provider);
      assert.equal(result.request_marker, "preserve-me");
      assert.deepEqual(result.thinking, { type: "disabled" });
      assert.deepEqual(result.output_config, { effort: "high", format: "compact" });
    }
  }
});

test("GitHub Copilot and Claude Web do not inherit the Anthropic API effort cap", () => {
  for (const provider of ["github", "claude-web"]) {
    const body = {
      model: "claude-opus-5",
      thinking: { type: "disabled" },
      output_config: { effort: "max" },
    };
    assert.equal(normalizeClaudeDisabledThinkingEffort(body, "claude-opus-5", provider), body);
  }
});

test("direct Anthropic API leaves Opus 5 disabled thinking at high effort untouched", () => {
  const body = {
    model: "claude-opus-5",
    thinking: { type: "disabled" },
    output_config: { effort: "high" },
  };
  assert.equal(normalizeClaudeDisabledThinkingEffort(body, "claude-opus-5", "anthropic"), body);
});

test("thinking:{type:'adaptive'} is returned UNTOUCHED (same reference)", () => {
  const body = { model: "claude-opus-4-8", messages: [], thinking: { type: "adaptive" } };
  const result = normalizeClaudeAdaptiveThinking(body, "claude-opus-4-8");
  assert.equal(result, body, "already-adaptive body must not be reallocated");
});

test("adaptive thinking carrying a stray budget_tokens has it stripped", () => {
  const body = {
    model: "claude-opus-4-8",
    messages: [],
    thinking: { type: "adaptive", budget_tokens: 5 },
  };
  const result = normalizeClaudeAdaptiveThinking(body, "claude-opus-4-8");
  assert.deepEqual(result.thinking, { type: "adaptive" });
});

test("thinking:{type:'disabled'} is left untouched (handled by normalizeThinkingForModel)", () => {
  const body = { model: "claude-opus-4-8", messages: [], thinking: { type: "disabled" } };
  const result = normalizeClaudeAdaptiveThinking(body, "claude-opus-4-8");
  assert.equal(result, body, "disabled is a separate concern; do not touch it here");
});

test("NON-adaptive-only model keeps its manual budget (regression guard for Opus 4.6)", () => {
  const body = {
    model: "claude-opus-4-6",
    messages: [],
    thinking: { type: "enabled", budget_tokens: 96000 },
  };
  const result = normalizeClaudeAdaptiveThinking(body, "claude-opus-4-6");
  assert.equal(result, body, "Opus 4.6 still supports manual extended thinking");
  assert.deepEqual(result.thinking, { type: "enabled", budget_tokens: 96000 });
});

test("body without a thinking object is returned UNTOUCHED (same reference)", () => {
  const body = { model: "claude-opus-4-8", messages: [{ role: "user", content: "hi" }] };
  const result = normalizeClaudeAdaptiveThinking(body, "claude-opus-4-8");
  assert.equal(result, body);
});

test("non-object body / empty model are returned unchanged", () => {
  const body = null as unknown as Record<string, unknown>;
  assert.equal(normalizeClaudeAdaptiveThinking(body, "claude-opus-4-8"), body);
  const ok = { model: "claude-opus-4-8", thinking: { type: "enabled" } };
  assert.equal(normalizeClaudeAdaptiveThinking(ok, ""), ok, "empty model → no-op");
});

test("Bedrock/dated alias still resolves the adaptive-only spec", () => {
  const body = { thinking: { type: "enabled", budget_tokens: 1000 } };
  // BEDROCK_CLAUDE_ALIASES generates `anthropic.claude-opus-4-8` etc.; getModelSpec resolves it.
  const result = normalizeClaudeAdaptiveThinking(body, "anthropic.claude-opus-4-8");
  assert.deepEqual(result.thinking, { type: "adaptive" });
});

test("unrelated fields are preserved when collapsing thinking", () => {
  const body = {
    model: "claude-opus-4-8",
    messages: [{ role: "user", content: "hi" }],
    output_config: { effort: "high" },
    thinking: { type: "enabled", budget_tokens: 32000 },
  };
  const result = normalizeClaudeAdaptiveThinking(body, "claude-opus-4-8") as Record<
    string,
    unknown
  >;
  assert.equal(result.model, "claude-opus-4-8");
  assert.deepEqual(result.messages, [{ role: "user", content: "hi" }]);
  assert.deepEqual(result.output_config, { effort: "high" });
  assert.deepEqual(result.thinking, { type: "adaptive" });
});

// The budget is the client's only level signal: it becomes output_config.effort.
for (const [budget, effort] of [
  [1024, "low"],
  [8192, "medium"],
  [10240, "medium"],
  [31744, "high"],
  [131072, "high"],
] as const) {
  test(`a manual budget of ${budget} becomes effort ${effort} on an adaptive-only model`, () => {
    const body = {
      thinking: { type: "enabled", budget_tokens: budget },
      output_config: { format: "compact" },
    };
    const result = normalizeClaudeAdaptiveThinking(body, "claude-opus-5") as Record<
      string,
      unknown
    >;
    assert.deepEqual(result.thinking, { type: "adaptive" });
    assert.deepEqual(result.output_config, { format: "compact", effort });
    assert.deepEqual(body.output_config, { format: "compact" }, "the input is not written");
  });
}

test("no effort is derived without a positive budget or for a non-Claude model", () => {
  for (const [model, thinking] of [
    ["claude-opus-5", { type: "enabled" }],
    ["claude-opus-5", { type: "enabled", budget_tokens: 0 }],
    ["MiniMax-M3", { type: "enabled", budget_tokens: 8192 }],
  ] as const) {
    const result = normalizeClaudeAdaptiveThinking({ thinking: { ...thinking } }, model);
    assert.equal(Object.hasOwn(result, "output_config"), false, `${model}`);
  }
});
