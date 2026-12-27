-- Migration: persistent_responses
-- Version:   20261216183000 (UTC YYYYMMDDHHMMSS; creation order, not merge order)
--
-- Durable owner-scoped metadata table for asynchronous Background & Persistent
-- Responses API and Codex app-server turns (`GET /v1/responses/:id`,
-- `POST /v1/responses/:id/cancel`, `POST /v1/responses/:id/steer`).
-- Stores ONLY routing ownership metadata (never credentials, prompts, or outputs)
-- so no-log policies are preserved by construction.

CREATE TABLE IF NOT EXISTS persistent_responses (
  response_id TEXT PRIMARY KEY,
  owner_key_id TEXT NOT NULL,
  provider TEXT NOT NULL,
  connection_id TEXT,
  model TEXT NOT NULL,
  transport TEXT NOT NULL,
  persistent_mode INTEGER NOT NULL DEFAULT 0,
  deadline TEXT,
  status TEXT NOT NULL,
  thread_id TEXT,
  turn_id TEXT,
  no_log INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_persistent_responses_owner_created
  ON persistent_responses(owner_key_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_persistent_responses_expires
  ON persistent_responses(expires_at);
