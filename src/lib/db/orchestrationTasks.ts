import { isAbsolute } from "node:path";
import {
  SHARED_ORCHESTRATION_CAPS,
  SHARED_ORCHESTRATION_DEFAULTS,
  SHARED_ORCHESTRATION_LEASE_MS,
  SharedOrchestrationLimitError,
  type SharedAttemptFinish,
  type SharedAttemptLease,
  type SharedOrchestrationAdmission,
  type SharedOrchestrationPolicy,
} from "@omniroute/open-sse/services/orchestrationTaskBudget.ts";
import type { SqliteAdapter } from "./adapters/types";
import { getDbInstance } from "./core";

const NANOS_PER_DOLLAR = 1_000_000_000;
type BudgetMode = SharedOrchestrationAdmission["mode"];
type TaskKey = { bindingId: string; ownerId: string };
type BudgetScope = {
  binding_id: string;
  mode: BudgetMode;
  bound_at: number;
  deadline_at: number | null;
  max_upstream_calls: number | null;
  max_concurrent_attempts: number | null;
  max_estimated_cost_nanos: number | null;
  state: "active" | "cancelled" | "expired";
  fence: number;
};
type AttemptRow = {
  attempt_id: string;
  fence: number;
  state: "reserved" | "dispatching" | "finished" | "refunded";
  lease_expires_at: number;
  estimated_cost_nanos: number | null;
  actual_cost_nanos: number | null;
};
type BudgetTotals = {
  consumed: number;
  reserved: number;
  active: number;
  known_cost_nanos: number;
  known_cost_count: number;
  unknown_cost_count: number;
  outstanding_estimate_nanos: number;
};
type BudgetLimits = Pick<
  BudgetScope,
  "deadline_at" | "max_upstream_calls" | "max_concurrent_attempts" | "max_estimated_cost_nanos"
>;
type StoreOptions = { database?: () => SqliteAdapter; now?: () => number };

export type OrchestrationTaskBudgetSummary = {
  scopeId: string;
  mode: BudgetMode;
  state: BudgetScope["state"] | "exhausted";
  fence: number;
  boundAt: number;
  deadlineAt: number | null;
  maxUpstreamCalls: number | null;
  maxConcurrentAttempts: number | null;
  maxEstimatedCostUsd: number | null;
  attemptsConsumed: number;
  attemptsReserved: number;
  activeLeases: number;
  knownCostUsd: number;
  knownCostAttempts: number;
  unknownCostAttempts: number;
  outstandingEstimateUsd: number;
};

function limit(status: number, code: string, message: string): SharedOrchestrationLimitError {
  return new SharedOrchestrationLimitError(status, `shared_orchestration_${code}`, message);
}

export function supportsSharedOrchestrationDatabase(db: SqliteAdapter): boolean {
  return (
    db.open &&
    isAbsolute(db.name) &&
    (db.driver === "better-sqlite3" || db.driver === "node:sqlite")
  );
}

function supportedDatabase(database: () => SqliteAdapter): SqliteAdapter {
  const db = database();
  if (!db.open) throw limit(503, "unavailable", "Shared orchestration storage is unavailable.");
  if (!supportsSharedOrchestrationDatabase(db)) {
    throw limit(
      503,
      "unsupported_store",
      "Shared orchestration requires a common file-backed SQLite store."
    );
  }
  return db;
}

function immediate<T>(db: SqliteAdapter, operation: () => T | SharedOrchestrationLimitError): T {
  const transaction: { result?: T | SharedOrchestrationLimitError } = {};
  try {
    db.immediate(() => {
      transaction.result = operation();
    });
  } catch {
    throw limit(503, "unavailable", "Shared orchestration storage is unavailable.");
  }
  if (transaction.result instanceof SharedOrchestrationLimitError) throw transaction.result;
  if (transaction.result === undefined) {
    throw limit(503, "unavailable", "Shared orchestration storage is unavailable.");
  }
  return transaction.result;
}

function connect(database: () => SqliteAdapter): SqliteAdapter {
  try {
    return supportedDatabase(database);
  } catch (error) {
    if (error instanceof SharedOrchestrationLimitError) throw error;
    throw limit(503, "unavailable", "Shared orchestration storage is unavailable.");
  }
}

function readScope(db: SqliteAdapter, key: TaskKey): BudgetScope | undefined {
  return db
    .prepare<BudgetScope>(
      "SELECT * FROM orchestration_task_budgets WHERE binding_id = ? AND owner_id = ?"
    )
    .get(key.bindingId, key.ownerId);
}

function expiry(scope: BudgetScope, now: number): number {
  return Math.min(now + SHARED_ORCHESTRATION_LEASE_MS, scope.deadline_at ?? Infinity);
}

function pastDeadline(scope: BudgetScope, now: number): boolean {
  return scope.deadline_at !== null && now >= scope.deadline_at;
}

function expireScope(db: SqliteAdapter, scope: BudgetScope, now: number): BudgetScope {
  if (scope.state !== "active" || !pastDeadline(scope, now)) return scope;
  db.prepare(
    `UPDATE orchestration_task_budgets SET state = 'expired', fence = fence + 1, closed_at = ?
      WHERE binding_id = ?`
  ).run(now, scope.binding_id);
  return { ...scope, state: "expired", fence: scope.fence + 1 };
}

function activeScope(
  db: SqliteAdapter,
  key: TaskKey,
  now: number
): BudgetScope | SharedOrchestrationLimitError {
  const row = readScope(db, key);
  if (!row) return limit(403, "forbidden", "The orchestration scope is unavailable.");
  const scope = expireScope(db, row, now);
  if (scope.state === "expired") {
    return limit(504, "deadline", "The orchestration task deadline has elapsed.");
  }
  if (scope.state === "cancelled") {
    return limit(499, "cancelled", "The orchestration task was cancelled.");
  }
  return scope;
}

function reapLeases(db: SqliteAdapter, scope: BudgetScope, now: number): void {
  // A reserved lease could never transmit. A crashed dispatcher may have sent.
  db.prepare(
    `UPDATE orchestration_task_attempts
        SET state = CASE state WHEN 'reserved' THEN 'refunded' ELSE 'finished' END,
            outcome = 'lease_expired', finished_at = ?
      WHERE binding_id = ? AND state IN ('reserved', 'dispatching') AND lease_expires_at <= ?`
  ).run(now, scope.binding_id, now);
}

function totals(db: SqliteAdapter, scope: BudgetScope, now: number): BudgetTotals {
  const row = db
    .prepare<BudgetTotals>(
      `SELECT
       COUNT(*) FILTER (WHERE state IN ('dispatching', 'finished')) AS consumed,
       COUNT(*) FILTER (WHERE state = 'reserved') AS reserved,
       COUNT(*) FILTER (WHERE state IN ('reserved', 'dispatching') AND lease_expires_at > ?) AS active,
       COALESCE(SUM(CAST(actual_cost_nanos AS REAL)), 0) AS known_cost_nanos,
       COUNT(actual_cost_nanos) AS known_cost_count,
       COUNT(*) FILTER (WHERE state IN ('dispatching', 'finished') AND actual_cost_nanos IS NULL)
         AS unknown_cost_count,
       COALESCE(SUM(CAST(estimated_cost_nanos AS REAL)) FILTER (WHERE actual_cost_nanos IS NULL), 0)
         AS outstanding_estimate_nanos
     FROM orchestration_task_attempts
     WHERE binding_id = ? AND state <> 'refunded' AND (state <> 'reserved' OR lease_expires_at > ?)`
    )
    .get(now, scope.binding_id, now);
  if (!row) throw new Error("Missing shared orchestration totals.");
  return row;
}

function monetaryNanos(costUsd: number | null): number | null {
  if (costUsd === null || !Number.isFinite(costUsd) || costUsd < 0) return null;
  const nanos = Math.ceil(costUsd * NANOS_PER_DOLLAR);
  return Number.isSafeInteger(nanos) ? nanos : null;
}

function budgetLimit(cap: number | null, used: number, next: number | null) {
  if (cap === null) return null;
  if (next === null) {
    return limit(
      422,
      "price_unavailable",
      "A price estimate is required for this orchestration task."
    );
  }
  if (used + next > cap) {
    return limit(429, "cost_limit", "The orchestration task cost limit was reached.");
  }
  return null;
}

function validRange(value: number, min: number, max: number): boolean {
  return Number.isSafeInteger(value) && value >= min && value <= max;
}

function limits(policy: SharedOrchestrationPolicy, boundAt: number): BudgetLimits {
  if (policy.mode !== "native-prompt-enforcement") {
    return {
      deadline_at: null,
      max_upstream_calls: null,
      max_concurrent_attempts: null,
      max_estimated_cost_nanos: null,
    };
  }
  const attemptCap = policy.maxUpstreamCalls ?? SHARED_ORCHESTRATION_DEFAULTS.maxUpstreamCalls;
  const duration = policy.maxDurationMs ?? SHARED_ORCHESTRATION_DEFAULTS.maxDurationMs;
  const concurrency =
    policy.maxConcurrentAttempts ?? SHARED_ORCHESTRATION_DEFAULTS.maxConcurrentAttempts;
  const cost = policy.maxEstimatedCostUsd;
  if (
    !validRange(attemptCap, 1, SHARED_ORCHESTRATION_CAPS.maxUpstreamCalls) ||
    !validRange(duration, 1_000, SHARED_ORCHESTRATION_CAPS.maxDurationMs) ||
    !validRange(concurrency, 1, SHARED_ORCHESTRATION_CAPS.maxConcurrentAttempts) ||
    (cost !== undefined &&
      (!Number.isFinite(cost) ||
        cost <= 0 ||
        cost > SHARED_ORCHESTRATION_CAPS.maxEstimatedCostUsd)) ||
    (policy.unattributed !== undefined && policy.unattributed !== "reject")
  ) {
    throw limit(422, "invalid_policy", "The shared orchestration policy is invalid.");
  }
  return {
    deadline_at: boundAt + duration,
    max_upstream_calls: attemptCap,
    max_concurrent_attempts: concurrency,
    max_estimated_cost_nanos: cost === undefined ? null : Math.floor(cost * NANOS_PER_DOLLAR),
  };
}

function initialize(
  db: SqliteAdapter,
  key: TaskKey,
  mode: BudgetMode,
  boundAt: number,
  budget: BudgetLimits
): BudgetScope {
  return immediate(db, () => {
    const binding = db
      .prepare<{ bound_at: string }>(
        `SELECT bound_at FROM orchestration_prompt_bindings WHERE binding_id = ? AND owner_id = ?`
      )
      .get(key.bindingId, key.ownerId);
    if (!binding || Date.parse(binding.bound_at) !== boundAt) {
      return limit(403, "forbidden", "The orchestration scope is unavailable.");
    }
    db.prepare(
      `INSERT INTO orchestration_task_budgets
       (binding_id, owner_id, mode, bound_at, deadline_at,
        max_upstream_calls, max_concurrent_attempts, max_estimated_cost_nanos)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(binding_id) DO NOTHING`
    ).run(
      key.bindingId,
      key.ownerId,
      mode,
      boundAt,
      budget.deadline_at,
      budget.max_upstream_calls,
      budget.max_concurrent_attempts,
      budget.max_estimated_cost_nanos
    );
    return readScope(db, key) ?? limit(403, "forbidden", "The orchestration scope is unavailable.");
  });
}

function attempt(db: SqliteAdapter, scope: BudgetScope, attemptId: string): AttemptRow | undefined {
  return db
    .prepare<AttemptRow>(
      `SELECT attempt_id, fence, state, lease_expires_at, estimated_cost_nanos, actual_cost_nanos
       FROM orchestration_task_attempts WHERE binding_id = ? AND attempt_id = ?`
    )
    .get(scope.binding_id, attemptId);
}

function live(row: AttemptRow, fence: number, now: number): boolean {
  return (
    row.fence === fence &&
    row.lease_expires_at > now &&
    (row.state === "reserved" || row.state === "dispatching")
  );
}

function staleLease(): SharedOrchestrationLimitError {
  return limit(409, "stale_lease", "The orchestration attempt lease is no longer active.");
}

function receipt(row: AttemptRow): SharedAttemptLease {
  return { attemptId: row.attempt_id, fence: row.fence, expiresAt: row.lease_expires_at };
}

function reserveAttempt(
  db: SqliteAdapter,
  scope: BudgetScope,
  now: number,
  attemptId: string,
  estimatedCostUsd: number | null
): SharedAttemptLease | SharedOrchestrationLimitError {
  reapLeases(db, scope, now);
  const old = attempt(db, scope, attemptId);
  if (old) return live(old, scope.fence, now) ? receipt(old) : staleLease();
  const usage = totals(db, scope, now);
  if (
    scope.max_upstream_calls !== null &&
    usage.consumed + usage.reserved >= scope.max_upstream_calls
  ) {
    return limit(429, "call_limit", "The orchestration task upstream call limit was reached.");
  }
  if (scope.max_concurrent_attempts !== null && usage.active >= scope.max_concurrent_attempts) {
    return limit(429, "concurrency_limit", "The orchestration task is at its concurrency limit.");
  }
  const estimate = monetaryNanos(estimatedCostUsd);
  const error = budgetLimit(
    scope.max_estimated_cost_nanos,
    usage.known_cost_nanos + usage.outstanding_estimate_nanos,
    estimate
  );
  if (error) return error;
  const expiresAt = expiry(scope, now);
  const insert = db
    .prepare(
      `INSERT INTO orchestration_task_attempts
     (binding_id, attempt_id, fence, state, reserved_at, lease_expires_at, estimated_cost_nanos)
     VALUES (?, ?, ?, 'reserved', ?, ?, ?)
     ON CONFLICT(attempt_id) DO NOTHING`
    )
    .run(scope.binding_id, attemptId, scope.fence, now, expiresAt, estimate);
  if (insert.changes !== 1) return staleLease();
  return { attemptId, fence: scope.fence, expiresAt };
}

function repriceAttempt(
  db: SqliteAdapter,
  scope: BudgetScope,
  row: AttemptRow,
  now: number,
  estimatedCostUsd: number | null
): true | SharedOrchestrationLimitError {
  const estimate = monetaryNanos(estimatedCostUsd);
  if (estimate === null) return budgetLimit(scope.max_estimated_cost_nanos, 0, null) ?? true;
  if (
    row.actual_cost_nanos !== null ||
    (row.estimated_cost_nanos !== null && estimate <= row.estimated_cost_nanos)
  )
    return true;
  const usage = totals(db, scope, now);
  const error = budgetLimit(
    scope.max_estimated_cost_nanos,
    usage.known_cost_nanos + usage.outstanding_estimate_nanos - (row.estimated_cost_nanos ?? 0),
    estimate
  );
  if (error) return error;
  db.prepare(
    "UPDATE orchestration_task_attempts SET estimated_cost_nanos = ? WHERE attempt_id = ?"
  ).run(estimate, row.attempt_id);
  return true;
}

function beginAttemptSend(
  db: SqliteAdapter,
  scope: BudgetScope,
  row: AttemptRow,
  time: number
): true | SharedOrchestrationLimitError {
  if (scope.max_estimated_cost_nanos !== null) {
    // Another worker can settle above its estimate after this lease was reserved.
    // Check the committed totals at both the adapter and HTTP send checkpoints.
    const usage = totals(db, scope, time);
    const error = budgetLimit(
      scope.max_estimated_cost_nanos,
      usage.known_cost_nanos + usage.outstanding_estimate_nanos,
      0
    );
    if (error) return error;
  }
  db.prepare(
    `UPDATE orchestration_task_attempts SET state = 'dispatching', dispatched_at = ?
     WHERE attempt_id = ? AND state = 'reserved'`
  ).run(time, row.attempt_id);
  return true;
}

function finishAttempt(
  db: SqliteAdapter,
  bindingId: string,
  lease: SharedAttemptLease,
  result: SharedAttemptFinish,
  time: number
): true {
  db.prepare(
    `UPDATE orchestration_task_attempts
     SET state = CASE
       WHEN (state = 'reserved' AND ?) OR (? AND actual_cost_nanos IS NULL) THEN 'refunded'
       ELSE 'finished'
     END, finished_at = ?, outcome = ?, http_status = ?
     WHERE binding_id = ? AND attempt_id = ? AND fence = ?
       AND state IN ('reserved', 'dispatching')`
  ).run(
    result.definitelyUnsent ? 1 : 0,
    result.trustedLocalRefusal === true ? 1 : 0,
    time,
    result.outcome,
    result.status ?? null,
    bindingId,
    lease.attemptId,
    lease.fence
  );
  return true;
}

function ownedSummary(
  db: SqliteAdapter,
  scope: BudgetScope,
  now: number
): OrchestrationTaskBudgetSummary {
  const usage = totals(db, scope, now);
  let state: OrchestrationTaskBudgetSummary["state"] = scope.state;
  if (state === "active" && pastDeadline(scope, now)) state = "expired";
  if (
    state === "active" &&
    scope.max_upstream_calls !== null &&
    usage.consumed >= scope.max_upstream_calls
  ) {
    state = "exhausted";
  }
  return {
    scopeId: scope.binding_id,
    mode: scope.mode,
    state,
    fence: scope.fence,
    boundAt: scope.bound_at,
    deadlineAt: scope.deadline_at,
    maxUpstreamCalls: scope.max_upstream_calls,
    maxConcurrentAttempts: scope.max_concurrent_attempts,
    maxEstimatedCostUsd:
      scope.max_estimated_cost_nanos === null
        ? null
        : scope.max_estimated_cost_nanos / NANOS_PER_DOLLAR,
    attemptsConsumed: usage.consumed,
    attemptsReserved: usage.reserved,
    activeLeases: usage.active,
    knownCostUsd: usage.known_cost_nanos / NANOS_PER_DOLLAR,
    knownCostAttempts: usage.known_cost_count,
    unknownCostAttempts: usage.unknown_cost_count,
    outstandingEstimateUsd: usage.outstanding_estimate_nanos / NANOS_PER_DOLLAR,
  };
}

export function readOwnedOrchestrationTaskBudget(
  ownerId: string,
  bindingId: string,
  options: StoreOptions = {}
): OrchestrationTaskBudgetSummary | null {
  const db = connect(options.database ?? getDbInstance);
  const scope = readScope(db, { ownerId, bindingId });
  return scope ? ownedSummary(db, scope, (options.now ?? Date.now)()) : null;
}

export function cancelOwnedOrchestrationTask(
  ownerId: string,
  bindingId: string,
  options: StoreOptions = {}
): OrchestrationTaskBudgetSummary | null {
  const db = connect(options.database ?? getDbInstance);
  return immediate(db, () => {
    const row = readScope(db, { ownerId, bindingId });
    if (!row) return null;
    const now = (options.now ?? Date.now)();
    const scope = expireScope(db, row, now);
    if (scope.state !== "active") return ownedSummary(db, scope, now);
    db.prepare(
      `UPDATE orchestration_task_budgets
       SET state = 'cancelled', fence = fence + 1, closed_at = ? WHERE binding_id = ?`
    ).run(now, bindingId);
    return ownedSummary(db, { ...scope, state: "cancelled", fence: scope.fence + 1 }, now);
  });
}

function createStore(key: TaskKey, options: StoreOptions) {
  const database = () => connect(options.database ?? getDbInstance);
  const now = options.now ?? Date.now;
  const write = <T>(
    operation: (db: SqliteAdapter, time: number) => T | SharedOrchestrationLimitError
  ) => {
    const db = database();
    return immediate<T>(db, () => operation(db, now()));
  };
  const active = <T>(
    operation: (
      db: SqliteAdapter,
      scope: BudgetScope,
      time: number
    ) => T | SharedOrchestrationLimitError
  ) =>
    write<T>((db, time) => {
      const scope = activeScope(db, key, time);
      return scope instanceof SharedOrchestrationLimitError ? scope : operation(db, scope, time);
    });
  const withLiveLease = (
    lease: SharedAttemptLease,
    operation: (
      db: SqliteAdapter,
      scope: BudgetScope,
      row: AttemptRow,
      time: number
    ) => true | SharedOrchestrationLimitError
  ) =>
    active((db, scope, time) => {
      const row = attempt(db, scope, lease.attemptId);
      if (!row || lease.fence !== scope.fence || !live(row, lease.fence, time)) return staleLease();
      return operation(db, scope, row, time);
    });
  return { active, database, withLiveLease, write };
}

export function createSharedOrchestrationAdmission(
  input: TaskKey & { boundAt: string; budgetPolicy: SharedOrchestrationPolicy },
  options: StoreOptions = {}
): SharedOrchestrationAdmission | null {
  const { budgetPolicy, bindingId, ownerId } = input;
  if (budgetPolicy.mode === "off") return null;
  if (budgetPolicy.mode === "managed-task-enforcement") {
    throw limit(501, "managed_unavailable", "Managed orchestration tasks are unavailable.");
  }
  const boundAt = Date.parse(input.boundAt);
  if (!Number.isFinite(boundAt) || !bindingId || !ownerId) {
    throw limit(422, "invalid_policy", "The shared orchestration binding is invalid.");
  }
  const budget = limits(budgetPolicy, boundAt);
  const store = createStore({ bindingId, ownerId }, options);
  const stored = initialize(store.database(), input, budgetPolicy.mode, boundAt, budget);
  return {
    scopeId: stored.binding_id,
    mode: stored.mode,
    deadlineAt: stored.deadline_at,
    maxEstimatedCostUsd:
      stored.max_estimated_cost_nanos === null
        ? null
        : stored.max_estimated_cost_nanos / NANOS_PER_DOLLAR,
    reserve: (metadata) =>
      store.active((db, scope, time) =>
        reserveAttempt(db, scope, time, metadata.id, metadata.estimatedCostUsd)
      ),
    beginSend: (lease) => store.withLiveLease(lease, beginAttemptSend),
    reprice: (lease, estimatedCostUsd) =>
      store.withLiveLease(lease, (db, scope, row, time) =>
        repriceAttempt(db, scope, row, time, estimatedCostUsd)
      ),
    finish: (lease, result) =>
      store.write((db, time) => finishAttempt(db, bindingId, lease, result, time)),
    reconcile: (lease, result) => {
      const cost = monetaryNanos(result.costUsd);
      const sequence = result.sequence ?? 0;
      if (cost === null || !validRange(sequence, 0, Number.MAX_SAFE_INTEGER)) return;
      store.write((db) => {
        db.prepare(
          `UPDATE orchestration_task_attempts SET actual_cost_nanos = ?, usage_sequence = ?
           WHERE binding_id = ? AND attempt_id = ? AND fence = ?
             AND state IN ('dispatching', 'finished') AND usage_sequence < ?`
        ).run(cost, sequence, bindingId, lease.attemptId, lease.fence, sequence);
        return true;
      });
    },
    checkAndRenew: (leases) =>
      store.active((db, scope, time) => {
        for (const lease of leases) {
          const row = attempt(db, scope, lease.attemptId);
          if (!row || lease.fence !== scope.fence || !live(row, lease.fence, time))
            return staleLease();
        }
        const renew = db.prepare(
          `UPDATE orchestration_task_attempts SET lease_expires_at = MAX(lease_expires_at, ?)
         WHERE attempt_id = ?`
        );
        for (const lease of leases) renew.run(expiry(scope, time), lease.attemptId);
        return true;
      }),
  };
}
