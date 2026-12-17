-- Migration: radar_star_pass
-- Version:   20261202212114 (UTC YYYYMMDDHHMMSS; creation order, not merge order)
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

ALTER TABLE radar_settings ADD COLUMN star_pass_encrypted TEXT;
ALTER TABLE radar_settings ADD COLUMN star_github_token_encrypted TEXT;
ALTER TABLE radar_settings ADD COLUMN star_login TEXT;
ALTER TABLE radar_settings ADD COLUMN star_pass_expires_at TEXT;
ALTER TABLE radar_settings ADD COLUMN star_gate_mode TEXT;
ALTER TABLE radar_settings ADD COLUMN star_gate_enforce_after TEXT;
ALTER TABLE radar_settings ADD COLUMN star_last_gate_result TEXT;
