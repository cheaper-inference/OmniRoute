import {
  codeBuddyProviderFamilyIds,
  isCodeBuddyProviderFamily,
} from "../../config/providerErrorRules.ts";
import { recordComboRequest } from "../comboMetrics.ts";
import { classifyComboOutcome } from "./comboErrorAggregation.ts";
import { toRecordedTarget } from "./comboPredicates.ts";
import type { AttemptLoopDeps, AttemptLoopState, ExecuteTargetResult } from "./attemptLoopTypes.ts";

export interface CodeBuddyRestrictionStopInput {
  state: AttemptLoopState;
  deps: AttemptLoopDeps;
  index: number;
  modelStr: string;
  result: Response;
  errorText: string;
  code?: string;
}

/**
 * #22504: an explicit CodeBuddy account restriction (11140) takes every CodeBuddy target out of
 * the rest of the request, set retries included, so the combo never walks into the sibling
 * CodeBuddy accounts. Targets on other providers still run, in this set and in a set retry,
 * wherever they sit in the combo. Only a combo with no target outside the CodeBuddy family
 * returns the upstream error as it came.
 */
export function stopCodeBuddyTargetsAfterRestriction(
  input: CodeBuddyRestrictionStopInput
): ExecuteTargetResult {
  const { state, deps, index, modelStr, result, errorText } = input;
  const durable = (state.durableExhaustedProviders ??= new Set());
  for (const id of codeBuddyProviderFamilyIds()) {
    state.exhaustedProviders.add(id);
    durable.add(id);
  }
  recordComboRequest(deps.combo.name, modelStr, {
    success: false,
    latencyMs: Date.now() - deps.startTime,
    fallbackCount: state.fallbackCount,
    strategy: deps.strategy,
    target: toRecordedTarget(state.orderedTargets[index]),
  });
  state.recordedAttempts++;
  // The whole combo, not only the targets after this one: a target on another provider that
  // already failed in this set still gets the set retry.
  const otherProviderInCombo = state.orderedTargets.some(
    (candidate) => !isCodeBuddyProviderFamily(candidate.provider)
  );
  if (!otherProviderInCombo) {
    deps.log.warn(
      "COMBO",
      `Explicit account restriction from ${modelStr} (${result.status}) — the combo has no target on another provider, returning the upstream error`
    );
    return { ok: false, response: result };
  }
  deps.log.warn(
    "COMBO",
    `Explicit account restriction from ${modelStr} (${result.status}) — skipping the CodeBuddy targets, trying the other providers`
  );
  state.lastError = errorText || String(result.status);
  state.comboErrors.push({
    model: modelStr,
    status: result.status,
    error: state.lastError,
    kind: classifyComboOutcome(result.status, errorText),
    code: input.code,
  });
  state.lastStatus = result.status;
  state.fallbackCount++;
  return null;
}
