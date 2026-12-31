-- Migration: responses_continuations
-- Version:   20261208065433 (UTC YYYYMMDDHHMMSS; creation order, not merge order)
-- Created by `npm run db:new-migration`. Guide: docs/ops/DATABASE_GUIDE.md

-- What a later `previous_response_id` needs to rebuild a Responses chain, kept per API key and
-- independent of call logging (opt-in via RESPONSES_CONTINUATION_STORE_ENABLED). One row per
-- (API key, response id): a key can only read its own rows. input_json and output_json hold
-- conversation text; encrypted reasoning is never stored. See src/lib/db/responsesContinuationStoreOwn.ts.
CREATE TABLE IF NOT EXISTS responses_continuations (
  api_key_id TEXT NOT NULL,
  response_id TEXT NOT NULL,
  input_json TEXT NOT NULL,
  output_json TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (api_key_id, response_id)
);

CREATE INDEX IF NOT EXISTS idx_rc_key_created ON responses_continuations(api_key_id, created_at);
CREATE INDEX IF NOT EXISTS idx_rc_created ON responses_continuations(created_at);
