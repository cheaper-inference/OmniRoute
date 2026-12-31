/**
 * Per-request phase timing for long first-output tails (#23897).
 *
 * Every timestamp is wall-clock epoch milliseconds so a call-log row can be
 * joined with its sibling `upstream_http_attempt` rows by correlation id,
 * combo execution key, attempt group id and attempt ordinal. Only identifiers,
 * ordinals, enum verdicts and timestamps are recorded here - never prompts,
 * headers, reasoning text or response bodies.
 *
 * The store is request-scoped (acceptedAt) and attempt-scoped (the chat core
 * invocation) via AsyncLocalStorage; reading it outside a scope yields null.
 */
import { AsyncLocalStorage } from "node:async_hooks";
import { z } from "zod";

// Matches the upstream HTTP attempt collector (first 30 sends are retained).
const MAX_ATTEMPTS = 30;
const MAX_CLASSIFIER_RUNS = 6;
const MAX_RETRY_DECISIONS = 5;
const MAX_ID_LENGTH = 96;

export type PhaseAttemptRef = {
  attemptId: string | null;
  attemptOrdinal: number | null;
  groupId: string | null;
  connectionId: string | null;
  startedAt?: number | null;
  endedAt?: number | null;
};

type AttemptTiming = PhaseAttemptRef & {
  key: string;
  startedAt: number | null;
  endedAt: number | null;
  firstUpstreamByteAt: number | null;
  firstParsedOutputAt: number | null;
  firstForwardedAt: number | null;
  firstForwardedOutputAt: number | null;
};

export type PhaseClassifierRun = {
  attemptId: string | null;
  attemptOrdinal: number | null;
  connectionId: string | null;
  startedAt: number;
  endedAt: number;
  verdict: "pass" | "retry";
  reason: string | null;
};

export type PhaseRetryDecision = {
  retry: number;
  decidedAt: number;
  dispatchedAt: number | null;
  dispatchDelayMs: number | null;
  connectionId: string | null;
  reason: string | null;
};

export type PhaseTimingSnapshot = {
  version: 1;
  acceptedAt: number;
  targetSelectedAt: number;
  targetSelectionMs: number;
  firstUpstreamByteAt: number | null;
  firstParsedOutputAt: number | null;
  firstForwardedAt: number | null;
  firstForwardedOutputAt: number | null;
  attempts: Array<{
    attemptId: string | null;
    attemptOrdinal: number | null;
    groupId: string | null;
    connectionId: string | null;
    startedAt: number | null;
    endedAt: number | null;
    firstUpstreamByteAt: number | null;
    firstParsedOutputAt: number | null;
    firstForwardedAt: number | null;
    firstForwardedOutputAt: number | null;
  }>;
  classifierRuns: PhaseClassifierRun[];
  retryDecisions: PhaseRetryDecision[];
};

type RequestPhaseStore = { acceptedAt: number; lastAttemptEndedAt: number | null };

type AttemptPhaseStore = {
  acceptedAt: number;
  selectionStartedAt: number;
  targetSelectedAt: number;
  selectedAttemptKey: string | null;
  attempts: Map<string, AttemptTiming>;
  classifierRuns: PhaseClassifierRun[];
  retryDecisions: PhaseRetryDecision[];
};

const requestPhaseContext = new AsyncLocalStorage<RequestPhaseStore>();
const attemptPhaseContext = new AsyncLocalStorage<AttemptPhaseStore>();

const idSchema = z
  .string()
  .max(MAX_ID_LENGTH)
  .transform((value) => value.trim())
  .transform((value) => (value.length > 0 ? value : null))
  .nullable();
const countSchema = z.number().int().min(1).max(1_000_000);
const timeSchema = z.number().finite().nonnegative();
const nullableTimeSchema = timeSchema.nullable();
const nullableCountSchema = countSchema.nullable();

const attemptTimingSchema = z
  .object({
    attemptId: idSchema,
    attemptOrdinal: nullableCountSchema,
    groupId: idSchema,
    connectionId: idSchema,
    startedAt: nullableTimeSchema,
    endedAt: nullableTimeSchema,
    firstUpstreamByteAt: nullableTimeSchema,
    firstParsedOutputAt: nullableTimeSchema,
    firstForwardedAt: nullableTimeSchema,
    firstForwardedOutputAt: nullableTimeSchema,
  })
  .strip();

const classifierRunSchema = z
  .object({
    attemptId: idSchema,
    attemptOrdinal: nullableCountSchema,
    connectionId: idSchema,
    startedAt: timeSchema,
    endedAt: timeSchema,
    verdict: z.enum(["pass", "retry"]),
    reason: idSchema,
  })
  .strip();

const retryDecisionSchema = z
  .object({
    retry: countSchema,
    decidedAt: timeSchema,
    dispatchedAt: nullableTimeSchema,
    dispatchDelayMs: nullableTimeSchema,
    connectionId: idSchema,
    reason: idSchema,
  })
  .strip();

export const phaseTimingSchema = z
  .object({
    version: z.literal(1),
    acceptedAt: timeSchema,
    targetSelectedAt: timeSchema,
    targetSelectionMs: timeSchema,
    firstUpstreamByteAt: nullableTimeSchema,
    firstParsedOutputAt: nullableTimeSchema,
    firstForwardedAt: nullableTimeSchema,
    firstForwardedOutputAt: nullableTimeSchema,
    attempts: z.array(attemptTimingSchema).max(MAX_ATTEMPTS),
    classifierRuns: z.array(classifierRunSchema).max(MAX_CLASSIFIER_RUNS),
    retryDecisions: z.array(retryDecisionSchema).max(MAX_RETRY_DECISIONS),
  })
  .strip();

/** Validate a persisted/forwarded snapshot; unknown fields are dropped. */
export function parsePhaseTiming(value: unknown): PhaseTimingSnapshot | null {
  const parsed = phaseTimingSchema.safeParse(value);
  if (!parsed.success) return null;
  const data = parsed.data;
  return {
    version: 1,
    acceptedAt: data.acceptedAt,
    targetSelectedAt: data.targetSelectedAt,
    targetSelectionMs: data.targetSelectionMs,
    firstUpstreamByteAt: data.firstUpstreamByteAt ?? null,
    firstParsedOutputAt: data.firstParsedOutputAt ?? null,
    firstForwardedAt: data.firstForwardedAt ?? null,
    firstForwardedOutputAt: data.firstForwardedOutputAt ?? null,
    attempts: data.attempts.map((attempt) => ({
      attemptId: attempt.attemptId ?? null,
      attemptOrdinal: attempt.attemptOrdinal ?? null,
      groupId: attempt.groupId ?? null,
      connectionId: attempt.connectionId ?? null,
      startedAt: attempt.startedAt ?? null,
      endedAt: attempt.endedAt ?? null,
      firstUpstreamByteAt: attempt.firstUpstreamByteAt ?? null,
      firstParsedOutputAt: attempt.firstParsedOutputAt ?? null,
      firstForwardedAt: attempt.firstForwardedAt ?? null,
      firstForwardedOutputAt: attempt.firstForwardedOutputAt ?? null,
    })),
    classifierRuns: data.classifierRuns.map((run) => ({
      attemptId: run.attemptId ?? null,
      attemptOrdinal: run.attemptOrdinal ?? null,
      connectionId: run.connectionId ?? null,
      startedAt: run.startedAt,
      endedAt: run.endedAt,
      verdict: run.verdict,
      reason: run.reason ?? null,
    })),
    retryDecisions: data.retryDecisions.map((decision) => ({
      retry: decision.retry,
      decidedAt: decision.decidedAt,
      dispatchedAt: decision.dispatchedAt ?? null,
      dispatchDelayMs: decision.dispatchDelayMs ?? null,
      connectionId: decision.connectionId ?? null,
      reason: decision.reason ?? null,
    })),
  };
}

/** Run `fn` inside a request-level acceptedAt scope (set at admission). */
export function runWithPhaseRequestContext<T>(fn: () => T): T {
  return requestPhaseContext.run({ acceptedAt: Date.now(), lastAttemptEndedAt: null }, fn);
}

function markAttemptEnded(request: RequestPhaseStore | undefined, at: number): void {
  if (request) request.lastAttemptEndedAt = at;
}

/**
 * Run `fn` inside one attempt scope. Dispatch opens the scope as soon as the
 * target/connection selection resolves, so `targetSelectedAt` measures that
 * selection point; nested `handleChatCore` reuses the active scope instead of
 * resetting it. A later fallback attempt measures selection from the previous
 * attempt's end, not from the shared request start (#23897 review).
 */
export function runWithPhaseAttemptContext<T>(fn: () => T): T {
  if (attemptPhaseContext.getStore()) return fn();
  const now = Date.now();
  const request = requestPhaseContext.getStore();
  const acceptedAt = request?.acceptedAt ?? now;
  const selectionStartedAt =
    request?.lastAttemptEndedAt != null
      ? Math.max(acceptedAt, request.lastAttemptEndedAt)
      : acceptedAt;
  const store: AttemptPhaseStore = {
    acceptedAt,
    selectionStartedAt,
    targetSelectedAt: now,
    selectedAttemptKey: null,
    attempts: new Map(),
    classifierRuns: [],
    retryDecisions: [],
  };
  return attemptPhaseContext.run(store, () => {
    const finish = () => markAttemptEnded(request, Date.now());
    try {
      const result = fn();
      if (result && typeof (result as unknown as PromiseLike<unknown>).then === "function") {
        return Promise.resolve(result).finally(finish) as unknown as T;
      }
      finish();
      return result;
    } catch (error) {
      finish();
      throw error;
    }
  });
}

function toBoundedId(value: string | null | undefined): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.length > MAX_ID_LENGTH ? trimmed.slice(0, MAX_ID_LENGTH) : trimmed;
}

function boundedTime(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;
}

function normalizeAttemptRef(ref: PhaseAttemptRef | null | undefined): PhaseAttemptRef | null {
  if (!ref) return null;
  return {
    attemptId: toBoundedId(ref.attemptId),
    attemptOrdinal:
      typeof ref.attemptOrdinal === "number" && Number.isFinite(ref.attemptOrdinal)
        ? ref.attemptOrdinal
        : null,
    groupId: toBoundedId(ref.groupId),
    connectionId: toBoundedId(ref.connectionId),
    startedAt: boundedTime(ref.startedAt),
    endedAt: boundedTime(ref.endedAt),
  };
}

/**
 * Project the HTTP attempt collector selection onto the phase-timing identity.
 * Accepts a structural shape so callers do not need to import collector types.
 */
export function phaseAttemptRefFromSelection(
  selection:
    | {
        current?: {
          groupId?: unknown;
          record?: {
            id?: unknown;
            ordinal?: unknown;
            connectionId?: unknown;
            startedAt?: unknown;
            endedAt?: unknown;
          };
        } | null;
      }
    | null
    | undefined
): PhaseAttemptRef | null {
  const current = selection?.current;
  if (!current) return null;
  const record = current.record;
  return {
    attemptId: typeof record?.id === "string" ? record.id : null,
    attemptOrdinal: typeof record?.ordinal === "number" ? record.ordinal : null,
    groupId: typeof current.groupId === "string" ? current.groupId : null,
    connectionId: typeof record?.connectionId === "string" ? record.connectionId : null,
    startedAt: boundedTime(record?.startedAt),
    endedAt: boundedTime(record?.endedAt),
  };
}

function attemptKey(ref: PhaseAttemptRef | null): string {
  if (ref?.attemptId) return `send:${ref.attemptId}`;
  if (ref?.attemptOrdinal != null) return `ordinal:${ref.attemptOrdinal}`;
  return "stream";
}

function emptyAttemptTiming(key: string, ref: PhaseAttemptRef | null): AttemptTiming {
  return {
    key,
    attemptId: ref?.attemptId ?? null,
    attemptOrdinal: ref?.attemptOrdinal ?? null,
    groupId: ref?.groupId ?? null,
    connectionId: ref?.connectionId ?? null,
    startedAt: ref?.startedAt ?? null,
    endedAt: ref?.endedAt ?? null,
    firstUpstreamByteAt: null,
    firstParsedOutputAt: null,
    firstForwardedAt: null,
    firstForwardedOutputAt: null,
  };
}

function ensureAttempt(
  store: AttemptPhaseStore,
  rawRef: PhaseAttemptRef | null | undefined
): AttemptTiming {
  const ref = normalizeAttemptRef(rawRef);
  const key = ref ? attemptKey(ref) : (store.selectedAttemptKey ?? "stream");
  const existing = store.attempts.get(key);
  if (existing) {
    if (ref) {
      existing.attemptId ??= ref.attemptId;
      existing.attemptOrdinal ??= ref.attemptOrdinal;
      existing.groupId ??= ref.groupId;
      existing.connectionId ??= ref.connectionId;
      existing.startedAt ??= ref.startedAt ?? null;
      existing.endedAt ??= ref.endedAt ?? null;
    }
    return existing;
  }
  const created = emptyAttemptTiming(key, ref);
  if (store.attempts.size < MAX_ATTEMPTS) store.attempts.set(key, created);
  return created;
}

type TimestampField =
  "firstUpstreamByteAt" | "firstParsedOutputAt" | "firstForwardedAt" | "firstForwardedOutputAt";

function noteAttemptTimestamp(
  field: TimestampField,
  at: number,
  ref?: PhaseAttemptRef | null
): void {
  const store = attemptPhaseContext.getStore();
  if (!store || !Number.isFinite(at)) return;
  const bucket = ensureAttempt(store, ref);
  if (bucket[field] === null) bucket[field] = at;
}

export function notePhaseSelectedAttempt(ref: PhaseAttemptRef | null): void {
  const store = attemptPhaseContext.getStore();
  if (!store) return;
  const normalized = normalizeAttemptRef(ref);
  store.selectedAttemptKey = normalized ? attemptKey(normalized) : null;
  if (normalized) ensureAttempt(store, normalized);
}

export function notePhaseFirstUpstreamByte(at: number, ref?: PhaseAttemptRef | null): void {
  noteAttemptTimestamp("firstUpstreamByteAt", at, ref);
}

export function notePhaseFirstParsedOutput(at: number, ref?: PhaseAttemptRef | null): void {
  noteAttemptTimestamp("firstParsedOutputAt", at, ref);
}

export function notePhaseFirstForwarded(at: number, ref?: PhaseAttemptRef | null): void {
  noteAttemptTimestamp("firstForwardedAt", at, ref);
}

export function notePhaseFirstForwardedOutput(at: number, ref?: PhaseAttemptRef | null): void {
  noteAttemptTimestamp("firstForwardedOutputAt", at, ref);
}

export type PhaseClassifierRunInput = {
  startedAt: number;
  endedAt: number;
  verdict: "pass" | "retry";
  reason?: string | null;
  attempt?: PhaseAttemptRef | null;
  connectionId?: string | null;
};

export function notePhaseClassifierRun(run: PhaseClassifierRunInput): void {
  const store = attemptPhaseContext.getStore();
  if (!store || store.classifierRuns.length >= MAX_CLASSIFIER_RUNS) return;
  const attempt = normalizeAttemptRef(run.attempt);
  store.classifierRuns.push({
    attemptId: attempt?.attemptId ?? null,
    attemptOrdinal: attempt?.attemptOrdinal ?? null,
    connectionId: toBoundedId(run.connectionId) ?? attempt?.connectionId ?? null,
    startedAt: run.startedAt,
    endedAt: run.endedAt,
    verdict: run.verdict,
    reason: toBoundedId(run.reason ?? null),
  });
}

export function notePhaseRetryDecision(decision: {
  retry: number;
  decidedAt: number;
  reason?: string | null;
}): void {
  const store = attemptPhaseContext.getStore();
  if (!store || store.retryDecisions.length >= MAX_RETRY_DECISIONS) return;
  store.retryDecisions.push({
    retry: decision.retry,
    decidedAt: decision.decidedAt,
    dispatchedAt: null,
    dispatchDelayMs: null,
    connectionId: null,
    reason: toBoundedId(decision.reason ?? null),
  });
}

function markRetryDecisionDispatched(
  entry: PhaseRetryDecision,
  dispatchedAt: number,
  connectionId: string | null | undefined
): void {
  entry.dispatchedAt = dispatchedAt;
  entry.dispatchDelayMs = Math.max(0, dispatchedAt - entry.decidedAt);
  entry.connectionId = toBoundedId(connectionId);
}

export function notePhaseRetryDispatch(decision: {
  retry: number;
  dispatchedAt: number;
  connectionId?: string | null;
}): void {
  const store = attemptPhaseContext.getStore();
  if (!store) return;
  const entry = store.retryDecisions.find((item) => item.retry === decision.retry);
  if (entry) markRetryDecisionDispatched(entry, decision.dispatchedAt, decision.connectionId);
}

/**
 * Record the physical upstream send that starts a pending retry decision. Called
 * at the provider HTTP send boundary, after concurrency admission and rate
 * limiting, so `dispatchDelayMs` covers the full decision-to-send delay and an
 * admission refusal leaves `dispatchedAt` null (#23917 review).
 */
export function notePhaseRetrySendStarted(at: number, connectionId?: string | null): void {
  const store = attemptPhaseContext.getStore();
  if (!store || !Number.isFinite(at)) return;
  const pending = store.retryDecisions.find((item) => item.dispatchedAt === null);
  if (pending) markRetryDecisionDispatched(pending, at, connectionId);
}

function pickTopLevel(
  selected: AttemptTiming | undefined,
  attempts: AttemptTiming[],
  field: TimestampField
): number | null {
  if (selected && selected[field] !== null) return selected[field];
  for (const attempt of attempts) {
    if (attempt[field] !== null) return attempt[field];
  }
  return null;
}

export function readPhaseTimingSnapshot(): PhaseTimingSnapshot | null {
  const store = attemptPhaseContext.getStore();
  if (!store) return null;
  const attempts = Array.from(store.attempts.values()).slice(0, MAX_ATTEMPTS);
  const selected = store.selectedAttemptKey
    ? store.attempts.get(store.selectedAttemptKey)
    : undefined;
  return parsePhaseTiming({
    version: 1,
    acceptedAt: store.acceptedAt,
    targetSelectedAt: store.targetSelectedAt,
    targetSelectionMs: Math.max(0, store.targetSelectedAt - store.selectionStartedAt),
    firstUpstreamByteAt: pickTopLevel(selected, attempts, "firstUpstreamByteAt"),
    firstParsedOutputAt: pickTopLevel(selected, attempts, "firstParsedOutputAt"),
    firstForwardedAt: pickTopLevel(selected, attempts, "firstForwardedAt"),
    firstForwardedOutputAt: pickTopLevel(selected, attempts, "firstForwardedOutputAt"),
    attempts: attempts.map((attempt) => ({
      attemptId: attempt.attemptId,
      attemptOrdinal: attempt.attemptOrdinal,
      groupId: attempt.groupId,
      connectionId: attempt.connectionId,
      startedAt: attempt.startedAt,
      endedAt: attempt.endedAt,
      firstUpstreamByteAt: attempt.firstUpstreamByteAt,
      firstParsedOutputAt: attempt.firstParsedOutputAt,
      firstForwardedAt: attempt.firstForwardedAt,
      firstForwardedOutputAt: attempt.firstForwardedOutputAt,
    })),
    classifierRuns: store.classifierRuns,
    retryDecisions: store.retryDecisions,
  });
}
