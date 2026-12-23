import { getResolvedModelCapabilitiesWithLimitSources } from "../../../src/lib/modelCapabilities.ts";
import { estimateTokens } from "../contextManager.ts";
import { errorResponseWithComboDiagnostics } from "../../utils/error.ts";
import { getComboTrace, recordComboDecision } from "./decisionTrace.ts";
import { resolveTargetTokenLimit } from "./targetTokenLimit.ts";

/**
 * Pre-dispatch input-limit gate for combo targets (#23843).
 *
 * The provider catalog's `maxInputTokens` can be a client-facing hint smaller
 * than the model's real context window (#6191), so it is never used to reject
 * a target while a larger context window is known. Operator-provided limits
 * (`model_capability_overrides.max_input_tokens`, persisted context overrides)
 * and connection `rateLimitOverrides.tpm` remain authoritative.
 */

export const INPUT_TOKEN_LIMIT_EXCEEDED_REASON = "input_token_limit_exceeded" as const;
export type InputTokenLimitSkipReason = typeof INPUT_TOKEN_LIMIT_EXCEEDED_REASON;

export type InputLimitSource =
  "max_input_tokens_override" | "context_window" | "max_input_tokens" | "connection_tpm";

export interface TargetInputTokenLimit {
  limit: number;
  source: InputLimitSource;
}

export interface InputLimitSkip {
  estimatedInputTokens: number;
  limit: number;
  source: InputLimitSource;
}

export interface InputLimitCheckTarget {
  modelStr: string;
  provider?: string | null;
  providerId?: string | null;
  connectionId?: string | null;
  executionKey?: string;
}

export interface InputLimitCandidate {
  modelStr?: string | null;
  executionKey?: string;
  provider?: string | null;
  providerId?: string | null;
  connectionId?: string | null;
}

const estimatedInputCache = new WeakMap<Record<string, unknown>, number>();

function positiveNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : null;
}

function hasEstimableContent(value: unknown): boolean {
  if (value === undefined || value === null) return false;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.keys(value).length > 0;
  return true;
}

/**
 * Conservative input-token estimate for a request body, matching the combo
 * compatibility estimate. Cached per body object so the per-target gates in
 * one combo invocation do not re-walk a large conversation for every target.
 */
export function estimateRequestInputTokens(
  body: Record<string, unknown> | null | undefined
): number {
  if (!body || typeof body !== "object") return 0;
  const cached = estimatedInputCache.get(body);
  if (cached !== undefined) return cached;
  const estimatePayload: Record<string, unknown> = {};
  for (const key of ["messages", "input", "tools", "functions", "response_format"]) {
    if (hasEstimableContent(body[key])) estimatePayload[key] = body[key];
  }
  const total = Object.keys(estimatePayload).length > 0 ? estimateTokens(estimatePayload) : 0;
  if (total > 0) estimatedInputCache.set(body, total);
  return total;
}

/**
 * The known, trusted input limit for a target's model. Returns null when no
 * limit is known (the target is still tried, preserving existing behavior).
 */
export function resolveModelInputTokenLimit(
  target: Pick<InputLimitCheckTarget, "modelStr" | "provider" | "providerId">
): TargetInputTokenLimit | null {
  if (!target.modelStr) return null;
  const provider = target.providerId || target.provider || null;
  const { capabilities, limitSources } = getResolvedModelCapabilitiesWithLimitSources({
    provider,
    model: target.modelStr,
  });
  const contextWindow = positiveNumber(capabilities?.contextWindow);
  const maxInputTokens = positiveNumber(capabilities?.maxInputTokens);
  const inputSource = limitSources?.maxInputTokens;

  if (inputSource === "override:max_input" && maxInputTokens !== null) {
    return { limit: maxInputTokens, source: "max_input_tokens_override" };
  }
  if (contextWindow !== null) {
    return { limit: contextWindow, source: "context_window" };
  }
  if (maxInputTokens !== null) {
    return { limit: maxInputTokens, source: "max_input_tokens" };
  }
  return null;
}

/** Resolve model + connection limits. The smallest known bound wins. */
export async function resolveTargetInputTokenLimit(
  target: InputLimitCheckTarget
): Promise<TargetInputTokenLimit | null> {
  const modelLimit = resolveModelInputTokenLimit(target);
  let connectionLimit: number | null = null;
  if (target.connectionId) {
    try {
      connectionLimit = positiveNumber(await resolveTargetTokenLimit(target));
    } catch {
      connectionLimit = null;
    }
  }
  if (connectionLimit === null) return modelLimit;
  if (modelLimit === null || connectionLimit < modelLimit.limit) {
    return { limit: connectionLimit, source: "connection_tpm" };
  }
  return modelLimit;
}

function hasAlternativeInputFit(
  candidates: ReadonlyArray<InputLimitCandidate>,
  current: InputLimitCheckTarget,
  estimatedInputTokens: number
): boolean {
  const currentKey = current.executionKey;
  for (const candidate of candidates) {
    if (candidate === current || (currentKey && candidate.executionKey === currentKey)) continue;
    if (!candidate.modelStr) return true;
    const limit = resolveModelInputTokenLimit(candidate as InputLimitCheckTarget);
    if (!limit || estimatedInputTokens <= limit.limit) return true;
  }
  return false;
}

/**
 * Returns the skip decision when the target's known input limit is below the
 * request estimate. When compression is enabled and no alternative target fits,
 * the target is allowed through so compression can run first (#10225).
 */
export async function evaluateTargetInputLimitSkip(args: {
  target: InputLimitCheckTarget;
  body: Record<string, unknown> | null | undefined;
  candidates?: ReadonlyArray<InputLimitCandidate> | null;
  deferContextOverflowWhenCompressible?: boolean;
}): Promise<InputLimitSkip | null> {
  const estimatedInputTokens = estimateRequestInputTokens(args.body);
  if (estimatedInputTokens <= 0) return null;
  const resolved = await resolveTargetInputTokenLimit(args.target);
  if (!resolved || estimatedInputTokens <= resolved.limit) return null;
  if (
    args.deferContextOverflowWhenCompressible === true &&
    args.candidates &&
    args.candidates.length > 0 &&
    !hasAlternativeInputFit(args.candidates, args.target, estimatedInputTokens)
  ) {
    return null;
  }
  return {
    estimatedInputTokens,
    limit: resolved.limit,
    source: resolved.source,
  };
}

export function recordInputLimitSkip(args: {
  log?: { info?: (...args: unknown[]) => void } | null;
  traceInvocationId?: string | null;
  target: InputLimitCheckTarget;
  skip: InputLimitSkip;
}): void {
  const { target, skip, traceInvocationId, log } = args;
  log?.info?.(
    "COMBO",
    `Skipping ${target.modelStr} — estimated input ${skip.estimatedInputTokens} tokens exceeds known input limit ${skip.limit} (${skip.source})`
  );
  if (!traceInvocationId) return;
  recordComboDecision(traceInvocationId, {
    step: target.executionKey || target.modelStr,
    target: target.modelStr,
    decision: "skipped_before_dispatch",
    reason: INPUT_TOKEN_LIMIT_EXCEEDED_REASON,
    detail: `estimated ${skip.estimatedInputTokens} input tokens > limit ${skip.limit} (${skip.source})`,
  });
}

/**
 * True when every target in the attempt trace was skipped solely because the
 * request exceeds its known input limit.
 */
export function allTargetsSkippedForInputLimit(args: {
  traceInvocationId?: string | null;
  targets: ReadonlyArray<{ executionKey?: string; modelStr?: string; kind?: string }>;
}): boolean {
  if (!args.traceInvocationId || args.targets.length === 0) return false;
  const trace = getComboTrace(args.traceInvocationId);
  if (!trace) return false;
  const skipped = trace.decisions.filter((entry) => entry.decision === "skipped_before_dispatch");
  if (skipped.length < args.targets.length) return false;
  return skipped.every((entry) => entry.reason === INPUT_TOKEN_LIMIT_EXCEEDED_REASON);
}

/**
 * Terminal response when the request is too large for every combo candidate.
 * Distinct from the generic ALL_TARGETS_SKIPPED 503: retrying cannot help.
 */
export function buildAllTargetsInputLimitResponse(args: {
  comboName: string;
  traceInvocationId?: string | null;
  targets: ReadonlyArray<{
    executionKey?: string;
    modelStr?: string;
    provider?: string | null;
    providerId?: string | null;
    kind?: string;
  }>;
  estimatedInputTokens?: number | null;
}): Response | null {
  if (!allTargetsSkippedForInputLimit(args)) return null;
  const trace = args.traceInvocationId ? getComboTrace(args.traceInvocationId) : null;
  const skipped = (trace?.decisions ?? []).filter(
    (entry) =>
      entry.decision === "skipped_before_dispatch" &&
      entry.reason === INPUT_TOKEN_LIMIT_EXCEEDED_REASON
  );
  const limits = skipped
    .map((entry) => {
      const match = /limit\s+(\d+)/i.exec(entry.detail || "");
      return match ? Number(match[1]) : null;
    })
    .filter((value): value is number => value !== null && Number.isFinite(value));
  const lowestLimit = limits.length > 0 ? Math.min(...limits) : null;
  const estimated =
    args.estimatedInputTokens && args.estimatedInputTokens > 0
      ? args.estimatedInputTokens
      : (() => {
          const match = /estimated\s+(\d+)/i.exec(skipped[0]?.detail || "");
          return match ? Number(match[1]) : null;
        })();
  const excluded = (trace?.decisions ?? [])
    .filter((entry) => entry.reason === INPUT_TOKEN_LIMIT_EXCEEDED_REASON)
    .map((entry) => {
      const target = args.targets.find(
        (candidate) =>
          (candidate.executionKey && candidate.executionKey === entry.step) ||
          (candidate.modelStr && candidate.modelStr === entry.target)
      );
      const provider =
        target?.providerId || target?.provider || entry.target.split("/")[0] || "unknown";
      return {
        provider,
        model: target?.modelStr || entry.target,
        reason: INPUT_TOKEN_LIMIT_EXCEEDED_REASON,
      };
    });
  const detail = [
    estimated !== null ? `estimated ${estimated} input tokens` : null,
    lowestLimit !== null ? `lowest known limit ${lowestLimit}` : null,
  ]
    .filter(Boolean)
    .join(", ");
  const message =
    `Request exceeds the input limit of every target in combo "${args.comboName}"` +
    (detail ? ` (${detail})` : "") +
    ". Reduce the prompt or route to a model with a larger input or context limit.";
  return errorResponseWithComboDiagnostics(
    400,
    message,
    {
      poolSize: args.targets.length,
      attempted: 0,
      excluded,
      attemptOrder: [],
      terminalReason: INPUT_TOKEN_LIMIT_EXCEEDED_REASON,
      recovery: {
        action: "switch-combo",
        next_step:
          "Every target in this combo has a known input limit below this request. Reduce the prompt or pick a combo with a larger input/context window.",
      },
    },
    { code: "context_length_exceeded", type: "invalid_request_error" }
  );
}
