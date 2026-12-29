-- Stable labels are selected across the entire account history, by priority
-- and then newest event. The existing account-key index cannot satisfy that
-- ordering and reads/sorts every labeled event, even for a short report.
-- Keep the existing key index for identity reconciliation and blank labels.
CREATE INDEX IF NOT EXISTS idx_uh_account_label_latest
  ON usage_history(account_key, COALESCE(account_label_priority, 0) DESC, timestamp DESC, id DESC)
  WHERE NULLIF(TRIM(account_label), '') IS NOT NULL;
