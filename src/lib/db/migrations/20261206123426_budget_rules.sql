-- Migration: budget_rules
-- Version:   20261206123426 (UTC YYYYMMDDHHMMSS; creation order, not merge order)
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

CREATE TABLE IF NOT EXISTS budget_rules (
  id          TEXT PRIMARY KEY,
  scope_type  TEXT NOT NULL CHECK (scope_type IN ('group','key')),
  scope_id    TEXT NOT NULL,
  kind        TEXT NOT NULL CHECK (kind IN ('per_member','pooled')),
  period      TEXT NOT NULL CHECK (period IN ('daily','weekly','monthly','total')),
  amount_usd  REAL,
  ends_at     TEXT,
  created_at  TEXT NOT NULL,
  updated_at  TEXT NOT NULL,
  created_by  TEXT,
  UNIQUE (scope_type, scope_id, kind, period),
  CHECK (kind = 'per_member' OR scope_type = 'group'),
  CHECK (
    (scope_type = 'group' AND amount_usd IS NOT NULL AND amount_usd > 0 AND ends_at IS NULL)
    OR (scope_type = 'key' AND (amount_usd IS NULL OR amount_usd >= 0))
  )
);

CREATE INDEX IF NOT EXISTS idx_budget_rules_scope ON budget_rules(scope_type, scope_id);
CREATE INDEX IF NOT EXISTS idx_budget_rules_ends_at ON budget_rules(ends_at);

-- provider is reserved for phase 2; phase 1 always writes ''.
CREATE TABLE IF NOT EXISTS budget_spend_counters (
  subject_type TEXT NOT NULL CHECK (subject_type IN ('key','group')),
  subject_id   TEXT NOT NULL,
  period       TEXT NOT NULL,
  window_start INTEGER NOT NULL,
  provider     TEXT NOT NULL DEFAULT '',
  spent_usd    REAL NOT NULL DEFAULT 0,
  unpriced_at  INTEGER,
  PRIMARY KEY (subject_type, subject_id, period, window_start, provider)
) WITHOUT ROWID;
