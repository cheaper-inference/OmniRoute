-- Migration: grok_cli_drop_stored_auth_document
-- Version:   20261216054543 (UTC YYYYMMDDHHMMSS; creation order, not merge order)
-- Created by `npm run db:new-migration`. Guide: docs/ops/DATABASE_GUIDE.md
--
-- Rules:
--   * Idempotent DDL: CREATE TABLE IF NOT EXISTS, CREATE INDEX IF NOT EXISTS,
--     DROP ... IF EXISTS, INSERT OR IGNORE. The runner wraps the file in a transaction.
--   * Do not depend on a migration with a NEWER timestamp: files apply in timestamp
--     order (old 001-241 first, then date-named ones, then ee- ones), so a
--     dependency on a newer file breaks fresh databases.
--   * Regenerate the name only while the migration is not merged. Once merged,
--     never rename or delete it (databases that applied it would run it again):
--     create a new migration instead.
--   * Before opening the PR run: npm run test:migrations:fresh
--     and npm run check:migration-numbering

-- Grok Build imports used to keep a copy of the whole pasted auth.json in
-- provider_specific_data.rawAuthJson. Nothing reads it: the tokens the executor uses live in
-- the connection's own token columns. Remove the copy. Rows whose provider_specific_data is
-- not JSON or has no such key are left byte-for-byte as they were (updated_at included).
-- CASE keeps json_type() away from values that are not JSON.
UPDATE provider_connections
SET provider_specific_data = json_remove(provider_specific_data, '$.rawAuthJson')
WHERE CASE
  WHEN provider_specific_data IS NOT NULL AND json_valid(provider_specific_data)
    THEN json_type(provider_specific_data, '$.rawAuthJson') IS NOT NULL
  ELSE 0
END;
