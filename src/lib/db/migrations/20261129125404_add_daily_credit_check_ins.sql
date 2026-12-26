-- Migration: add_daily_credit_check_ins
-- Version:   20261129125404 (UTC YYYYMMDDHHMMSS; creation order, not merge order)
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
CREATE TABLE IF NOT EXISTS daily_check_in_enabled_providers (
  provider TEXT PRIMARY KEY NOT NULL
);

CREATE TABLE IF NOT EXISTS daily_check_in_attempts (
  connection_id TEXT PRIMARY KEY NOT NULL REFERENCES provider_connections(id) ON DELETE CASCADE,
  provider TEXT NOT NULL,
  claim_day TEXT NOT NULL,
  outcome TEXT NOT NULL
);
