-- Repointing a provider connection invalidates its old Playground selection.
-- Keep only opaque revisions. Codex already has durable owner and credential fences.
CREATE TABLE IF NOT EXISTS playground_connection_revisions (
  connection_id TEXT PRIMARY KEY,
  revision TEXT NOT NULL DEFAULT (lower(hex(randomblob(16))))
);
INSERT OR IGNORE INTO playground_connection_revisions (connection_id)
  SELECT id FROM provider_connections WHERE provider <> 'codex';

CREATE TRIGGER IF NOT EXISTS playground_connection_revision_insert
AFTER INSERT ON provider_connections WHEN NEW.provider <> 'codex'
BEGIN
  INSERT INTO playground_connection_revisions (connection_id) VALUES (NEW.id)
    ON CONFLICT(connection_id) DO UPDATE SET revision = lower(hex(randomblob(16)));
END;
CREATE TRIGGER IF NOT EXISTS playground_connection_revision_delete
AFTER DELETE ON provider_connections
BEGIN
  DELETE FROM playground_connection_revisions WHERE connection_id = OLD.id;
END;
CREATE TRIGGER IF NOT EXISTS playground_connection_revision_update
AFTER UPDATE OF provider, auth_type, api_key, access_token, refresh_token, id_token, project_id,
  email, provider_specific_data ON provider_connections
WHEN OLD.provider IS NOT NEW.provider OR OLD.auth_type IS NOT NEW.auth_type OR
  OLD.api_key IS NOT NEW.api_key OR OLD.access_token IS NOT NEW.access_token OR
  OLD.refresh_token IS NOT NEW.refresh_token OR OLD.id_token IS NOT NEW.id_token OR
  OLD.email IS NOT NEW.email OR OLD.project_id IS NOT NEW.project_id OR
  json_extract(CASE WHEN json_valid(OLD.provider_specific_data) THEN OLD.provider_specific_data ELSE '{}' END,
    '$.workspaceId', '$.chatgptUserId', '$.accountId', '$.organizationId', '$.userId', '$.baseUrl', '$.extraApiKeys')
  IS NOT json_extract(CASE WHEN json_valid(NEW.provider_specific_data) THEN NEW.provider_specific_data ELSE '{}' END,
    '$.workspaceId', '$.chatgptUserId', '$.accountId', '$.organizationId', '$.userId', '$.baseUrl', '$.extraApiKeys')
BEGIN
  DELETE FROM playground_connection_revisions WHERE connection_id = OLD.id;
  INSERT INTO playground_connection_revisions (connection_id)
    SELECT NEW.id WHERE NEW.provider <> 'codex';
END;
