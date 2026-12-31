-- Migration: responses_output_items
-- Version:   20261207004501 (UTC YYYYMMDDHHMMSS; creation order, not merge order)
-- Created by `npm run db:new-migration`. Guide: docs/ops/DATABASE_GUIDE.md

-- Output items served on the Responses API, so a later `item_reference` can be expanded
-- (opt-in via RESPONSES_ITEM_REFERENCE_RESOLVE). One row per (API key, item id): a key can
-- only ever read its own rows. An id that two responses served with different content is
-- kept with an empty item_json and never expanded. See src/lib/db/responsesOutputItems.ts.
CREATE TABLE IF NOT EXISTS responses_output_items (
  api_key_id TEXT NOT NULL,
  item_id TEXT NOT NULL,
  response_id TEXT,
  item_json TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (api_key_id, item_id)
);

CREATE INDEX IF NOT EXISTS idx_roi_key_created ON responses_output_items(api_key_id, created_at);
CREATE INDEX IF NOT EXISTS idx_roi_created ON responses_output_items(created_at);
