import { OrchestrationLimitError } from "./orchestrationLimitError.ts";

export const SHARED_ORCHESTRATION_DEFAULTS = {
  maxUpstreamCalls: 64,
  maxDurationMs: 900_000,
  maxConcurrentAttempts: 4,
} as const;

export const SHARED_ORCHESTRATION_CAPS = {
  maxUpstreamCalls: 4096,
  maxDurationMs: 86_400_000,
  maxConcurrentAttempts: 64,
  maxEstimatedCostUsd: 100_000,
} as const;

/** Maximum time a crashed worker can retain a live gateway attempt slot. */
export const SHARED_ORCHESTRATION_LEASE_MS = 30_000;

export type SharedOrchestrationPolicy =
  | { mode: "off" | "observe" | "managed-task-enforcement" }
  | {
      mode: "native-prompt-enforcement";
      maxUpstreamCalls?: number;
      maxDurationMs?: number;
      maxConcurrentAttempts?: number;
      maxEstimatedCostUsd?: number;
      unattributed?: "reject";
    };

export type SharedOrchestrationAttempt = {
  id: string;
  requestId: string;
  actorRef?: string | null;
  parentActorRef?: string | null;
  provider: string;
  model: string;
  connectionRef?: string | null;
  role?: string | null;
  phase?: string | null;
  target?: string | null;
  requestedEffort?: string | null;
  effectiveEffort?: string | null;
  estimatedCostUsd: number | null;
  retryOf?: string | null;
};

export type SharedAttemptLease = Readonly<{
  attemptId: string;
  fence: number;
  expiresAt: number;
}>;

export type SharedAttemptFinish = {
  outcome: "completed" | "failed" | "canceled" | "deadline";
  status?: number | null;
  definitelyUnsent?: boolean;
  /** Server-owned evidence that the adapter refused before sending inference. */
  trustedLocalRefusal?: boolean;
};

export type SharedAttemptReconciliation = {
  /** An absolute charge for this attempt as observed so far. */
  costUsd: number | null;
  usage?: Record<string, number> | null;
  /** Monotonically increasing position of a cumulative usage observation. */
  sequence?: number;
};

export class SharedOrchestrationLimitError extends OrchestrationLimitError {
  constructor(status: number, code: string, message: string) {
    super(status, code, message);
    this.name = "SharedOrchestrationLimitError";
  }
}

/** App-owned adapter for an authenticated, immutable task binding. */
export interface SharedOrchestrationAdmission {
  readonly scopeId: string;
  readonly mode: "observe" | "native-prompt-enforcement";
  readonly deadlineAt: number | null;
  readonly maxEstimatedCostUsd: number | null;
  reserve(attempt: SharedOrchestrationAttempt): SharedAttemptLease;
  /** Call immediately before any work that may transmit bytes. */
  beginSend(lease: SharedAttemptLease): void;
  /** Increase a reservation if the final wire destination has a higher estimate. */
  reprice(lease: SharedAttemptLease, estimatedCostUsd: number | null): void;
  finish(lease: SharedAttemptLease, result: SharedAttemptFinish): void;
  reconcile(lease: SharedAttemptLease, result: SharedAttemptReconciliation): void;
  /** Revalidate the task fence and renew this request's active attempts. */
  checkAndRenew(leases: readonly SharedAttemptLease[]): void;
}
