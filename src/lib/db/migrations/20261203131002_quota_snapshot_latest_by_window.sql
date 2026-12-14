CREATE INDEX IF NOT EXISTS idx_quota_snapshots_conn_window_latest
  ON quota_snapshots(connection_id, window_key, created_at DESC, id DESC);
