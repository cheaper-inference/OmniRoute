-- Per-API-key prompt compression policy (#2101).
-- Prompt compression is opt-in per key: default is disabled (0).
ALTER TABLE api_keys ADD COLUMN compression_enabled INTEGER NOT NULL DEFAULT 0;
