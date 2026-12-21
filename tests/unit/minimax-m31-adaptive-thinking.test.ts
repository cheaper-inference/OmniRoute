import test from "node:test";
import assert from "node:assert/strict";

import {
  getModelSpec,
  isAdaptiveThinkingOnly,
  normalizeThinkingForModel,
} from "../../src/shared/constants/modelSpecs.ts";
import { normalizeClaudeAdaptiveThinking } from "../../open-sse/services/claudeAdaptiveThinking.ts";
import { sanitizeReasoningEffortForProvider } from "../../open-sse/executors/base/reasoningEffort.ts";
import { FEATURE_FLAG_DEFINITIONS } from "../../src/shared/constants/featureFlagDefinitions.ts";

const M31_MODELS = ["MiniMax-M3.1-Flash", "minimax-m3.1-flash", "minimax/minimax-m3.1-flash"];
const FORCE_FLAG = "MINIMAX_M31_FORCE_ADAPTIVE_THINKING";

function withForceFlag<T>(value: string | undefined, fn: () => T): T {
  const previous = process.env[FORCE_FLAG];
  if (value === undefined) delete process.env[FORCE_FLAG];
  else process.env[FORCE_FLAG] = value;
  try {
    return fn();
  } finally {
    if (previous === undefined) delete process.env[FORCE_FLAG];
    else process.env[FORCE_FLAG] = previous;
  }
}

function sanitizeM31(body: Record<string, unknown>, model: string) {
  return sanitizeReasoningEffortForProvider(body, "minimax", model) as Record<string, unknown>;
}

test("minimax-m3.1-flash modelSpec declares its thinking constraints behind MINIMAX_M31_FORCE_ADAPTIVE_THINKING", () => {
  for (const model of [
    "minimax-m3.1-flash",
    "MiniMax-M3.1-Flash",
    "MiniMaxAI/MiniMax-M3.1-Flash",
  ]) {
    const spec = getModelSpec(model);
    assert.ok(spec, `missing modelSpec for ${model}`);
    assert.equal(spec.adaptiveThinkingOnly, true, model);
    assert.equal(spec.rejectsThinkingDisabled, true, model);
    assert.equal(spec.thinkingConstraintsFlag, FORCE_FLAG, model);
    assert.equal(spec.supportsThinking, true, model);
    assert.equal(spec.supportsVision, true, model);
    assert.equal(spec.supportsVideo, true, model);
    assert.equal(spec.contextWindow, 1_000_000, model);
    withForceFlag(undefined, () =>
      assert.equal(isAdaptiveThinkingOnly(model), false, `${model}: flag off`)
    );
    withForceFlag("true", () =>
      assert.equal(isAdaptiveThinkingOnly(model), true, `${model}: flag on`)
    );
  }
});

test("with MINIMAX_M31_FORCE_ADAPTIVE_THINKING off, MiniMax-M3.1-Flash keeps disabled and manual thinking", () => {
  withForceFlag(undefined, () => {
    for (const model of ["MiniMax-M3.1-Flash", "minimax-m3.1-flash"]) {
      const keptDisabled = normalizeThinkingForModel(
        { model, thinking: { type: "disabled" }, messages: [] },
        model
      );
      assert.deepEqual(keptDisabled.thinking, { type: "disabled" }, model);

      const keptEnabled = normalizeClaudeAdaptiveThinking(
        {
          model,
          thinking: { type: "enabled", budget_tokens: 16384 },
          output_config: { effort: "high" },
        },
        model
      );
      assert.deepEqual(keptEnabled.thinking, { type: "enabled", budget_tokens: 16384 }, model);
      assert.deepEqual(keptEnabled.output_config, { effort: "high" }, model);
    }
  });
});

test("with MINIMAX_M31_FORCE_ADAPTIVE_THINKING on, modelSpecs and claudeAdaptiveThinking normalize disabled/enabled thinking for MiniMax-M3.1-Flash", () => {
  withForceFlag("true", () => {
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
});

test("MINIMAX_M31_FORCE_ADAPTIVE_THINKING is off by default: thinking and low efforts pass through", () => {
  const flag = FEATURE_FLAG_DEFINITIONS.find((definition) => definition.key === FORCE_FLAG);
  assert.equal(flag?.defaultValue, "false");
  withForceFlag(undefined, () => {
    for (const model of M31_MODELS) {
      assert.deepEqual(
        sanitizeM31({ model, thinking: { type: "disabled" } }, model).thinking,
        { type: "disabled" },
        `${model}: disabled stays`
      );
      assert.deepEqual(
        sanitizeM31({ model, thinking: { type: "enabled", budget_tokens: 8192 } }, model).thinking,
        { type: "enabled", budget_tokens: 8192 },
        `${model}: enabled with budget stays`
      );
      for (const effort of ["none", "off", "minimal"]) {
        assert.equal(
          sanitizeM31({ model, reasoning_effort: effort }, model).reasoning_effort,
          effort,
          `${model}: ${effort} stays`
        );
      }
      // The ceiling clamp does not depend on the flag.
      assert.equal(
        sanitizeM31({ model, reasoning_effort: "ultra" }, model).reasoning_effort,
        "max"
      );
    }
  });
});

test("with MINIMAX_M31_FORCE_ADAPTIVE_THINKING on, MiniMax-M3.1-Flash thinking is coerced and the effort floor applies", () => {
  withForceFlag("true", () => {
    for (const model of M31_MODELS) {
      // Coerce enabled/disabled thinking even when reasoning_effort is absent.
      const fromDisabled = sanitizeReasoningEffortForProvider(
        { model, thinking: { type: "disabled" } },
        "minimax",
        model
      ) as Record<string, unknown>;
      assert.deepEqual(
        fromDisabled.thinking,
        { type: "adaptive" },
        `${model}: disabled -> adaptive`
      );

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
});
