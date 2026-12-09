CREATE TABLE IF NOT EXISTS orchestration_activity_requests (
  request_id TEXT PRIMARY KEY NOT NULL,
  owner_id TEXT NOT NULL,
  binding_id TEXT,
  started_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  ended_at INTEGER,
  metadata_json TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_orchestration_activity_binding
  ON orchestration_activity_requests(owner_id, binding_id, started_at DESC, request_id DESC);
CREATE INDEX IF NOT EXISTS idx_orchestration_activity_retention
  ON orchestration_activity_requests(started_at);

CREATE TABLE IF NOT EXISTS orchestration_activity_attempts (
  attempt_id TEXT PRIMARY KEY NOT NULL,
  request_id TEXT NOT NULL REFERENCES orchestration_activity_requests(request_id) ON DELETE CASCADE,
  started_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  ended_at INTEGER,
  metadata_json TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_orchestration_activity_attempt_request
  ON orchestration_activity_attempts(request_id, started_at, attempt_id);

CREATE TABLE IF NOT EXISTS orchestration_activity_call_logs (
  call_log_id TEXT PRIMARY KEY NOT NULL REFERENCES call_logs(id) ON DELETE CASCADE,
  request_id TEXT NOT NULL REFERENCES orchestration_activity_requests(request_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_orchestration_activity_log_request
  ON orchestration_activity_call_logs(request_id);

-- The sql.js fallback does not always enforce foreign-key cascades.
CREATE TRIGGER IF NOT EXISTS orchestration_activity_request_cleanup
AFTER DELETE ON orchestration_activity_requests
BEGIN
  DELETE FROM orchestration_activity_attempts WHERE request_id = OLD.request_id;
  DELETE FROM orchestration_activity_call_logs WHERE request_id = OLD.request_id;
END;

CREATE TRIGGER IF NOT EXISTS orchestration_activity_call_log_cleanup
AFTER DELETE ON call_logs
BEGIN
  DELETE FROM orchestration_activity_call_logs WHERE call_log_id = OLD.id;
END;
