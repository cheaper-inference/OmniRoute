-- Security isolation is independent of temporary recovery and connection deletion.

CREATE TABLE IF NOT EXISTS security_quarantine_incidents (
  id TEXT PRIMARY KEY NOT NULL CHECK (length(id) BETWEEN 1 AND 200),
  origin TEXT NOT NULL CHECK (length(origin) BETWEEN 1 AND 2048),
  observed_connection_id TEXT NOT NULL CHECK (length(observed_connection_id) BETWEEN 1 AND 200),
  reason TEXT NOT NULL CHECK (length(reason) BETWEEN 1 AND 500),
  created_at_ms INTEGER NOT NULL CHECK (created_at_ms >= 0)
);

CREATE TABLE IF NOT EXISTS security_origin_locks (
  origin TEXT PRIMARY KEY NOT NULL CHECK (length(origin) BETWEEN 1 AND 2048),
  incident_id TEXT NOT NULL REFERENCES security_quarantine_incidents(id),
  locked_at_ms INTEGER NOT NULL CHECK (locked_at_ms >= 0)
);

-- Do not reference provider_connections: membership must survive deleted/reused IDs.
CREATE TABLE IF NOT EXISTS security_connection_locks (
  connection_id TEXT NOT NULL CHECK (length(connection_id) BETWEEN 1 AND 200),
  origin TEXT NOT NULL REFERENCES security_origin_locks(origin),
  provider_at_lock TEXT NOT NULL,
  was_active INTEGER NOT NULL CHECK (was_active IN (0, 1)),
  PRIMARY KEY (connection_id, origin)
);
CREATE INDEX IF NOT EXISTS idx_security_members_by_origin
  ON security_connection_locks(origin, connection_id);

CREATE TABLE IF NOT EXISTS security_quarantine_audit (
  id TEXT PRIMARY KEY NOT NULL CHECK (length(id) BETWEEN 1 AND 200),
  action TEXT NOT NULL CHECK (action IN ('quarantine', 'unlock')),
  incident_id TEXT NOT NULL REFERENCES security_quarantine_incidents(id),
  origin TEXT NOT NULL,
  reason TEXT NOT NULL CHECK (length(reason) BETWEEN 1 AND 500),
  actor_kind TEXT NOT NULL CHECK (actor_kind IN ('dashboard', 'cli', 'internal_service', 'access_token', 'api_key')),
  actor_id TEXT NOT NULL CHECK (length(actor_id) BETWEEN 1 AND 200),
  reactivate INTEGER NOT NULL CHECK (reactivate IN (0, 1)),
  at_ms INTEGER NOT NULL CHECK (at_ms >= 0)
);
CREATE INDEX IF NOT EXISTS idx_security_audit_by_origin
  ON security_quarantine_audit(origin, at_ms, id);

CREATE TABLE IF NOT EXISTS security_quarantine_audit_members (
  audit_id TEXT NOT NULL REFERENCES security_quarantine_audit(id),
  connection_id TEXT NOT NULL CHECK (length(connection_id) BETWEEN 1 AND 200),
  provider_at_lock TEXT NOT NULL,
  was_active INTEGER NOT NULL CHECK (was_active IN (0, 1)),
  outcome TEXT NOT NULL CHECK (outcome IN ('disabled', 'left_inactive', 'reactivated', 'missing', 'binding_changed', 'still_locked', 'originally_inactive')),
  PRIMARY KEY (audit_id, connection_id)
);

CREATE TRIGGER IF NOT EXISTS security_quarantine_activation_insert
BEFORE INSERT ON provider_connections
WHEN NEW.is_active IS NOT 0 AND EXISTS (
  SELECT 1 FROM security_connection_locks WHERE connection_id = NEW.id
)
BEGIN
  SELECT RAISE(ABORT, 'Security quarantine prevents activation');
END;

CREATE TRIGGER IF NOT EXISTS security_quarantine_activation_update
BEFORE UPDATE ON provider_connections
WHEN NEW.is_active IS NOT 0 AND EXISTS (
  SELECT 1 FROM security_connection_locks WHERE connection_id = NEW.id
)
BEGIN
  SELECT RAISE(ABORT, 'Security quarantine prevents activation');
END;
