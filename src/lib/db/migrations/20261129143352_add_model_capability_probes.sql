-- Migration: add_model_capability_probes
-- Version:   20261129143352 (UTC YYYYMMDDHHMMSS; creation order, not merge order)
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

CREATE TABLE IF NOT EXISTS model_capability_probes (
  connection_id TEXT NOT NULL REFERENCES provider_connections(id) ON DELETE CASCADE,
  model TEXT NOT NULL,
  capability TEXT NOT NULL,
  verdict TEXT NOT NULL,
  probed_at INTEGER NOT NULL,
  PRIMARY KEY (connection_id, model, capability)
);

CREATE INDEX IF NOT EXISTS idx_model_capability_probes_probed_at
  ON model_capability_probes (probed_at);
