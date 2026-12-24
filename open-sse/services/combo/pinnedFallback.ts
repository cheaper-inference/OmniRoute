/**
 * Pinned context-cache model failure classification.
 *
 * Aligns the pinned fast-path in dispatchPrelude.ts with the main combo loop's
 * 400 failover classifier (`isContextOverflow400`, `isParamValidation400`,
 * `checkFallbackError`, and `comboTargetDecision`): target-specific 400s such
 * as context overflow, oMLX prefill memory guard (`prefill_memory_exceeded`),
 * parameter range limits, or model-access denials drop the pin and fall through
 * to remaining combo targets, while genuinely client/body-specific 400s return
 * directly with an unread response body.
 */

import {
  checkFallbackError,
  CONTEXT_OVERFLOW_PATTERNS,
  type ProviderProfile,
} from "../accountFallback.ts";
import { parseModel } from "../model.ts";
import { readAttemptFailure, type StructuredAttemptError } from "./attemptFailure.ts";
import {
  isContextOverflow400,
  isContextOverflowFailure,
  isParamValidation400,
} from "./comboPredicates.ts";
import { comboTargetDecision } from "./statusDecisionTable.ts";
import type { ComboErrorBody } from "./types.ts";

/**
 * Statuses that always fall through from a pinned model to the combo strategy
 * (matches dispatchPrelude.ts's existing list, including 401/402 from #12441).
 */
export const PINNED_RETRYABLE_STATUSES = new Set([401, 402, 408, 429, 500, 502, 503, 504]);

const STRUCTURED_OVERFLOW_CODES = new Set([
  "context_overflow",
  "context_length_exceeded",
  "context_window_exceeded",
  "prefill_memory_exceeded",
  "prompt_too_long",
  "max_tokens_exceeded",
]);

function collectStructuredErrorSignals(errorBody: ComboErrorBody): string[] {
  if (!errorBody || typeof errorBody !== "object") return [];
  const signals: string[] = [];
  const push = (value: unknown) => {
    if (typeof value === "string" && value.trim().length > 0) {
      signals.push(value.trim());
    }
  };
  const inspectRecord = (record: Record<string, unknown>) => {
    push(record.omlx_code);
    push(record.error_type);
    push(record.code);
    push(record.type);
  };
  const top = errorBody as Record<string, unknown>;
  inspectRecord(top);
  if (errorBody.error && typeof errorBody.error === "object") {
    inspectRecord(errorBody.error as Record<string, unknown>);
  }
  const detail = top.detail;
  if (detail && typeof detail === "object" && !Array.isArray(detail)) {
    inspectRecord(detail as Record<string, unknown>);
  }
  return signals;
}

function resolveDetailText(errorBody: ComboErrorBody): string {
  if (!errorBody || typeof errorBody !== "object") return "";
  const detail = (errorBody as Record<string, unknown>).detail;
  if (typeof detail === "string") return detail;
  if (detail && typeof detail === "object" && !Array.isArray(detail)) {
    const msg = (detail as Record<string, unknown>).message;
    if (typeof msg === "string") return msg;
  }
  return "";
}

export function isPinnedOverflow400(
  errorText: string,
  errorBody?: ComboErrorBody,
  structuredError?: StructuredAttemptError
): boolean {
  if (isContextOverflowFailure(errorText, structuredError)) return true;
  const detailText = resolveDetailText(errorBody ?? null);
  if (detailText && isContextOverflow400(detailText)) return true;
  if (!errorBody) return false;
  return collectStructuredErrorSignals(errorBody).some((signal) => {
    const lower = signal.toLowerCase();
    return (
      STRUCTURED_OVERFLOW_CODES.has(lower) ||
      isContextOverflow400(signal) ||
      CONTEXT_OVERFLOW_PATTERNS.some((p) => p.test(signal))
    );
  });
}

export interface PinnedFailureDecision {
  shouldFallback: boolean;
  /** True when the pinned model should be skipped on fallthrough so the same failing prompt is not immediately retried on it. */
  skipPinnedTarget: boolean;
  status: number;
  reason: string;
}

export async function evaluatePinnedFailure(
  pinnedResult: Response,
  pinnedModel: string,
  profile: ProviderProfile | null = null
): Promise<PinnedFailureDecision> {
  const status = pinnedResult.status || 500;

  if (PINNED_RETRYABLE_STATUSES.has(status)) {
    return {
      shouldFallback: true,
      skipPinnedTarget: false,
      status,
      reason: `transient_${status}`,
    };
  }

  if (status !== 400) {
    return {
      shouldFallback: false,
      skipPinnedTarget: false,
      status,
      reason: `non_retryable_${status}`,
    };
  }

  const failure = await readAttemptFailure(pinnedResult);
  const errorText = failure.errorText || resolveDetailText(failure.errorBody);

  if (isParamValidation400(errorText)) {
    return {
      shouldFallback: true,
      skipPinnedTarget: true,
      status,
      reason: "param_validation",
    };
  }

  if (isPinnedOverflow400(errorText, failure.errorBody, failure.structuredError)) {
    return {
      shouldFallback: true,
      skipPinnedTarget: true,
      status,
      reason: "context_overflow",
    };
  }

  const parsedModel = parseModel(pinnedModel);
  const provider = parsedModel.provider || parsedModel.providerAlias || null;
  const rawModel = parsedModel.model || pinnedModel;
  const fallbackResult = checkFallbackError(
    status,
    errorText,
    0,
    rawModel,
    provider,
    pinnedResult.headers,
    profile,
    failure.structuredError
  );

  if (fallbackResult.shouldFallback && comboTargetDecision(status, errorText) !== "stop") {
    return {
      shouldFallback: true,
      skipPinnedTarget: true,
      status,
      reason: fallbackResult.reason || "fallback_eligible_400",
    };
  }

  return {
    shouldFallback: false,
    skipPinnedTarget: false,
    status,
    reason: "non_fallbackable_400",
  };
}
