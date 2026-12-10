export type ActivityOutcome = "active" | "completed" | "failed" | "canceled" | "deadline";
export type ActivityGatewayCache = "hit" | "miss" | "bypassed" | "unknown";
export type ActivityCacheControl = "explicit" | "implicit-prefix" | "unsupported" | "unknown";
export type ActivityCacheRead = "positive" | "zero" | "unreported" | "invalid";

export type ActivityEffort = {
  callerEffort?: string | null;
  roleMode?: "inherit" | "explicit" | "provider-default" | null;
  requestedEffort?: string | null;
  effectiveEffort?: string | null;
  effortSource?: "role" | "caller" | "target-preset" | "provider-default" | "unknown";
  policyAdjustment?: {
    requested: string | null;
    effective: string | null;
    reason: string;
  } | null;
  serializedEffort?: { parameter: string; value: string | number } | null;
  providerConfirmation?: string | number | null;
};

export type ActivityUsage = {
  inputTokens: number | null;
  outputTokens: number | null;
  cacheReadTokens: number | null;
  cacheWriteTokens: number | null;
  reasoningTokens: number | null;
};

export type ActivityRequestLimits = {
  maxUpstreamCalls?: number | null;
  maxDurationMs?: number | null;
  maxEstimatedCostUsd?: number | null;
};

export type ActivityAttempt = {
  id: string;
  role: string | null;
  phase: string | null;
  target: string | null;
  provider: string;
  model: string;
  connectionRef: string | null;
  effort: ActivityEffort | null;
  retryOrdinal: number | null;
  startedAt: number;
  headersAt: number | null;
  endedAt: number | null;
  status: number | null;
  outcome: ActivityOutcome;
  reservationState: string | null;
  cacheControl: ActivityCacheControl;
  cacheReadEvidence: ActivityCacheRead;
  usage: ActivityUsage | null;
  estimatedCostUsd: number | null;
  costUsd: number | null;
  pricingSource: string | null;
};

export type ActivityRequest = {
  id: string;
  actorRef: string | null;
  parentActorRef: string | null;
  correlationSource: string | null;
  parentageSource: string | null;
  profileId: string | null;
  profileRevision: number | null;
  policyRevision: number | null;
  requestClass: string | null;
  route: string | null;
  requestLimits: ActivityRequestLimits | null;
  startedAt: number;
  endedAt: number | null;
  status: number | null;
  outcome: ActivityOutcome;
  gatewayCache: ActivityGatewayCache;
  attempts: ActivityAttempt[];
};

export type ActivityScope = {
  id: string;
  kind: "binding" | "request";
  state: string;
  mode: string | null;
  deadlineAt: number | null;
  maxUpstreamCalls: number | null;
  maxConcurrentAttempts: number | null;
  maxEstimatedCostUsd: number | null;
  attemptsConsumed: number | null;
  attemptsReserved: number | null;
  activeLeases: number | null;
  knownCostAttempts: number | null;
  knownCostUsd: number | null;
  unknownCostAttempts: number | null;
  outstandingEstimateUsd: number | null;
};

export type ActivityCoverage = {
  requests: number;
  attempts: number;
  knownUsageAttempts: number;
  knownCostAttempts: number;
  knownUsage: ActivityUsage;
  knownCostUsd: number | null;
};

export type OrchestrationActivitySnapshot = {
  scope: ActivityScope;
  requests: ActivityRequest[];
  coverage: ActivityCoverage;
  serverTime: number;
  updatedAt: number;
  nextCursor: string | null;
  attemptsTruncated: boolean;
};

export type OrchestrationActivityQuery = {
  bindingId?: string;
  requestId?: string;
  limit?: number;
  cursor?: string;
};
