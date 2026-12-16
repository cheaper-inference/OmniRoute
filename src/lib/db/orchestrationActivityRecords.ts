import type {
  ActivityAttempt,
  ActivityCacheControl,
  ActivityEffort,
  ActivityGatewayCache,
  ActivityOutcome,
  ActivityRequest,
  ActivityRequestLimits,
} from "@omniroute/open-sse/services/orchestrationActivityTypes.ts";
import { readActivityUsage } from "./orchestrationActivityUsage";

export type ActivityRequestStart = {
  ownerId: string;
  requestId: string;
  bindingId?: string | null;
  actorRef?: string | null;
  parentActorRef?: string | null;
  correlationSource?: string | null;
  parentageSource?: string | null;
  profileId?: string | null;
  profileRevision?: number | null;
  policyRevision?: number | null;
  requestClass?: string | null;
  route?: string | null;
  requestLimits?: ActivityRequestLimits | null;
  startedAt: number;
  noLog?: boolean;
};

export type ActivityRequestFinish = {
  endedAt: number;
  status?: number | null;
  outcome?: ActivityOutcome;
  gatewayCache?: ActivityGatewayCache;
};

export type ActivityAttemptObservation = {
  ownerId: string;
  requestId: string;
  attemptId: string;
  provider: string;
  model: string;
  startedAt: number;
  role?: string | null;
  phase?: string | null;
  target?: string | null;
  connectionRef?: string | null;
  effort?: ActivityEffort | null;
  retryOrdinal?: number | null;
  headersAt?: number | null;
  endedAt?: number | null;
  status?: number | null;
  outcome?: ActivityOutcome;
  reservationState?: string | null;
  cacheControl?: ActivityCacheControl;
  usage?: unknown;
  estimatedCostUsd?: number | null;
  costUsd?: number | null;
  pricingSource?: string | null;
};

const safeScalar = /^[A-Za-z0-9][A-Za-z0-9_.:/@+\-]{0,159}$/;
const safeReference = /^[A-Za-z0-9_\-]{1,128}$/;

export const activityRef = (value: unknown) =>
  typeof value === "string" && safeReference.test(value) ? value : null;

const scalar = (value: unknown) =>
  typeof value === "string" && safeScalar.test(value) ? value : null;

const number = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;

const effortValue = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) ? value : scalar(value);

export function createActivityRequest(
  input: ActivityRequestStart
): Omit<ActivityRequest, "attempts"> {
  return {
    id: input.requestId,
    actorRef: activityRef(input.actorRef),
    parentActorRef: activityRef(input.parentActorRef),
    correlationSource: scalar(input.correlationSource),
    parentageSource: scalar(input.parentageSource),
    profileId: activityRef(input.profileId),
    profileRevision: number(input.profileRevision),
    policyRevision: number(input.policyRevision),
    requestClass: scalar(input.requestClass),
    route: scalar(input.route),
    requestLimits: input.requestLimits
      ? {
          maxUpstreamCalls: number(input.requestLimits.maxUpstreamCalls),
          maxDurationMs: number(input.requestLimits.maxDurationMs),
          maxEstimatedCostUsd: number(input.requestLimits.maxEstimatedCostUsd),
        }
      : null,
    startedAt: input.startedAt,
    endedAt: null,
    status: null,
    outcome: "active",
    gatewayCache: "unknown",
  };
}

function copyActivityEffort(effort: ActivityEffort | null | undefined): ActivityEffort | null {
  if (!effort) return null;
  const parameter = scalar(effort.serializedEffort?.parameter);
  const value = effortValue(effort.serializedEffort?.value);
  const reason = scalar(effort.policyAdjustment?.reason);
  return {
    callerEffort: scalar(effort.callerEffort),
    roleMode: effort.roleMode,
    requestedEffort: scalar(effort.requestedEffort),
    effectiveEffort: scalar(effort.effectiveEffort),
    effortSource: effort.effortSource,
    policyAdjustment: reason
      ? {
          requested: scalar(effort.policyAdjustment?.requested),
          effective: scalar(effort.policyAdjustment?.effective),
          reason,
        }
      : null,
    serializedEffort: parameter && value !== null ? { parameter, value } : null,
    providerConfirmation: effortValue(effort.providerConfirmation),
  };
}

function meterObservation(
  input: ActivityAttemptObservation,
  previous?: ActivityAttempt
): Pick<ActivityAttempt, "usage" | "cacheReadEvidence"> {
  if (input.usage == null && previous) {
    return { usage: previous.usage, cacheReadEvidence: previous.cacheReadEvidence };
  }
  return readActivityUsage(input.usage);
}

function keepAttemptField<T>(next: T | null, previous: T | null | undefined): T | null {
  return next ?? previous ?? null;
}

export function mergeActivityAttempt(
  input: ActivityAttemptObservation,
  previous?: ActivityAttempt
): ActivityAttempt {
  const prior: Partial<ActivityAttempt> = previous ?? {};
  return {
    id: input.attemptId,
    provider: scalar(input.provider) ?? "unknown",
    model: scalar(input.model) ?? "unknown",
    role: keepAttemptField(scalar(input.role), prior.role),
    phase: keepAttemptField(scalar(input.phase), prior.phase),
    target: keepAttemptField(scalar(input.target), prior.target),
    connectionRef: keepAttemptField(activityRef(input.connectionRef), prior.connectionRef),
    effort: keepAttemptField(copyActivityEffort(input.effort), prior.effort),
    retryOrdinal: keepAttemptField(number(input.retryOrdinal), prior.retryOrdinal),
    startedAt: prior.startedAt ?? input.startedAt,
    headersAt: prior.headersAt ?? number(input.headersAt),
    endedAt: prior.endedAt ?? number(input.endedAt),
    status: keepAttemptField(number(input.status), prior.status),
    outcome:
      previous?.endedAt != null ? previous.outcome : (input.outcome ?? prior.outcome ?? "active"),
    reservationState: keepAttemptField(scalar(input.reservationState), prior.reservationState),
    cacheControl: input.cacheControl ?? prior.cacheControl ?? "unknown",
    ...meterObservation(input, previous),
    estimatedCostUsd: keepAttemptField(number(input.estimatedCostUsd), prior.estimatedCostUsd),
    costUsd: keepAttemptField(number(input.costUsd), prior.costUsd),
    pricingSource: keepAttemptField(scalar(input.pricingSource), prior.pricingSource),
  };
}
