import { AsyncLocalStorage } from "node:async_hooks";
import { createHash, randomUUID } from "node:crypto";

import { recordOrchestrationAttempt } from "./combo/decisionTrace.ts";
import type { OrchestrationReasoning } from "./combo/orchestrationRoles.ts";
import { OrchestrationLimitError } from "./orchestrationLimitError.ts";
import { captureSharedAttemptUsage } from "./sharedOrchestrationDispatch.ts";
import { withinUniversalOrchestration } from "./universalOrchestrationScope.ts";

export { OrchestrationLimitError };

export type OrchestrationLimits = {
  maxUpstreamCalls?: number;
  maxDurationMs?: number;
  maxEstimatedCostUsd?: number;
};

export type OrchestrationPhase = {
  role: "planner" | "executor" | "reviewer";
  phase: "plan" | "execute" | "finalize" | "review" | "revise";
  target: string;
  requestedEffort?: string;
  profileReasoning?: OrchestrationReasoning;
  fallbackReason?: string;
};

export type OrchestrationAttempt = OrchestrationPhase & {
  id: string;
  provider: string;
  model: string;
  connectionRef: string | null;
  configRef: string | null;
  effectiveEffort: string | null;
  startedAt: number;
  endedAt: number | null;
  status: number | null;
  outcome: "completed" | "failed" | "canceled" | "deadline" | null;
  estimatedCostUsd: number | null;
  reportedUsage: Record<string, number> | null;
  costUsd: number | null;
  pricingSource: "catalog-estimate" | "catalog-usage" | "provider-reported" | null;
};

type PricedUsage = {
  costUsd: number;
  source: "catalog-usage" | "provider-reported";
};

type AttemptIdentity = {
  provider: string;
  model: string;
  connectionId?: string | null;
  effectiveEffort?: string | null;
};

type RequestBudget = {
  readonly maxCalls: number;
  readonly maxCost?: number;
  readonly deadlineAt: number;
  readonly signal: AbortSignal;
  readonly invocationId?: string;
  readonly configRef: string | null;
  calls: number;
  reservedCost: number;
  reconciliations: Set<Promise<void>>;
};

type PriceOrchestrationUsage = (
  usage: Record<string, unknown>,
  reportedServiceTier?: string | null
) => Promise<PricedUsage | null>;

type CallReceipt = {
  attempt?: OrchestrationAttempt;
  priceUsage?: PriceOrchestrationUsage;
};

type Scope = { budget: RequestBudget; phase?: OrchestrationPhase; call?: CallReceipt };

type ProviderScope = {
  first: OrchestrationAttempt;
  firstSend: boolean;
  latest: OrchestrationAttempt;
  estimatedCost: number | null;
};

const requests = new AsyncLocalStorage<Scope>();
const providers = new AsyncLocalStorage<ProviderScope>();
const responseAttempts = new WeakMap<Response, OrchestrationAttempt>();

function opaqueRef(value?: string | null): string | null {
  return value ? createHash("sha256").update(value).digest("hex").slice(0, 20) : null;
}

function safeField(value: string): string {
  return value.slice(0, 160);
}

export function orchestrationRequestActive(): boolean {
  return requests.getStore() !== undefined;
}

export function currentOrchestrationPhase(): OrchestrationPhase | undefined {
  return requests.getStore()?.phase;
}

export function currentOrchestrationInvocationId(): string | undefined {
  const scope = requests.getStore();
  return scope?.phase ? scope.budget.invocationId : undefined;
}

export function orchestrationCacheScope(): string | null {
  const scope = requests.getStore();
  if (!scope?.phase || !scope.budget.configRef) return null;
  return opaqueRef(
    JSON.stringify([
      scope.budget.configRef,
      scope.phase.role,
      scope.phase.phase,
      scope.phase.target,
      scope.phase.requestedEffort ?? null,
    ])
  );
}

export function withOrchestrationSignal(signal?: AbortSignal | null): AbortSignal | undefined {
  const request = requests.getStore()?.budget.signal;
  if (!request) return signal ?? undefined;
  return !signal || signal === request ? request : AbortSignal.any([signal, request]);
}

export function runWithOrchestrationRequest<T>(
  limits: OrchestrationLimits | undefined,
  clientSignal: AbortSignal | null | undefined,
  work: (signal: AbortSignal) => T,
  options: { invocationId?: string; configIdentity?: string } = {}
): T {
  const duration = limits?.maxDurationMs ?? 180_000;
  const deadlineSignal = AbortSignal.timeout(duration);
  const signal = clientSignal ? AbortSignal.any([clientSignal, deadlineSignal]) : deadlineSignal;
  return requests.run(
    {
      budget: {
        maxCalls: limits?.maxUpstreamCalls ?? 16,
        maxCost: limits?.maxEstimatedCostUsd,
        deadlineAt: Date.now() + duration,
        signal,
        invocationId: options.invocationId,
        configRef: opaqueRef(options.configIdentity),
        calls: 0,
        reservedCost: 0,
        reconciliations: new Set(),
      },
    },
    () => withinUniversalOrchestration(() => work(signal))
  );
}

export function runWithOrchestrationPhase<T>(phase: OrchestrationPhase, work: () => T): T {
  const scope = requests.getStore();
  if (!scope) return work();
  checkDeadline(scope.budget);
  return requests.run({ budget: scope.budget, phase }, work);
}

export function runWithOrchestrationCall<T>(work: () => T): T {
  const scope = requests.getStore();
  return scope?.phase ? requests.run({ ...scope, call: {} }, work) : work();
}

function checkDeadline(budget: RequestBudget): void {
  if (Date.now() >= budget.deadlineAt || budget.signal.reason?.name === "TimeoutError") {
    throw new OrchestrationLimitError(
      504,
      "orchestration_deadline",
      "Orchestration deadline reached."
    );
  }
  if (budget.signal.aborted) {
    throw new OrchestrationLimitError(499, "orchestration_canceled", "Orchestration was canceled.");
  }
}

function reserve(
  scope: Scope & { phase: OrchestrationPhase },
  metadata: AttemptIdentity,
  estimatedCost: number | null
): OrchestrationAttempt {
  const { budget, phase } = scope;
  checkDeadline(budget);
  if (budget.calls >= budget.maxCalls) {
    throw new OrchestrationLimitError(
      429,
      "orchestration_call_limit",
      "Orchestration upstream call limit reached."
    );
  }
  if (budget.maxCost !== undefined) {
    if (estimatedCost === null || !Number.isFinite(estimatedCost) || estimatedCost < 0) {
      throw new OrchestrationLimitError(
        422,
        "orchestration_price_unavailable",
        "Estimated cost is unavailable for the selected orchestration target."
      );
    }
    if (budget.reservedCost + estimatedCost > budget.maxCost) {
      throw new OrchestrationLimitError(
        429,
        "orchestration_cost_limit",
        "The orchestration estimated cost allowance cannot admit this attempt."
      );
    }
    budget.reservedCost += estimatedCost;
  }
  budget.calls += 1;
  const attempt: OrchestrationAttempt = {
    role: phase.role,
    phase: phase.phase,
    target: safeField(phase.target),
    requestedEffort: phase.requestedEffort ? safeField(phase.requestedEffort) : undefined,
    fallbackReason: phase.fallbackReason ? safeField(phase.fallbackReason) : undefined,
    id: randomUUID(),
    provider: safeField(metadata.provider),
    model: safeField(metadata.model),
    connectionRef: opaqueRef(metadata.connectionId),
    configRef: budget.configRef,
    effectiveEffort: metadata.effectiveEffort ? safeField(metadata.effectiveEffort) : null,
    startedAt: Date.now(),
    endedAt: null,
    status: null,
    outcome: null,
    estimatedCostUsd: estimatedCost,
    reportedUsage: null,
    costUsd: null,
    pricingSource: estimatedCost === null ? null : "catalog-estimate",
  };
  if (budget.invocationId) recordOrchestrationAttempt(budget.invocationId, attempt);
  return attempt;
}

function attemptOutcome(
  signal: AbortSignal,
  status: number | null
): NonNullable<OrchestrationAttempt["outcome"]> {
  if (signal.aborted) return signal.reason?.name === "TimeoutError" ? "deadline" : "canceled";
  return status !== null && status < 400 ? "completed" : "failed";
}

function complete(
  attempt: OrchestrationAttempt,
  response: Response | null,
  signal: AbortSignal
): void {
  attempt.endedAt = Date.now();
  attempt.status = response?.status ?? null;
  attempt.outcome = attemptOutcome(signal, response?.status ?? null);
  if (response) responseAttempts.set(response, attempt);
}

function executorResponse(value: unknown): Response | null {
  if (value instanceof Response) return value;
  const response = (value as { response?: unknown } | null)?.response;
  return response instanceof Response ? response : null;
}

export async function runWithOrchestrationProvider<T>(
  metadata: AttemptIdentity,
  estimateCost: () => Promise<number | null>,
  priceUsage: PriceOrchestrationUsage,
  execute: () => Promise<T>
): Promise<T> {
  const scope = requests.getStore();
  if (!scope?.phase) return execute();
  const active = { ...scope, phase: scope.phase };
  checkDeadline(scope.budget);
  const estimatedCost = scope.budget.maxCost === undefined ? null : await estimateCost();
  await Promise.all(scope.budget.reconciliations);
  const first = reserve(active, metadata, estimatedCost);
  const providerScope = { first, firstSend: true, latest: first, estimatedCost };
  try {
    const result = await providers.run(providerScope, execute);
    const response = executorResponse(result);
    const chosen = (response && responseAttempts.get(response)) || providerScope.latest;
    if (chosen.endedAt === null) complete(chosen, response, scope.budget.signal);
    if (scope.call) Object.assign(scope.call, { attempt: chosen, priceUsage });
    return result;
  } catch (error) {
    if (providerScope.latest.endedAt === null)
      complete(providerScope.latest, null, scope.budget.signal);
    throw error;
  }
}

/** An observed first HTTP send reuses the adapter attempt. Every retry reserves its own slot. */
export async function observeOrchestrationHttpSend(
  metadata: AttemptIdentity,
  send: () => Promise<Response>
): Promise<Response> {
  const scope = requests.getStore();
  const dispatch = providers.getStore();
  if (!scope?.phase || !dispatch) return send();
  checkDeadline(scope.budget);
  const attempt = dispatch.firstSend
    ? dispatch.first
    : reserve({ ...scope, phase: scope.phase }, metadata, dispatch.estimatedCost);
  dispatch.firstSend = false;
  dispatch.latest = attempt;
  attempt.provider = safeField(metadata.provider);
  attempt.model = safeField(metadata.model);
  attempt.connectionRef = opaqueRef(metadata.connectionId);
  try {
    const response = await send();
    complete(attempt, response, scope.budget.signal);
    return response;
  } catch (error) {
    complete(attempt, null, scope.budget.signal);
    throw error;
  }
}

const USAGE_FIELDS = [
  "input_tokens",
  "prompt_tokens",
  "output_tokens",
  "completion_tokens",
  "total_tokens",
  "cache_read_input_tokens",
  "cache_creation_input_tokens",
  "reasoning_tokens",
] as const;

/** Capture within the logical call so delayed stream callbacks update its selected send. */
export function captureOrchestrationUsage(): (
  usage: unknown,
  status: number,
  reportedServiceTier?: string | null
) => void {
  const scope = requests.getStore();
  const recordSharedUsage = captureSharedAttemptUsage();
  return (value, status, reportedServiceTier) => {
    recordSharedUsage(value, status, reportedServiceTier);
    const attempt = scope?.call?.attempt;
    if (!scope || !attempt || attempt.reportedUsage !== null) return;
    attempt.status = status;
    attempt.endedAt = Date.now();
    attempt.outcome = attemptOutcome(scope.budget.signal, status);
    if (!value || typeof value !== "object") return;
    const usage = value as Record<string, unknown>;
    const counts: Record<string, number> = {};
    for (const key of USAGE_FIELDS) {
      const field = usage[key];
      if (typeof field === "number" && Number.isFinite(field) && field >= 0) counts[key] = field;
    }
    if (!Object.keys(counts).length) return;
    attempt.reportedUsage = counts;
    const priceUsage = scope.call?.priceUsage;
    if (!priceUsage) return;
    const pending = priceUsage(usage, reportedServiceTier)
      .then((price) => {
        if (!price || !Number.isFinite(price.costUsd) || price.costUsd < 0) return;
        const { costUsd, source } = price;
        attempt.costUsd = costUsd;
        attempt.pricingSource = source;
        if (attempt.estimatedCostUsd !== null) {
          scope.budget.reservedCost += costUsd - attempt.estimatedCostUsd;
        }
      })
      .catch(() => undefined)
      .finally(() => scope.budget.reconciliations.delete(pending));
    scope.budget.reconciliations.add(pending);
  };
}
