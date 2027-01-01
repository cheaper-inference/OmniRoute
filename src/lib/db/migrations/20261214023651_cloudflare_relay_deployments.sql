-- One production Worker per deployment identity. A new registry entry exists
-- only after verification. Keep pending credentials out of public proxy notes.
CREATE TABLE IF NOT EXISTS proxy_relay_deployments (
  account_id TEXT NOT NULL,
  script_name TEXT NOT NULL,
  environment TEXT NOT NULL DEFAULT 'production',
  proxy_id TEXT UNIQUE REFERENCES proxy_registry(id) ON DELETE CASCADE,
  operation_id TEXT UNIQUE,
  pending_auth TEXT,
  generation INTEGER NOT NULL DEFAULT 1,
  lease_id TEXT,
  lease_until INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (account_id, script_name, environment),
  CHECK ((pending_auth IS NULL) = (operation_id IS NULL)),
  CHECK (proxy_id IS NOT NULL OR operation_id IS NOT NULL)
);

-- A Worker may already be using this operation's credential.
CREATE TRIGGER IF NOT EXISTS keep_pending_proxy_relay
BEFORE DELETE ON proxy_registry
WHEN EXISTS (
  SELECT 1 FROM proxy_relay_deployments WHERE proxy_id = OLD.id AND operation_id IS NOT NULL
)
BEGIN
  SELECT RAISE(ABORT, 'Resume the pending relay deployment before deleting this entry.');
END;
