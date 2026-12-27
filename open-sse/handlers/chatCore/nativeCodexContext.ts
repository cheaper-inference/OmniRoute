import { CONTEXT_POLICY_UNAVAILABLE_CODE } from "../../config/constants.ts";
import { applyCodexInputFallback } from "../../executors/codex/inputFallback.ts";
import { markLocalContextOverflow, markLocalPolicyFailure } from "../../utils/noReplayResponse.ts";
import { createErrorResult } from "../../utils/error.ts";
import {
  readNativeCodexContextPolicy,
  shouldSkipNativeCodexReactiveCompaction,
} from "./nativeCodexCompaction.ts";
import { estimateFinalInputTokenBreakdownAsync } from "./contextEstimation.ts";
import { enforceFinalOutputTokenBudget } from "./finalOutputBudget.ts";
import {
  getExplicitModelOutputCap,
  getOperatorContextLimits,
} from "../../services/modelCapabilities.ts";
import { resolveCodexModelSelection } from "../../executors/codex/reasoningPolicy.ts";
import { toPositiveInteger } from "../../services/reasoningTokenBuffer.ts";
import {
  currentCodexComboNames,
  currentCodexComboPolicy,
} from "../../services/combo/nativeCodexContext.ts";
import { getContextCombo } from "./comboContextCache.ts";

export function resolveNativeCodexContextPolicy(
  nativeCodexPassthrough: boolean,
  eligibleNativeTurn: boolean,
  isFlagEnabled: (key: string) => boolean
) {
  if (eligibleNativeTurn) {
    return currentCodexComboPolicy() ?? readNativeCodexContextPolicy(isFlagEnabled);
  }
  return {
    skipReactiveCompaction: shouldSkipNativeCodexReactiveCompaction(
      nativeCodexPassthrough,
      isFlagEnabled
    ),
    transparent: false,
  };
}

/** Keep other envelopes from masking Responses input, including on worker timeout. */
export function nativeCodexBodyForEstimate(body: Record<string, unknown>) {
  const copy = { ...body };
  applyCodexInputFallback(copy);
  const { input, tools, system, instructions } = copy;
  return {
    input: Array.isArray(input) ? input : input == null ? [] : [input],
    tools,
    system,
    instructions,
  };
}

/** Only explicit ceilings apply. Missing policy is different from an unreadable policy. */
export async function readNativeCodexContextLimits(
  model: string,
  modelInfo: Record<string, unknown>,
  environmentWindow: number | null,
  comboName: string | null
) {
  let contextWindow = environmentWindow ?? Infinity;
  let maxInputTokens = Infinity;
  // A legacy selector can have an override of its own as well as one on the wire id.
  const { baseModel } = resolveCodexModelSelection(model, modelInfo);
  const ids = new Set([model, baseModel]);
  if (typeof modelInfo.codexEffortSelector === "string") ids.add(modelInfo.codexEffortSelector);
  for (const id of ids) {
    const limits = getOperatorContextLimits({ provider: "codex", model: id });
    contextWindow = Math.min(contextWindow, limits.contextWindow ?? Infinity);
    maxInputTokens = Math.min(maxInputTokens, limits.maxInputTokens ?? Infinity);
  }
  const combos = new Set(currentCodexComboNames());
  if (comboName !== null) combos.add(comboName);
  for (const name of combos) {
    const combo = name ? await getContextCombo(name) : null;
    if (!combo) throw new Error("Missing combo context policy");
    if (combo.context_length != null) {
      const window = toPositiveInteger(combo.context_length);
      if (window === null) throw new Error("Invalid combo context limit");
      contextWindow = Math.min(contextWindow, window);
    }
  }
  return {
    contextWindow: Number.isFinite(contextWindow) ? contextWindow : null,
    maxInputTokens: Number.isFinite(maxInputTokens) ? maxInputTokens : null,
  };
}

export function contextPolicyUnavailable() {
  const failure = createErrorResult(
    503,
    "Unable to load context limits. Retry later.",
    null,
    CONTEXT_POLICY_UNAVAILABLE_CODE
  );
  markLocalPolicyFailure(failure.response);
  return failure;
}

export function contextOverflowResult(message: string, transparent: boolean) {
  const failure = createErrorResult(
    400,
    message,
    null,
    "context_length_exceeded",
    "invalid_request_error"
  );
  if (transparent) markLocalContextOverflow(failure.response);
  return failure;
}

type PolicyFailure = ReturnType<typeof createErrorResult>;
// Only failures raised here may bypass the ordinary upstream exception classifier.
const admissionFailures = new WeakMap<object, PolicyFailure>();
export function preparedContextFailure(error: unknown) {
  return admissionFailures.get(error as object);
}

function rejectPreparedBody(failure: PolicyFailure): never {
  const error = new Error(failure.error);
  admissionFailures.set(error, failure);
  throw error;
}

export type NativeCodexAdmission = {
  model: string;
  modelInfo: Record<string, unknown>;
  contextWindow: number | null;
  maxInputTokens: number | null;
  targetFormat: string;
};

/** Payload rules and global prompts run after initial admission. Recheck the actual
 * request on each dispatch, retaining the original ceilings when the wire id changes. */
export async function admitPreparedNativeCodexBody(
  body: Record<string, unknown>,
  policy: NativeCodexAdmission
) {
  const model = typeof body.model === "string" && body.model ? body.model : policy.model;
  let { contextWindow, maxInputTokens } = policy;
  if (model !== policy.model) {
    try {
      const wire = await readNativeCodexContextLimits(model, policy.modelInfo, contextWindow, null);
      contextWindow = wire.contextWindow;
      if (wire.maxInputTokens !== null)
        maxInputTokens = Math.min(maxInputTokens ?? Infinity, wire.maxInputTokens);
    } catch {
      rejectPreparedBody(contextPolicyUnavailable());
    }
  }
  if (contextWindow === null && maxInputTokens === null && model === policy.model) return body;
  const measured = await estimateFinalInputTokenBreakdownAsync(
    nativeCodexBodyForEstimate(body),
    policy.targetFormat
  );
  const budget = enforceFinalOutputTokenBudget({
    body,
    finalEstimatedInputTokens: measured.total,
    finalContextLimit: contextWindow,
    contextWindowChecksDisabled: false,
    modelOutputCap: getExplicitModelOutputCap({ provider: "codex", model }),
    effectiveInputCap: maxInputTokens,
    provider: "codex",
    effectiveModel: model,
    sourceFormat: policy.targetFormat,
    targetFormat: policy.targetFormat,
  });
  if (budget.ok === false) {
    rejectPreparedBody(contextOverflowResult(budget.message, true));
  }
  return budget.body;
}
