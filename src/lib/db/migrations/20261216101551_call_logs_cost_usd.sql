-- Migration: call_logs_cost_usd
-- NULL keeps the analytics fallback available for historical search calls.
-- The migration runner skips ADD COLUMN on replay when the column already exists.
ALTER TABLE call_logs ADD COLUMN cost_usd REAL;
