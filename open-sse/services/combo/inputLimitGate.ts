import { getResolvedModelCapabilitiesWithLimitSources } from "../modelCapabilities.ts";
import { estimateTokens } from "../contextManager.ts";
import { errorResponseWithComboDiagnostics } from "../../utils/error.ts";
import { FORMATS } from "../../translator/formats.ts";
import { getComboTrace, recordComboDecision } from "./decisionTrace.ts";
import { resolveTargetTokenLimit } from "./targetTokenLimit.ts";

/**
 * Pre-dispatch input-limit gate for combo targets (#23843).
 *
 * Provider catalog context windows and `maxInputTokens` hints are advisory or
 * can be deliberately smaller client-facing values (#6191), so catalog metadata
 * never causes a pre-dispatch skip. Only an operator-set model
 * `max_input_tokens` override or an operator-set connection `rateLimitOverrides.tpm`
 * can skip a target.
 */

export const INPUT_TOKEN_LIMIT_EXCEEDED_REASON = "input_token_limit_exceeded" as const;
export type InputTokenLimitSkipReason = typeof INPUT_TOKEN_LIMIT_EXCEEDED_REASON;

export type InputLimitSource = "max_input_tokens_override" | "connection_tpm";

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
  kind?: string;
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

export function hasEstimableContent(value: unknown): boolean {
  if (value === undefined || value === null) return false;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.keys(value).length > 0;
  return true;
}

/**
 * Conservative input-token estimate for a request body, matching the combo
 * compatibility estimate. Cached per body object so the per-target gates in
 * one combo invocation do not re-walk a large conversation for every target.
 * The combo body is treated as immutable after entry; per-attempt prompt
 * variants are cloned before they reach downstream compression.
 */
export function estimateRequestInputTokens(
  body: Record<string, unknown> | null | undefined
): number {
  if (!body || typeof body !== "object") return 0;
  const cached = estimatedInputCache.get(body);
  if (cached !== undefined) return cached;
  const estimatePayload: Record<string, unknown> = {};
  for (const key of [
    "messages",
    "input",
    "system",
    "instructions",
    "tools",
    "functions",
    "response_format",
  ]) {
    if (hasEstimableContent(body[key])) estimatePayload[key] = body[key];
  }
  const total = Object.keys(estimatePayload).length > 0 ? estimateTokens(estimatePayload) : 0;
  if (total > 0) estimatedInputCache.set(body, total);
  return total;
}

/**
 * The operator-set input limit for a target's model. Catalog context windows
 * and `maxInputTokens` hints are never used here. Returns null when no operator
 * limit is set (the target stays tried as before).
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
  const maxInputTokens = positiveNumber(capabilities?.maxInputTokens);
  const inputSource = limitSources?.maxInputTokens;

  if (inputSource === "override:max_input" && maxInputTokens !== null) {
    return { limit: maxInputTokens, source: "max_input_tokens_override" };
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

async function hasAlternativeInputFit(args: {
  candidates: ReadonlyArray<InputLimitCandidate>;
  current: InputLimitCheckTarget;
  estimatedInputTokens: number;
  isCandidateDispatchable?: (candidate: InputLimitCandidate) => boolean | Promise<boolean>;
}): Promise<boolean> {
  const { candidates, current, estimatedInputTokens, isCandidateDispatchable } = args;
  const currentKey = current.executionKey;
  for (const candidate of candidates) {
    if (candidate === current || (currentKey && candidate.executionKey === currentKey)) continue;
    if (isCandidateDispatchable && !(await isCandidateDispatchable(candidate))) continue;
    if (candidate.kind && candidate.kind !== "model") continue;
    if (!candidate.modelStr) continue;
    const limit = await resolveTargetInputTokenLimit(candidate as InputLimitCheckTarget);
    if (!limit || estimatedInputTokens <= limit.limit) return true;
  }
  return false;
}

/**
 * True when the candidate already has a terminal routing decision in this
 * invocation (dispatched or skipped). Such a target must not count as a
 * still-dispatchable alternative for compression deferral.
 */
export function isTargetDecidedInTrace(
  traceInvocationId: string | undefined | null,
  candidate: { executionKey?: string; modelStr?: string | null }
): boolean {
  if (!traceInvocationId) return false;
  const trace = getComboTrace(traceInvocationId);
  if (!trace) return false;
  const candidateKey = candidate.executionKey || candidate.modelStr;
  return trace.decisions.some(
    (entry) =>
      entry.decision !== "not_reached" &&
      (entry.step === candidateKey ||
        (!candidate.executionKey && entry.target === candidate.modelStr))
  );
}

/**
 * Returns the skip decision when the target's known input limit is below the
 * request estimate. When compression is enabled and no still-dispatchable
 * alternative target fits, the target is allowed through so compression can run
 * first (#10225). Callers pass the remaining target pool and, where available,
 * a dispatchability predicate so cooldown/quota/attempted targets do not count
 * as viable alternatives.
 */
export async function evaluateTargetInputLimitSkip(args: {
  target: InputLimitCheckTarget;
  body: Record<string, unknown> | null | undefined;
  candidates?: ReadonlyArray<InputLimitCandidate> | null;
  isCandidateDispatchable?: (candidate: InputLimitCandidate) => boolean | Promise<boolean>;
  deferContextOverflowWhenCompressible?: boolean;
  endpointCapability?: string | null;
}): Promise<InputLimitSkip | null> {
  // Only chat requests carry input tokens billed against the target's input
  // limit; embeddings batches sum every text while the model cap applies to
  // each item, so non-chat combos stay out of this gate.
  if ((args.endpointCapability ?? "chat") !== "chat") return null;
  const estimatedInputTokens = estimateRequestInputTokens(args.body);
  if (estimatedInputTokens <= 0) return null;
  const resolved = await resolveTargetInputTokenLimit(args.target);
  if (!resolved || estimatedInputTokens <= resolved.limit) return null;
  if (args.deferContextOverflowWhenCompressible === true) {
    if (!args.candidates || args.candidates.length === 0) return null;
    const hasAlternative = await hasAlternativeInputFit({
      candidates: args.candidates,
      current: args.target,
      estimatedInputTokens,
      isCandidateDispatchable: args.isCandidateDispatchable,
    });
    if (!hasAlternative) return null;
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
  if (trace.decisions.some((entry) => entry.decision === "dispatched")) return false;
  const inputSkippedSteps = new Set<string>();
  for (const entry of trace.decisions) {
    if (
      entry.decision !== "skipped_before_dispatch" ||
      entry.reason !== INPUT_TOKEN_LIMIT_EXCEEDED_REASON
    ) {
      continue;
    }
    inputSkippedSteps.add(entry.step);
  }
  return args.targets.every((target) => {
    const key = target.executionKey || target.modelStr;
    return typeof key === "string" && key.length > 0 && inputSkippedSteps.has(key);
  });
}

interface InputLimitTarget {
  executionKey?: string;
  modelStr?: string;
  provider?: string | null;
  providerId?: string | null;
  kind?: string;
}

function parseKnownInputLimits(
  skipped: ReadonlyArray<{ detail?: string }>,
  fallbackEstimate?: number | null
): { highestLimit: number | null; estimated: number | null } {
  const limits: number[] = [];
  for (const entry of skipped) {
    const match = /limit\s+(\d+)/i.exec(entry.detail || "");
    if (match) limits.push(Number(match[1]));
  }
  const fallbackMatch = /estimated\s+(\d+)/i.exec(skipped[0]?.detail || "");
  const fallback =
    fallbackEstimate && fallbackEstimate > 0
      ? fallbackEstimate
      : fallbackMatch
        ? Number(fallbackMatch[1])
        : null;
  return {
    highestLimit: limits.length > 0 ? Math.max(...limits) : null,
    estimated: fallback,
  };
}

function buildInputLimitExcluded(
  trace: ReturnType<typeof getComboTrace> | null | undefined,
  targets: ReadonlyArray<InputLimitTarget>
) {
  return (trace?.decisions ?? [])
    .filter((entry) => entry.reason === INPUT_TOKEN_LIMIT_EXCEEDED_REASON)
    .map((entry) => {
      const target = targets.find((candidate) =>
        candidate.executionKey
          ? candidate.executionKey === entry.step
          : candidate.modelStr === entry.target
      );
      return {
        provider: target?.providerId || target?.provider || entry.target.split("/")[0] || "unknown",
        model: target?.modelStr || entry.target,
        reason: INPUT_TOKEN_LIMIT_EXCEEDED_REASON,
      };
    });
}

function buildInputLimitMessage(args: {
  sourceFormat?: string | null;
  comboName: string;
  estimated: number | null;
  highestLimit: number | null;
  detail: string;
}): string {
  if (
    args.sourceFormat === FORMATS.CLAUDE &&
    args.estimated !== null &&
    args.highestLimit !== null
  ) {
    return `prompt is too long: ${args.estimated} tokens > ${args.highestLimit} maximum`;
  }
  const { detail } = args;
  return (
    `Request exceeds the input limit of every target in combo "${args.comboName}"` +
    (detail ? ` (${detail})` : "") +
    ". Reduce the prompt or route to a model with a larger input or context limit."
  );
}

/**
 * Terminal response when the request is too large for every combo candidate.
 * Distinct from the generic ALL_TARGETS_SKIPPED 503: retrying cannot help.
 */
export function buildAllTargetsInputLimitResponse(args: {
  comboName: string;
  traceInvocationId?: string | null;
  targets: ReadonlyArray<InputLimitTarget>;
  estimatedInputTokens?: number | null;
  sourceFormat?: string | null;
}): Response | null {
  if (!allTargetsSkippedForInputLimit(args)) return null;
  const trace = args.traceInvocationId ? getComboTrace(args.traceInvocationId) : null;
  const skipped = (trace?.decisions ?? []).filter(
    (entry) =>
      entry.decision === "skipped_before_dispatch" &&
      entry.reason === INPUT_TOKEN_LIMIT_EXCEEDED_REASON
  );
  const { highestLimit, estimated } = parseKnownInputLimits(skipped, args.estimatedInputTokens);
  const excluded = buildInputLimitExcluded(trace, args.targets);
  const detail = [
    estimated !== null ? `estimated ${estimated} input tokens` : null,
    highestLimit !== null ? `highest known limit ${highestLimit}` : null,
  ]
    .filter(Boolean)
    .join(", ");
  const message = buildInputLimitMessage({
    sourceFormat: args.sourceFormat,
    comboName: args.comboName,
    estimated,
    highestLimit,
    detail,
  });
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

/** True for the terminal 400 emitted when every target was input-limit skipped. */
export function isAllTargetsInputLimitResponse(response: Response): boolean {
  return (
    response.status === 400 &&
    response.headers.get("x-omniroute-combo-terminal-reason") === INPUT_TOKEN_LIMIT_EXCEEDED_REASON
  );
}
