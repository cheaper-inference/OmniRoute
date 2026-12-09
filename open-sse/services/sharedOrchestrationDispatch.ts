import { AsyncLocalStorage } from "node:async_hooks";
import { deriveUsageEvidence, usableTokenCounter } from "../utils/usageEvidence.ts";
import { inheritModelAvailabilityEvidence } from "./modelAvailabilityResponse.ts";
import { isDefinitelyUnsentProviderResponse } from "./providerDispatchEvidence.ts";
import { randomUUID } from "node:crypto";
import {
  currentAgentRequestContext,
  opaqueAgentRef,
  type AgentActivityAttempt,
  type AgentRequestContext,
} from "./agentRequestContext.ts";
import { type SharedAttemptLease } from "./orchestrationTaskBudget.ts";
import {
  assertProfileWireEffort,
  type ProfileEffortResolution,
  type SerializedProfileEffort,
} from "./orchestration/profileEffort.ts";

type Destination = {
  provider: string;
  model: string;
  connectionId?: string | null;
  serializedEffort?: SerializedProfileEffort | null;
  wireMaxOutputTokens?: number;
};

type DispatchMetadata = Destination & {
  role?: string;
  phase?: string;
  target?: string;
  effectiveEffort?: string | null;
  effort?: ProfileEffortResolution | null;
  antigravityGeminiImplicit?: boolean;
};

type Pricing = {
  estimate(destination: Destination): Promise<number | null>;
  reconcile(
    destination: Destination,
    usage: Record<string, unknown>,
    reportedServiceTier?: string | null
  ): Promise<{ costUsd: number; source: string } | null>;
};

type Scope = {
  request: AgentRequestContext;
  target: DispatchMetadata;
  pricing: Pricing;
  abort: AbortController;
  signal: AbortSignal;
  initial: Attempt;
  latest?: Attempt;
  observedSends: number;
  open: Map<string, Attempt>;
  heartbeat?: ReturnType<typeof setInterval>;
};

type Attempt = {
  id: string;
  lease: SharedAttemptLease | null;
  destination: Destination;
  startedAt: number;
  estimatedCostUsd: number | null;
  ordinal: number;
  marked: boolean;
  ended: boolean;
  usageSeen: boolean;
};

type Call = { selected?: { scope: Scope; attempt: Attempt }; ambiguity: boolean };

const dispatches = new AsyncLocalStorage<Scope>();
const calls = new AsyncLocalStorage<Call>();
const byResponse = new WeakMap<object, Attempt>();

export function runWithSharedAttemptCall<T>(work: () => T): T {
  return currentAgentRequestContext() ? calls.run({ ambiguity: false }, work) : work();
}

/** A combined/reopened upstream stream can report aggregate usage without a single owner. */
export function markSharedAttemptUsageAmbiguous(): void {
  const call = calls.getStore();
  if (call) call.ambiguity = true;
}

export function retainSharedAttemptResponse(from: object, to: object): void {
  const attempt = byResponse.get(from);
  if (attempt && !byResponse.has(to)) byResponse.set(to, attempt);
}

function requestCacheControl(scope: Scope, destination: Destination) {
  if (destination.provider !== "antigravity" && destination.provider !== "agy") return "unknown";
  if (!/(?:^|\/)gemini[-_]/i.test(destination.model)) return "unsupported";
  return scope.target.antigravityGeminiImplicit ? "implicit-prefix" : "unknown";
}

function record(scope: Scope, attempt: Attempt, fields: Partial<AgentActivityAttempt> = {}): void {
  try {
    scope.request.activity?.recordAttempt({
      attemptId: attempt.id,
      provider: attempt.destination.provider,
      model: attempt.destination.model,
      startedAt: attempt.startedAt,
      role: scope.target.role,
      phase: scope.target.phase,
      target: scope.target.target,
      connectionRef: attempt.destination.connectionId
        ? opaqueAgentRef(scope.request.namespaceRef, attempt.destination.connectionId).slice(0, 24)
        : null,
      retryOrdinal: attempt.ordinal,
      effort: scope.target.effort,
      serializedEffort: attempt.destination.serializedEffort,
      cacheControl: requestCacheControl(scope, attempt.destination),
      estimatedCostUsd: attempt.estimatedCostUsd,
      ...fields,
    });
  } catch {
    // Activity is optional. Admission and its accounting are persisted separately.
  }
}

function reserve(
  scope: Omit<Scope, "initial">,
  destination: Destination,
  estimatedCostUsd: number | null,
  ordinal: number,
  retryOf?: string
): Attempt {
  scope.signal.throwIfAborted();
  const id = randomUUID();
  const lease =
    scope.request.admission?.reserve({
      id,
      requestId: scope.request.requestId,
      actorRef: scope.request.actorRef,
      parentActorRef: scope.request.parentActorRef,
      provider: destination.provider,
      model: destination.model,
      connectionRef: destination.connectionId
        ? opaqueAgentRef(scope.request.namespaceRef, destination.connectionId).slice(0, 24)
        : null,
      role: scope.target.role,
      phase: scope.target.phase,
      target: scope.target.target,
      effectiveEffort: scope.target.effectiveEffort,
      estimatedCostUsd,
      retryOf,
    }) ?? null;
  return {
    id,
    lease,
    destination,
    startedAt: Date.now(),
    estimatedCostUsd,
    ordinal,
    marked: false,
    ended: false,
    usageSeen: false,
  };
}

function markSent(scope: Scope, attempt: Attempt): void {
  scope.signal.throwIfAborted();
  if (attempt.lease) scope.request.admission?.beginSend(attempt.lease);
  attempt.marked = true;
  scope.open.set(attempt.id, attempt);
  record(scope, attempt, { reservationState: "possibly-billed" });
}

function beginHeartbeat(scope: Scope): void {
  if (!scope.request.admission || scope.heartbeat) return;
  scope.heartbeat = setInterval(() => {
    const leases = [...scope.open.values()].flatMap(({ lease }) => (lease ? [lease] : []));
    try {
      if (leases.length) scope.request.admission?.checkAndRenew(leases);
    } catch (error) {
      scope.abort.abort(error);
    }
  }, 1_000);
  scope.heartbeat.unref();
}

function maybeStopHeartbeat(scope: Scope): void {
  if (!scope.open.size && scope.heartbeat) {
    clearInterval(scope.heartbeat);
    scope.heartbeat = undefined;
  }
}

function finish(
  scope: Scope,
  attempt: Attempt,
  outcome: "completed" | "failed" | "canceled" | "deadline",
  status?: number,
  trustedLocalRefusal = false
): void {
  if (attempt.ended) return;
  attempt.ended = true;
  scope.open.delete(attempt.id);
  maybeStopHeartbeat(scope);
  try {
    if (attempt.lease) {
      scope.request.admission?.finish(attempt.lease, {
        outcome,
        status,
        definitelyUnsent: !attempt.marked,
        trustedLocalRefusal,
      });
    }
  } catch (error) {
    // Do not admit additional work on a store failure. The durable lease expires conservatively.
    scope.abort.abort(error);
  }
  record(scope, attempt, {
    endedAt: Date.now(),
    status: status ?? null,
    outcome,
    reservationState: attempt.marked && !trustedLocalRefusal ? "settled" : "released-unsent",
  });
}

function failureOutcome(scope: Scope): "failed" | "canceled" | "deadline" {
  if (!scope.signal.aborted) return "failed";
  const reason = scope.signal.reason;
  return reason?.name === "TimeoutError" || reason?.code === "shared_orchestration_deadline"
    ? "deadline"
    : "canceled";
}

function trackResponse(scope: Scope, attempt: Attempt, response: Response): Response {
  record(scope, attempt, { headersAt: Date.now(), status: response.status });
  byResponse.set(response, attempt);
  if (!response.body || !response.ok) {
    finish(scope, attempt, response.ok ? "completed" : "failed", response.status);
    return response;
  }
  const reader = response.body.getReader();
  let downstream: ReadableStreamDefaultController<Uint8Array>;
  const terminal = (outcome: "completed" | "failed" | "canceled" | "deadline") => {
    scope.signal.removeEventListener("abort", abort);
    finish(scope, attempt, outcome, response.status);
  };
  const abort = () => {
    const reason = scope.signal.reason ?? new DOMException("Request aborted", "AbortError");
    terminal(failureOutcome(scope));
    downstream.error(reason);
    void reader.cancel(reason).catch(() => {});
  };
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      downstream = controller;
      scope.signal.addEventListener("abort", abort, { once: true });
      if (scope.signal.aborted) abort();
    },
    async pull(controller) {
      try {
        const result = await reader.read();
        if (attempt.ended) return;
        if (result.done) {
          terminal("completed");
          controller.close();
        } else {
          controller.enqueue(result.value);
        }
      } catch (error) {
        if (attempt.ended) return;
        terminal(failureOutcome(scope));
        controller.error(error);
      }
    },
    async cancel(reason) {
      terminal("canceled");
      await reader.cancel(reason);
    },
  });
  const wrapped = new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
  Object.defineProperties(wrapped, {
    url: { value: response.url },
    redirected: { value: response.redirected },
    type: { value: response.type },
  });
  inheritModelAvailabilityEvidence(response, wrapped);
  byResponse.set(wrapped, attempt);
  return wrapped;
}

function resolveDispatchedResponse<T extends Response | { response: Response }>(
  scope: Scope,
  call: Call | undefined,
  result: T
): T {
  const response = result instanceof Response ? result : result.response;
  if (scope.observedSends === 0 && isDefinitelyUnsentProviderResponse(response)) {
    finish(scope, scope.initial, "failed", response.status, true);
    return result;
  }
  const tracked = byResponse.get(response);
  const selected =
    tracked ?? (scope.observedSends <= 1 ? (scope.latest ?? scope.initial) : undefined);
  if (call && selected) call.selected = { scope, attempt: selected };
  if (tracked || scope.observedSends) return result;
  const wrapped = trackResponse(scope, scope.initial, response);
  if (wrapped === response) return result;
  return (result instanceof Response ? wrapped : { ...result, response: wrapped }) as T;
}

/** Adapter admission occurs even if the implementation sends through an opaque SDK. */
export async function dispatchSharedOrchestration<T extends Response | { response: Response }>(
  target: DispatchMetadata,
  pricing: Pricing,
  signal: AbortSignal,
  execute: (signal: AbortSignal) => Promise<T>
): Promise<T> {
  const request = currentAgentRequestContext();
  if (!request || (!request.admission && !request.activity && !target.effort))
    return execute(signal);
  const abort = new AbortController();
  const activeSignal = AbortSignal.any([signal, abort.signal]);
  const estimate =
    request.activity || request.admission?.maxEstimatedCostUsd != null
      ? await pricing.estimate(target)
      : null;
  const initialScope = {
    request,
    target,
    pricing,
    abort,
    signal: activeSignal,
    observedSends: 0,
    open: new Map<string, Attempt>(),
  };
  const call = calls.getStore();
  if (call) call.selected = undefined;
  const initial = reserve(initialScope, target, estimate, 0);
  const scope: Scope = { ...initialScope, initial };
  record(scope, initial, { outcome: "running", reservationState: "reserved" });
  try {
    markSent(scope, initial);
    beginHeartbeat(scope);
    const result = await dispatches.run(scope, () => execute(activeSignal));
    return resolveDispatchedResponse(scope, call, result);
  } catch (error) {
    const outcome = failureOutcome(scope);
    scope.abort.abort(error);
    for (const attempt of scope.open.values()) finish(scope, attempt, outcome);
    finish(scope, initial, outcome);
    throw error;
  }
}

async function prepareWireAttempt(scope: Scope, destination: Destination): Promise<Attempt> {
  const ordinal = scope.observedSends++;
  if (ordinal > 0) {
    const previous = scope.latest ?? scope.initial;
    const estimate = await scope.pricing.estimate(destination);
    return reserve(scope, destination, estimate, ordinal, previous.id);
  }
  const attempt = scope.initial;
  const admission = scope.request.admission;
  const changed =
    destination.provider !== attempt.destination.provider ||
    destination.model !== attempt.destination.model;
  if (
    admission &&
    admission.maxEstimatedCostUsd !== null &&
    (changed || destination.wireMaxOutputTokens !== undefined)
  ) {
    const estimate = await scope.pricing.estimate(destination);
    if (attempt.lease) admission.reprice(attempt.lease, estimate);
    if (estimate !== null)
      attempt.estimatedCostUsd = Math.max(attempt.estimatedCostUsd ?? 0, estimate);
  }
  return attempt;
}

/** The first recorded wire send shares the adapter lease; subsequent sends reserve separately. */
export async function observeSharedOrchestrationSend(
  destination: Destination,
  send: () => Promise<Response>,
  retain?: (from: Response, to: Response) => void
): Promise<Response> {
  const scope = dispatches.getStore();
  if (!scope) return send();
  scope.signal.throwIfAborted();
  if (scope.target.effort && destination.serializedEffort !== undefined) {
    assertProfileWireEffort(
      scope.target.effort,
      destination.provider,
      destination.serializedEffort
    );
  }
  const attempt = await prepareWireAttempt(scope, destination);
  attempt.destination = destination;
  scope.latest = attempt;
  try {
    markSent(scope, attempt);
    beginHeartbeat(scope);
    const response = await send();
    const tracked = trackResponse(scope, attempt, response);
    if (tracked !== response) retain?.(response, tracked);
    return tracked;
  } catch (error) {
    finish(scope, attempt, failureOutcome(scope));
    throw error;
  }
}

export function captureSharedAttemptUsage(): (
  usage: unknown,
  status: number,
  reportedServiceTier?: string | null
) => void {
  const call = calls.getStore();
  return (rawUsage, status, reportedServiceTier) => {
    const selected = call?.selected;
    if (!selected || call.ambiguity || !rawUsage || typeof rawUsage !== "object") return;
    const { scope, attempt } = selected;
    if (attempt.usageSeen) return;
    attempt.usageSeen = true;
    const usage = rawUsage as Record<string, unknown>;
    const evidence = deriveUsageEvidence(usage);
    const exact = usableTokenCounter(usage.cost_usd) || usableTokenCounter(usage.cost_in_usd_ticks);
    const metered =
      status < 400 && evidence.input.source === "reported" && evidence.output.source === "reported";
    const priced =
      exact || metered
        ? scope.pricing.reconcile(attempt.destination, usage, reportedServiceTier)
        : Promise.resolve(null);
    void priced
      .catch(() => null)
      .then((price) => {
        if (attempt.lease) {
          try {
            scope.request.admission?.reconcile(attempt.lease, { costUsd: price?.costUsd ?? null });
          } catch (error) {
            scope.abort.abort(error);
          }
        }
        record(scope, attempt, {
          status,
          usage,
          costUsd: price?.costUsd ?? null,
          pricingSource: price?.source ?? null,
        });
      });
  };
}
