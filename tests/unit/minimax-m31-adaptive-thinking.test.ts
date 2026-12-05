import test from "node:test";
import assert from "node:assert/strict";

import {
  getModelSpec,
  isAdaptiveThinkingOnly,
  normalizeThinkingForModel,
} from "../../src/shared/constants/modelSpecs.ts";
import { normalizeClaudeAdaptiveThinking } from "../../open-sse/services/claudeAdaptiveThinking.ts";
import { sanitizeReasoningEffortForProvider } from "../../open-sse/executors/base/reasoningEffort.ts";

const M31_MODELS = ["MiniMax-M3.1-Flash", "minimax-m3.1-flash", "minimax/minimax-m3.1-flash"];

test("minimax-m3.1-flash modelSpec declares adaptiveThinkingOnly and rejectsThinkingDisabled", () => {
  for (const model of [
    "minimax-m3.1-flash",
    "MiniMax-M3.1-Flash",
    "MiniMaxAI/MiniMax-M3.1-Flash",
  ]) {
    const spec = getModelSpec(model);
    assert.ok(spec, `missing modelSpec for ${model}`);
    assert.equal(spec.adaptiveThinkingOnly, true, model);
    assert.equal(spec.rejectsThinkingDisabled, true, model);
    assert.equal(spec.supportsThinking, true, model);
    assert.equal(spec.supportsVision, true, model);
    assert.equal(spec.supportsVideo, true, model);
    assert.equal(spec.contextWindow, 1_000_000, model);
    assert.equal(isAdaptiveThinkingOnly(model), true, model);
  }
});

test("modelSpecs and claudeAdaptiveThinking normalize disabled/enabled thinking for MiniMax-M3.1-Flash", () => {
  for (const model of ["MiniMax-M3.1-Flash", "minimax-m3.1-flash"]) {
    const droppedDisabled = normalizeThinkingForModel(
      { model, thinking: { type: "disabled" }, messages: [] },
      model
    );
    assert.equal(Object.hasOwn(droppedDisabled, "thinking"), false, model);

    const collapsedEnabled = normalizeClaudeAdaptiveThinking(
      {
        model,
        thinking: { type: "enabled", budget_tokens: 16384 },
        output_config: { effort: "high" },
      },
      model
    );
    assert.deepEqual(collapsedEnabled.thinking, { type: "adaptive" }, model);
    assert.deepEqual(collapsedEnabled.output_config, { effort: "high" }, model);
  }
});

test("sanitizeReasoningEffortForProvider coerces MiniMax-M3.1-Flash thinking and effort floor/ceiling", () => {
  for (const model of M31_MODELS) {
    // Coerce enabled/disabled thinking even when reasoning_effort is absent.
    const fromDisabled = sanitizeReasoningEffortForProvider(
      { model, thinking: { type: "disabled" } },
      "minimax",
      model
    ) as Record<string, unknown>;
    assert.deepEqual(fromDisabled.thinking, { type: "adaptive" }, `${model}: disabled -> adaptive`);

    const fromEnabled = sanitizeReasoningEffortForProvider(
      { model, thinking: { type: "enabled", budget_tokens: 8192, max_tokens: 4096 } },
      "minimax",
      model
    ) as Record<string, unknown>;
    assert.deepEqual(fromEnabled.thinking, { type: "adaptive" }, `${model}: enabled -> adaptive`);

    // Clamp unsupported off/none/minimal effort to low (minimum supported effort).
    for (const effort of ["none", "off", "minimal"]) {
      const clamped = sanitizeReasoningEffortForProvider(
        { model, reasoning_effort: effort, thinking: { type: "disabled" } },
        "minimax",
        model
      ) as Record<string, unknown>;
      assert.equal(clamped.reasoning_effort, "low", `${model}: ${effort} -> low`);
      assert.deepEqual(clamped.thinking, { type: "adaptive" }, `${model}: ${effort} thinking`);
    }

    // Preserve camelCase reasoningEffort folding across pass-through and clamping.
    const camelPass = sanitizeReasoningEffortForProvider(
      { model, reasoningEffort: "high" },
      "minimax",
      model
    ) as Record<string, unknown>;
    assert.equal(camelPass.reasoning_effort, "high", `${model}: camelCase high`);
    assert.equal(Object.hasOwn(camelPass, "reasoningEffort"), false);

    // Keep low..max and clamp ultra -> max.
    for (const effort of ["low", "medium", "high", "xhigh", "max"]) {
      const kept = sanitizeReasoningEffortForProvider(
        { model, reasoning_effort: effort },
        "minimax",
        model
      ) as Record<string, unknown>;
      assert.equal(kept.reasoning_effort, effort, `${model}: keep ${effort}`);
    }
    const clampedMax = sanitizeReasoningEffortForProvider(
      { model, reasoning_effort: "ultra" },
      "minimax",
      model
    ) as Record<string, unknown>;
    assert.equal(clampedMax.reasoning_effort, "max", `${model}: ultra -> max`);
  }
});
