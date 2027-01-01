-- Migration: api_keys_key_hash_index
-- Version:   20261231003859 (UTC YYYYMMDDHHMMSS; creation order, not merge order)
-- Created by `npm run db:new-migration`. Guide: docs/ops/DATABASE_GUIDE.md
--
-- Every request that carries an API key reads api_keys by key_hash. The table only had an
-- index on the secret column, so each lookup scanned the whole table. The index is plain,
-- not unique: a backup import can keep rows with equal hashes.
--
-- key_hash is not in the base table. The api-keys module adds it on first use, and a
-- database that no key code has touched yet does not have it. The runner skips an ADD COLUMN
-- statement whose column exists, so the column is added here before the index.
ALTER TABLE api_keys ADD COLUMN key_hash TEXT;

CREATE INDEX IF NOT EXISTS idx_api_keys_key_hash ON api_keys(key_hash);
