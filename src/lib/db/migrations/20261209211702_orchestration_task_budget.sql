-- Minimal durable admission state keyed by the immutable authenticated binding.
CREATE TABLE IF NOT EXISTS orchestration_task_budgets (
  binding_id TEXT NOT NULL PRIMARY KEY REFERENCES orchestration_prompt_bindings(binding_id),
  owner_id TEXT NOT NULL,
  mode TEXT NOT NULL CHECK (mode IN ('observe', 'native-prompt-enforcement')),
  bound_at INTEGER NOT NULL,
  deadline_at INTEGER,
  max_upstream_calls INTEGER,
  max_concurrent_attempts INTEGER,
  max_estimated_cost_nanos INTEGER,
  state TEXT NOT NULL DEFAULT 'active' CHECK (state IN ('active', 'cancelled', 'expired')),
  fence INTEGER NOT NULL DEFAULT 0,
  closed_at INTEGER
);

CREATE TABLE IF NOT EXISTS orchestration_task_attempts (
  attempt_id TEXT NOT NULL PRIMARY KEY,
  binding_id TEXT NOT NULL REFERENCES orchestration_task_budgets(binding_id),
  fence INTEGER NOT NULL,
  state TEXT NOT NULL CHECK (state IN ('reserved', 'dispatching', 'finished', 'refunded')),
  reserved_at INTEGER NOT NULL,
  lease_expires_at INTEGER NOT NULL,
  dispatched_at INTEGER,
  finished_at INTEGER,
  outcome TEXT CHECK (outcome IN ('completed', 'failed', 'canceled', 'deadline', 'lease_expired')),
  http_status INTEGER,
  estimated_cost_nanos INTEGER,
  actual_cost_nanos INTEGER,
  usage_sequence INTEGER NOT NULL DEFAULT -1
);

CREATE INDEX IF NOT EXISTS idx_orchestration_task_attempts_scope_lease
  ON orchestration_task_attempts(binding_id, state, lease_expires_at);
