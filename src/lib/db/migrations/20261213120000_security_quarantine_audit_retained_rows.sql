-- A database created before this file records the quarantine foundation migration
-- as applied, so the CREATE TABLE text never runs there. Add the retention count
-- in place instead of editing that already-applied migration.
ALTER TABLE security_quarantine_audit ADD COLUMN retained_legacy_rows INTEGER NOT NULL DEFAULT 0 CHECK (retained_legacy_rows >= 0);
