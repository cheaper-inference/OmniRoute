/**
 * Combo failover for a non-streaming attempt whose upstream stream was cut before its
 * terminal signal (#18460 follow-up).
 *
 * #18460 reports such a turn as `length` with the partial content, which the quality
 * check accepts as a success, so the combo returned the partial answer of its first target.
 * The cut is read from the internal Response marker (`truncatedStreamPolicy.ts`), never
 * from `finish_reason`, so a genuine upstream `length` (`max_tokens`) is still a success.
 *
 * Scope (RESILIENCE_GUIDE): the target served a 200 and streamed real content before the
 * transport dropped, so this is an attempt failure, not a provider or model health signal.
 * It records combo metrics and moves on, and deliberately trips neither the provider
 * circuit breaker, a connection cooldown, nor a model lockout, so one dropped stream never
 * disables a healthy provider.
 *
 * The cut response is held, not discarded: when no later target succeeds, the combo
 * returns the last partial result (`length`), exactly what a single target returns.
 */
import { emit, selectedConnectionIdOf } from "./rrDashboardEvents.ts";
import { recordComboRequest } from "../comboMetrics.ts";
import { isTruncatedStreamResponse } from "../../utils/truncatedStreamPolicy.ts";
import { stepKeyOf } from "./sessionStickiness.ts";
import { isReasoningHoldbackCut, isReasoningHoldbackOutputLimit } from "./reasoningCheckpoint.ts";
import type { AttemptLoopDeps, AttemptLoopState } from "./attemptLoopTypes.ts";
import type { ComboOutcomeKind } from "./comboErrorAggregation.ts";
import { toRecordedTarget } from "./comboPredicates.ts";
import type { ResolvedComboTarget } from "./types.ts";

export const TRUNCATED_STREAM_COMBO_REASON = "upstream stream cut before its terminal signal";
export const REASONING_HOLDBACK_COMBO_REASON = "upstream ended before answering, after reasoning";
export const REASONING_HOLDBACK_LENGTH_COMBO_REASON =
  "upstream reached its output limit before answering, after reasoning";

export type HeldTruncatedState = Pick<AttemptLoopState, "heldTruncatedResponse">;

/**
 * A cut attempt the combo should fail over from: a non-streaming one cut in transit, or a
 * stream the reasoning holdback abandoned before any answer reached the client.
 */
export function isTruncatedComboAttempt(
  result: Response,
  deps: Pick<AttemptLoopDeps, "clientRequestedStream">,
  protectedPriorityTarget: boolean
): boolean {
  if (isReasoningHoldbackCut(result)) return true;
  // A protected priority target only falls back on quota exhaustion; keep its answer.
  return (
    !deps.clientRequestedStream && !protectedPriorityTarget && isTruncatedStreamResponse(result)
  );
}

function cancelBody(response: Response | null | undefined): void {
  void response?.body?.cancel().catch(() => {});
}

type HeldAttemptFailure = {
  result: Response;
  modelStr: string;
  provider: string;
  targetIndex: number;
  target: ResolvedComboTarget;
  state: AttemptLoopState;
  deps: Pick<
    AttemptLoopDeps,
    "combo" | "log" | "startTime" | "strategy" | "sticky" | "releaseStickyPinOnFailure"
  >;
};

/** Keep `result` as the combo's answer of last resort, releasing any earlier one. */
export function holdAttemptResponse(state: HeldTruncatedState, result: Response): void {
  if (state.heldTruncatedResponse !== result) cancelBody(state.heldTruncatedResponse);
  state.heldTruncatedResponse = result;
}

/** Record a 200 the combo moves on from: a target failure with no health signal. */
export function recordHeldAttemptFailure(
  opts: HeldAttemptFailure & { reason: string; code: string; kind: ComboOutcomeKind }
): void {
  const { result, modelStr, target, state, deps, reason, code, kind } = opts;
  const connectionId = selectedConnectionIdOf(result) || target.connectionId;
  state.lastError = reason;
  state.lastStatus = 502;
  state.comboErrors.push({ model: modelStr, status: 502, error: reason, kind, code });
  recordComboRequest(deps.combo.name, modelStr, {
    success: false,
    latencyMs: Date.now() - deps.startTime,
    fallbackCount: state.fallbackCount,
    strategy: deps.strategy,
    target: toRecordedTarget(target),
  });
  state.recordedAttempts++;
  state.fallbackCount++;
  state.observeFailure(false, target.executionKey);
  emit("combo.target.failed", {
    comboName: deps.combo.name,
    targetIndex: opts.targetIndex,
    provider: opts.provider,
    model: modelStr,
    error: reason,
    latencyMs: Date.now() - deps.startTime,
    ...(connectionId ? { connectionId } : {}),
  });
  // A cut stream is a real failure of this target: release the conversation's pin on it.
  deps.releaseStickyPinOnFailure(
    deps.sticky.messageHash,
    connectionId,
    modelStr,
    stepKeyOf(target.executionKey, target.connectionId)
  );
  // The reasoning holdback abandons a target before the client saw anything: nothing to keep.
  if (isReasoningHoldbackCut(result)) cancelBody(result);
  else holdAttemptResponse(state, result);
}

/** The attempt failure a reasoning-holdback abandonment records: a cut, or the output limit. */
function holdbackCutFailure(result: Response): { reason: string; code: string; ended: string } {
  if (isReasoningHoldbackOutputLimit(result)) {
    return {
      reason: REASONING_HOLDBACK_LENGTH_COMBO_REASON,
      code: "reasoning_holdback_length",
      ended: "reached its output limit",
    };
  }
  return {
    reason: REASONING_HOLDBACK_COMBO_REASON,
    code: "reasoning_holdback_cut",
    ended: "ended its stream",
  };
}

/** Record the cut attempt as a retryable target failure and hold its partial result. */
export function recordTruncatedStreamAttempt(opts: HeldAttemptFailure): void {
  if (isReasoningHoldbackCut(opts.result)) {
    const { reason, code, ended } = holdbackCutFailure(opts.result);
    opts.deps.log.info(
      "COMBO",
      `Model ${opts.modelStr} ${ended} after reasoning without answering — trying the next target`
    );
    recordHeldAttemptFailure({ ...opts, reason, code, kind: "upstream" });
    return;
  }
  opts.deps.log.warn(
    "COMBO",
    `Model ${opts.modelStr} returned a stream cut before its terminal signal — trying the next target`
  );
  recordHeldAttemptFailure({
    ...opts,
    reason: TRUNCATED_STREAM_COMBO_REASON,
    code: "stream_truncated",
    kind: "upstream",
  });
}

/**
 * The combo's final answer: a later successful target wins (the held partial is released);
 * when the dispatch ended in failure, the last cut partial result is returned instead.
 */
export function resolveHeldTruncatedResponse(
  state: HeldTruncatedState,
  response: Response
): Response {
  const held = state.heldTruncatedResponse;
  state.heldTruncatedResponse = null;
  if (!held || held === response) return response;
  if (response.ok) {
    cancelBody(held);
    return response;
  }
  cancelBody(response);
  return held;
}
