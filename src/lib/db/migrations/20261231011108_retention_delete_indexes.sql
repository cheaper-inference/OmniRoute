-- Migration: retention_delete_indexes
-- Version:   20261231011108 (UTC YYYYMMDDHHMMSS; creation order, not merge order)
-- Created by `npm run db:new-migration`. Guide: docs/ops/DATABASE_GUIDE.md
--
-- The scheduled clean-up (src/lib/db/cleanup.ts) deletes old rows in batches with
-- `WHERE <column> < ? LIMIT n`. These four tables had no index that starts with that column,
-- so each pass scanned the whole table, and so did the last batch when nothing was old.
-- Plain indexes, one per table. Rows are not changed.
--
-- compression_engine_breakdown is left out: its (engine, timestamp) index already serves this
-- query once the planner has statistics, which the scheduled pass collects. Before that the
-- query walks that index instead of the table.
-- provider_quota_reset_events is left out too: its clean-up also walks an index, but the table
-- gets one row per weekly reset of a connection (quotaResetEvents.ts), so the walk is short.

CREATE INDEX IF NOT EXISTS idx_compression_run_telemetry_timestamp
  ON compression_run_telemetry(timestamp);

CREATE INDEX IF NOT EXISTS idx_a2a_task_events_created_at
  ON a2a_task_events(created_at);

CREATE INDEX IF NOT EXISTS idx_memories_created_at
  ON memories(created_at);

CREATE INDEX IF NOT EXISTS idx_exclusive_lease_ended_at
  ON exclusive_connection_leases(ended_at);
