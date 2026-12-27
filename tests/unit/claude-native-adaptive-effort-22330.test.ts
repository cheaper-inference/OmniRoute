import test from "node:test";
import assert from "node:assert/strict";

import { applyClaudeEffortVariant } from "../../open-sse/handlers/chatCore/claudeEffortVariant.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

test("native adaptive Claude requests carry the suffix effort in output_config", () => {
  for (const [provider, model, base, effort] of [
    ["claude", "claude-opus-5-5-medium", "claude-opus-5-5", "medium"],
    ["anthropic", "claude-opus-5-5-xhigh", "claude-opus-5-5", "xhigh"],
  ] as const) {
    const body: Record<string, unknown> = {
      model,
      thinking: { type: "adaptive" },
      output_config: { format: { type: "json_schema" } },
      messages: [],
    };
    const result = applyClaudeEffortVariant({
      provider,
      effectiveModel: model,
      body,
      sourceFormat: FORMATS.CLAUDE,
    });
    assert.equal(result.effectiveModel, base);
    assert.equal(body.model, base);
    assert.deepEqual(body.thinking, { type: "adaptive" });
    assert.deepEqual(body.output_config, {
      format: { type: "json_schema" },
      effort,
    });
    assert.equal(body.reasoning_effort, undefined);
  }
});

test("native adaptive requests keep explicit effort and skip non-adaptive thinking", () => {
  const explicitOutput: Record<string, unknown> = {
    model: "claude-opus-5-5-medium",
    thinking: { type: "adaptive" },
    output_config: { effort: "low" },
    messages: [],
  };
  applyClaudeEffortVariant({
    provider: "claude",
    effectiveModel: String(explicitOutput.model),
    body: explicitOutput,
    sourceFormat: FORMATS.CLAUDE,
  });
  assert.equal((explicitOutput.output_config as Record<string, unknown>).effort, "low");

  const explicitReasoning: Record<string, unknown> = {
    model: "claude-opus-5-5-medium",
    thinking: { type: "adaptive" },
    reasoning_effort: "high",
    messages: [],
  };
  applyClaudeEffortVariant({
    provider: "claude",
    effectiveModel: String(explicitReasoning.model),
    body: explicitReasoning,
    sourceFormat: FORMATS.CLAUDE,
  });
  assert.equal(explicitReasoning.output_config, undefined);

  for (const thinking of [{ type: "enabled", budget_tokens: 1000 }, { type: "disabled" }]) {
    const body: Record<string, unknown> = {
      model: "claude-opus-5-5-medium",
      thinking,
      messages: [],
    };
    applyClaudeEffortVariant({
      provider: "claude",
      effectiveModel: String(body.model),
      body,
      sourceFormat: FORMATS.CLAUDE,
    });
    assert.equal(body.output_config, undefined);
  }
});

test("native adaptive requests skip efforts unsupported by the resolved model", () => {
  for (const model of ["claude-opus-4-5-max", "claude-sonnet-4-6-xhigh"]) {
    const body: Record<string, unknown> = {
      model,
      thinking: { type: "adaptive" },
      messages: [],
    };
    const result = applyClaudeEffortVariant({
      provider: "claude",
      effectiveModel: model,
      body,
      sourceFormat: FORMATS.CLAUDE,
    });
    assert.notEqual(result.effectiveModel, model);
    assert.equal(body.output_config, undefined, model);
  }
});

test("non-native source formats keep the reasoning_effort carrier", () => {
  const body: Record<string, unknown> = {
    model: "claude-opus-5-5-medium",
    thinking: { type: "adaptive" },
    messages: [],
  };
  applyClaudeEffortVariant({
    provider: "claude",
    effectiveModel: "claude-opus-5-5-medium",
    body,
    sourceFormat: FORMATS.OPENAI,
  });
  assert.equal(body.reasoning_effort, "medium");
  assert.equal(body.output_config, undefined);
});

test("a blank reasoning_effort does not hide an explicit output_config.effort", () => {
  const body: Record<string, unknown> = {
    model: "claude-opus-5-5-medium",
    thinking: { type: "adaptive" },
    reasoning_effort: "",
    output_config: { effort: "low" },
    messages: [],
  };
  applyClaudeEffortVariant({
    provider: "claude",
    effectiveModel: String(body.model),
    body,
    sourceFormat: FORMATS.CLAUDE,
  });
  assert.equal(body.model, "claude-opus-5-5");
  assert.deepEqual(body.output_config, { effort: "low" });
});

test("a provider entry without effort metadata defers to the Claude catalog", () => {
  // Vertex lists claude-sonnet-4-6 without effort metadata; the Claude catalog marks it without xhigh.
  const unsupported: Record<string, unknown> = {
    model: "claude-sonnet-4-6-xhigh",
    thinking: { type: "adaptive" },
    messages: [],
  };
  applyClaudeEffortVariant({
    provider: "vertex",
    effectiveModel: String(unsupported.model),
    body: unsupported,
    sourceFormat: FORMATS.CLAUDE,
  });
  assert.equal(unsupported.model, "claude-sonnet-4-6");
  assert.equal(unsupported.output_config, undefined);

  const supported: Record<string, unknown> = {
    model: "claude-sonnet-4-6-high",
    thinking: { type: "adaptive" },
    messages: [],
  };
  applyClaudeEffortVariant({
    provider: "vertex",
    effectiveModel: String(supported.model),
    body: supported,
    sourceFormat: FORMATS.CLAUDE,
  });
  assert.equal(supported.model, "claude-sonnet-4-6");
  assert.deepEqual(supported.output_config, { effort: "high" });
});
