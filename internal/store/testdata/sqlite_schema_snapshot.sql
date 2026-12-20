-- =============================================================================
-- OmniRoute SQLite Schema Snapshot (Ground Truth Audit — v3.8.56)
-- =============================================================================
-- Sources extracted verbatim from:
--   1. src/lib/db/core.ts (PRAGMAs, SCHEMA_SQL, _omniroute_migrations)
--   2. src/lib/db/schemaColumns.ts (idempotent column healers & covering indexes)
--   3. src/lib/db/usageEvidenceSchema.ts (usage evidence tables & additions)
--   4. src/lib/db/migrations/*.sql (271 versioned SQL migration files inventory)
--
-- Note on dual-process SQLite safety (Rulebook §0 Rule 6 & §3.5):
--   src/lib/db/core.ts:1334 sets `PRAGMA busy_timeout = 5000` (bumped from 2000 in Track 0).
--   Before concurrent Node.js + Go writes begin in Phase 4, BOTH Node.js and Go
--   (modernc.org/sqlite) enforce `busy_timeout = 5000` alongside `WAL`.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. Connection PRAGMAs (src/lib/db/core.ts:1334-1344, 1381-1384)
-- -----------------------------------------------------------------------------
-- PRAGMA busy_timeout = 5000;                  -- matched to Rulebook §0.6 (5000)
-- PRAGMA auto_vacuum = INCREMENTAL;            -- applied on empty DB (page_count == 0)
-- PRAGMA journal_mode = WAL;
-- PRAGMA synchronous = NORMAL;
-- PRAGMA cache_size = -64000;                  -- DEFAULT_DATABASE_SETTINGS.optimization.cacheSize
-- PRAGMA temp_store = MEMORY;
-- PRAGMA mmap_size = 268435456;                -- 256 MiB default (overridable via key_value)

-- -----------------------------------------------------------------------------
-- 2. Base Inline Schema — SCHEMA_SQL (src/lib/db/core.ts:230-526)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS provider_connections (
  id TEXT PRIMARY KEY,
  provider TEXT NOT NULL,
  auth_type TEXT,
  name TEXT,
  email TEXT,
  priority INTEGER DEFAULT 0,
  is_active INTEGER DEFAULT 1,
  access_token TEXT,
  refresh_token TEXT,
  expires_at TEXT,
  token_expires_at TEXT,
  scope TEXT,
  project_id TEXT,
  test_status TEXT,
  error_code TEXT,
  last_error TEXT,
  last_error_at TEXT,
  last_error_type TEXT,
  last_error_source TEXT,
  backoff_level INTEGER DEFAULT 0,
  rate_limited_until TEXT,
  health_check_interval INTEGER,
  last_health_check_at TEXT,
  last_tested TEXT,
  api_key TEXT,
  id_token TEXT,
  provider_specific_data TEXT,
  expires_in INTEGER,
  display_name TEXT,
  global_priority INTEGER,
  default_model TEXT,
  token_type TEXT,
  consecutive_use_count INTEGER DEFAULT 0,
  rate_limit_protection INTEGER DEFAULT 0,
  last_used_at TEXT,
  "group" TEXT,
  max_concurrent INTEGER,
  proxy_enabled INTEGER NOT NULL DEFAULT 1,
  per_key_proxy_enabled INTEGER NOT NULL DEFAULT 0,
  quota_visible INTEGER NOT NULL DEFAULT 1,
  quota_window_thresholds_json TEXT,
  rate_limit_overrides_json TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_pc_provider ON provider_connections(provider);
CREATE INDEX IF NOT EXISTS idx_pc_active ON provider_connections(is_active);
CREATE INDEX IF NOT EXISTS idx_pc_priority ON provider_connections(provider, priority);

CREATE TABLE IF NOT EXISTS provider_nodes (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  name TEXT NOT NULL,
  prefix TEXT,
  api_type TEXT,
  base_url TEXT,
  chat_path TEXT,
  models_path TEXT,
  custom_headers_json TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS key_value (
  namespace TEXT NOT NULL,
  key TEXT NOT NULL,
  value TEXT NOT NULL,
  PRIMARY KEY (namespace, key)
);

CREATE TABLE IF NOT EXISTS combos (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  data TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS api_keys (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  key TEXT NOT NULL UNIQUE,
  machine_id TEXT,
  allowed_models TEXT DEFAULT '[]',
  no_log INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ak_key ON api_keys(key);

CREATE TABLE IF NOT EXISTS db_meta (
  key TEXT PRIMARY KEY,
  value TEXT
);

CREATE TABLE IF NOT EXISTS usage_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  provider TEXT,
  model TEXT,
  connection_id TEXT,
  account_key TEXT,
  account_label TEXT,
  account_label_priority INTEGER DEFAULT 0,
  billing_team_id TEXT,
  team_rollup_processed_at TEXT,
  api_key_id TEXT,
  api_key_name TEXT,
  tokens_input INTEGER DEFAULT 0,
  tokens_output INTEGER DEFAULT 0,
  tokens_cache_read INTEGER DEFAULT 0,
  tokens_cache_creation INTEGER DEFAULT 0,
  tokens_reasoning INTEGER DEFAULT 0,
  service_tier TEXT DEFAULT 'standard',
  status TEXT,
  success INTEGER DEFAULT 1,
  latency_ms INTEGER DEFAULT 0,
  ttft_ms INTEGER DEFAULT 0,
  error_code TEXT,
  timestamp TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_uh_model ON usage_history(model);
CREATE INDEX IF NOT EXISTS idx_uh_connection_timestamp ON usage_history(connection_id, timestamp);

CREATE TABLE IF NOT EXISTS call_logs (
  id TEXT PRIMARY KEY,
  timestamp TEXT NOT NULL,
  method TEXT,
  path TEXT,
  status INTEGER,
  model TEXT,
  requested_model TEXT,
  provider TEXT,
  account TEXT,
  connection_id TEXT,
  duration INTEGER DEFAULT 0,
  tokens_in INTEGER DEFAULT 0,
  tokens_out INTEGER DEFAULT 0,
  tokens_cache_read INTEGER DEFAULT NULL,
  tokens_cache_creation INTEGER DEFAULT NULL,
  tokens_reasoning INTEGER DEFAULT NULL,
  tokens_compressed INTEGER DEFAULT NULL,
  cache_source TEXT DEFAULT "upstream",
  request_type TEXT,
  source_format TEXT,
  target_format TEXT,
  api_key_id TEXT,
  api_key_name TEXT,
  combo_name TEXT,
  combo_step_id TEXT,
  combo_execution_key TEXT,
  error_summary TEXT,
  detail_state TEXT DEFAULT 'none',
  artifact_relpath TEXT,
  artifact_size_bytes INTEGER DEFAULT NULL,
  artifact_sha256 TEXT DEFAULT NULL,
  has_request_body INTEGER DEFAULT 0,
  has_response_body INTEGER DEFAULT 0,
  has_pipeline_details INTEGER DEFAULT 0,
  request_summary TEXT,
  correlation_id TEXT,
  added_wait_ms INTEGER DEFAULT NULL,
  added_wait_cause TEXT DEFAULT NULL
);
CREATE INDEX IF NOT EXISTS idx_cl_timestamp ON call_logs(timestamp);
CREATE INDEX IF NOT EXISTS idx_cl_status ON call_logs(status);
CREATE INDEX IF NOT EXISTS idx_cl_provider_timestamp ON call_logs(provider, timestamp);

CREATE TABLE IF NOT EXISTS proxy_logs (
  id TEXT PRIMARY KEY,
  timestamp TEXT NOT NULL,
  status TEXT,
  proxy_type TEXT,
  proxy_host TEXT,
  proxy_port INTEGER,
  level TEXT,
  level_id TEXT,
  provider TEXT,
  target_url TEXT,
  public_ip TEXT,
  latency_ms INTEGER DEFAULT 0,
  error TEXT,
  connection_id TEXT,
  combo_id TEXT,
  account TEXT,
  tls_fingerprint INTEGER DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_pl_timestamp ON proxy_logs(timestamp);
CREATE INDEX IF NOT EXISTS idx_pl_status ON proxy_logs(status);
CREATE INDEX IF NOT EXISTS idx_pl_provider ON proxy_logs(provider);

-- Domain State Persistence (Phase 5)
CREATE TABLE IF NOT EXISTS domain_fallback_chains (
  model TEXT PRIMARY KEY,
  chain TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS domain_budgets (
  api_key_id TEXT PRIMARY KEY,
  daily_limit_usd REAL NOT NULL,
  weekly_limit_usd REAL DEFAULT 0,
  monthly_limit_usd REAL DEFAULT 0,
  warning_threshold REAL DEFAULT 0.8,
  reset_interval TEXT DEFAULT 'daily',
  reset_time TEXT DEFAULT '00:00',
  budget_reset_at INTEGER,
  last_budget_reset_at INTEGER,
  warning_emitted_at INTEGER,
  warning_period_start INTEGER
);

CREATE TABLE IF NOT EXISTS domain_budget_reset_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  api_key_id TEXT NOT NULL,
  reset_interval TEXT NOT NULL,
  previous_spend REAL NOT NULL DEFAULT 0,
  reset_at INTEGER NOT NULL,
  next_reset_at INTEGER NOT NULL,
  period_start INTEGER NOT NULL,
  period_end INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_dbrl_key_reset ON domain_budget_reset_logs(api_key_id, reset_at DESC);

CREATE TABLE IF NOT EXISTS domain_cost_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  api_key_id TEXT NOT NULL,
  cost REAL NOT NULL,
  timestamp INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_dch_key ON domain_cost_history(api_key_id);
CREATE INDEX IF NOT EXISTS idx_dch_ts ON domain_cost_history(timestamp);

CREATE TABLE IF NOT EXISTS domain_lockout_state (
  identifier TEXT PRIMARY KEY,
  attempts TEXT NOT NULL,
  locked_until INTEGER
);

CREATE TABLE IF NOT EXISTS domain_circuit_breakers (
  name TEXT PRIMARY KEY,
  state TEXT NOT NULL DEFAULT 'CLOSED',
  failure_count INTEGER DEFAULT 0,
  last_failure_time INTEGER,
  options TEXT
);

CREATE TABLE IF NOT EXISTS semantic_cache (
  id TEXT PRIMARY KEY,
  signature TEXT NOT NULL UNIQUE,
  model TEXT NOT NULL,
  prompt_hash TEXT NOT NULL,
  response TEXT NOT NULL,
  tokens_saved INTEGER DEFAULT 0,
  hit_count INTEGER DEFAULT 0,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sc_sig ON semantic_cache(signature);
CREATE INDEX IF NOT EXISTS idx_sc_model ON semantic_cache(model);

CREATE TABLE IF NOT EXISTS quota_snapshots (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  provider TEXT NOT NULL,
  connection_id TEXT NOT NULL,
  window_key TEXT NOT NULL,
  remaining_percentage REAL,
  is_exhausted INTEGER DEFAULT 0,
  next_reset_at TEXT,
  window_duration_ms INTEGER,
  raw_data TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_quota_snapshots_provider_time ON quota_snapshots(provider, created_at);
CREATE INDEX IF NOT EXISTS idx_quota_snapshots_connection_time ON quota_snapshots(connection_id, created_at);
CREATE INDEX IF NOT EXISTS idx_quota_snapshots_created_at ON quota_snapshots(created_at);
CREATE INDEX IF NOT EXISTS idx_quota_snapshots_conn_window_latest ON quota_snapshots(connection_id, window_key, created_at DESC, id DESC);

CREATE TABLE IF NOT EXISTS key_templates (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  revision INTEGER NOT NULL DEFAULT 1 CHECK (revision > 0),
  schema_version INTEGER NOT NULL DEFAULT 1,
  policy TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_key_templates_name ON key_templates(name COLLATE NOCASE);

-- Versioned Migrations Table (src/lib/db/core.ts:1359-1365)
CREATE TABLE IF NOT EXISTS _omniroute_migrations (
  version TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  applied_at TEXT NOT NULL DEFAULT (datetime('now'))
);
INSERT OR IGNORE INTO _omniroute_migrations (version, name)
VALUES ('001', 'initial_schema');

-- -----------------------------------------------------------------------------
-- 3. Schema Column Healers & Covering Indexes (src/lib/db/schemaColumns.ts)
-- -----------------------------------------------------------------------------
-- Guarded at runtime via PRAGMA table_info(...) before each ALTER TABLE.

-- ensureProviderConnectionsColumns(db) columns:
--   auth_type TEXT, name TEXT, email TEXT, display_name TEXT,
--   provider_specific_data TEXT, rate_limit_protection INTEGER DEFAULT 0,
--   last_used_at TEXT, default_model TEXT, last_ping_at TEXT,
--   last_pinged_reset_key TEXT, access_token TEXT, project_id TEXT,
--   test_status TEXT, last_error TEXT, last_error_at TEXT,
--   rate_limited_until TEXT, "group" TEXT, max_concurrent INTEGER,
--   proxy_enabled INTEGER NOT NULL DEFAULT 1,
--   per_key_proxy_enabled INTEGER NOT NULL DEFAULT 0,
--   quota_visible INTEGER NOT NULL DEFAULT 1,
--   quota_window_thresholds_json TEXT, rate_limit_overrides_json TEXT,
--   refresh_token TEXT
CREATE INDEX IF NOT EXISTS idx_pc_max_concurrent ON provider_connections(provider, max_concurrent);
CREATE INDEX IF NOT EXISTS idx_pc_auth_active_refresh ON provider_connections(auth_type, is_active, refresh_token);
CREATE INDEX IF NOT EXISTS idx_pc_provider_auth_type ON provider_connections(provider, auth_type);

-- ensureUsageHistoryAccountIndex(db) & ensureUsageHistoryColumns(db):
--   success INTEGER DEFAULT 1, provider_cost_usd REAL CHECK(provider_cost_usd >= 0),
--   calculated_cost_usd REAL CHECK(calculated_cost_usd >= 0), billing_unit TEXT,
--   billing_quantity REAL CHECK(billing_quantity >= 0),
--   billing_unit_price_usd REAL CHECK(billing_unit_price_usd >= 0),
--   latency_ms INTEGER DEFAULT 0, ttft_ms INTEGER DEFAULT 0, error_code TEXT,
--   service_tier TEXT DEFAULT 'standard', combo_strategy TEXT DEFAULT 'direct',
--   account_key TEXT, account_label TEXT, account_label_priority INTEGER DEFAULT 0,
--   billing_team_id TEXT, team_rollup_processed_at TEXT
CREATE INDEX IF NOT EXISTS idx_uh_account_key ON usage_history(account_key);
CREATE INDEX IF NOT EXISTS idx_uh_service_tier ON usage_history(service_tier);
CREATE INDEX IF NOT EXISTS idx_uh_combo_strategy ON usage_history(combo_strategy);
CREATE INDEX IF NOT EXISTS idx_uh_provider_model_timestamp ON usage_history(provider, model, timestamp);
CREATE INDEX IF NOT EXISTS idx_uh_dedup ON usage_history(
  timestamp,
  COALESCE(provider, ''),
  COALESCE(model, ''),
  COALESCE(connection_id, ''),
  COALESCE(api_key_id, ''),
  tokens_input,
  tokens_output
);

-- ensureCallLogsColumns(db):
--   artifact_relpath TEXT, has_pipeline_details INTEGER DEFAULT 0,
--   requested_model TEXT DEFAULT NULL, request_type TEXT DEFAULT NULL,
--   tokens_cache_read INTEGER DEFAULT NULL, tokens_cache_creation INTEGER DEFAULT NULL,
--   tokens_reasoning INTEGER DEFAULT NULL, tokens_cache_creation_5m REAL,
--   tokens_cache_creation_1h REAL, cache_creation_tier_status TEXT,
--   cache_write_cost_usd REAL, cache_write_priced_tokens REAL,
--   generation_ms INTEGER, max_output_gap_ms INTEGER,
--   cache_source TEXT DEFAULT 'upstream', combo_step_id TEXT DEFAULT NULL,
--   combo_execution_key TEXT DEFAULT NULL, error_summary TEXT DEFAULT NULL,
--   detail_state TEXT DEFAULT 'none', artifact_size_bytes INTEGER DEFAULT NULL,
--   artifact_sha256 TEXT DEFAULT NULL, has_request_body INTEGER DEFAULT 0,
--   has_response_body INTEGER DEFAULT 0, request_summary TEXT DEFAULT NULL,
--   video_content_removed INTEGER NOT NULL DEFAULT 0, ttft_ms INTEGER DEFAULT NULL,
--   correlation_id TEXT DEFAULT NULL, added_wait_ms INTEGER DEFAULT NULL,
--   queue_wait_ms INTEGER DEFAULT NULL, buyer_cost_micro INTEGER DEFAULT NULL,
--   context_token_counts TEXT, added_wait_cause TEXT DEFAULT NULL,
--   model_pinned INTEGER DEFAULT 0, session_tag TEXT DEFAULT NULL,
--   client_session_id TEXT DEFAULT NULL, reasoning_duration_ms INTEGER DEFAULT NULL,
--   reasoning_effort_requested TEXT DEFAULT NULL, reasoning_effort_upstream TEXT DEFAULT NULL,
--   reasoning_encrypted INTEGER DEFAULT NULL, has_content INTEGER DEFAULT NULL,
--   usage_provenance TEXT DEFAULT NULL, resilience_actions TEXT DEFAULT NULL,
--   quota_id TEXT DEFAULT NULL, quota_window TEXT DEFAULT NULL,
--   retry_delay_ms INTEGER DEFAULT NULL, reset_at INTEGER DEFAULT NULL
CREATE INDEX IF NOT EXISTS idx_call_logs_requested_model ON call_logs(requested_model);
CREATE INDEX IF NOT EXISTS idx_cl_request_provider ON call_logs(request_type, provider);
CREATE INDEX IF NOT EXISTS idx_cl_combo_target ON call_logs(combo_name, combo_execution_key, timestamp);
CREATE INDEX IF NOT EXISTS idx_cl_correlation_id ON call_logs(correlation_id);
CREATE INDEX IF NOT EXISTS idx_cl_session_tag ON call_logs(session_tag);
CREATE INDEX IF NOT EXISTS idx_cl_client_session_id ON call_logs(client_session_id);

-- ensureProxyLogsColumns(db):
--   egress_ip TEXT, egress_ip_v4 TEXT, egress_ip_v6 TEXT,
--   upstream_status INTEGER, proxy_name TEXT, rotation_account TEXT,
--   correlation_id TEXT, attempt_number INTEGER, attempt_issue TEXT,
--   headers_ms INTEGER DEFAULT NULL, first_chunk_ms INTEGER DEFAULT NULL

-- dropPrefixDuplicateIndexes(db) removes redundant prefix indexes when covered:
--   idx_uh_provider (covered by idx_uh_provider_model_timestamp)
--   idx_uh_timestamp (covered by idx_uh_dedup)
--   idx_call_logs_request_type (covered by idx_cl_request_provider)
--   idx_daily_usage_provider_model_date (covered by idx_daily_usage_unique)
--   idx_daily_usage_provider_model_date_composite (covered by idx_daily_usage_unique)
--   idx_hourly_usage_provider_model_date (covered by idx_hourly_usage_unique)
--   idx_hourly_usage_provider_model_date_composite (covered by idx_hourly_usage_unique)

-- -----------------------------------------------------------------------------
-- 4. Usage Evidence Schema (src/lib/db/usageEvidenceSchema.ts)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS request_cost_ledger (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  api_key_id TEXT NOT NULL,
  provider TEXT NOT NULL,
  model TEXT NOT NULL,
  tokens_input INTEGER NOT NULL DEFAULT 0,
  tokens_output INTEGER NOT NULL DEFAULT 0,
  tokens_cache_read INTEGER NOT NULL DEFAULT 0,
  tokens_cache_creation INTEGER NOT NULL DEFAULT 0,
  tokens_reasoning INTEGER NOT NULL DEFAULT 0,
  unit_price_input REAL NOT NULL DEFAULT 0,
  unit_price_output REAL NOT NULL DEFAULT 0,
  amount_usd REAL NOT NULL DEFAULT 0,
  service_tier TEXT NOT NULL DEFAULT 'standard',
  success INTEGER NOT NULL DEFAULT 1,
  timestamp TEXT NOT NULL,
  request_id TEXT
);
CREATE INDEX IF NOT EXISTS idx_rcl_api_key_timestamp ON request_cost_ledger(api_key_id, timestamp);
CREATE INDEX IF NOT EXISTS idx_rcl_timestamp ON request_cost_ledger(timestamp);

CREATE TABLE IF NOT EXISTS daily_usage_summary (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  provider TEXT NOT NULL,
  model TEXT NOT NULL,
  date TEXT NOT NULL,
  total_requests INTEGER NOT NULL DEFAULT 0,
  total_input_tokens INTEGER NOT NULL DEFAULT 0,
  total_output_tokens INTEGER NOT NULL DEFAULT 0,
  total_cost REAL NOT NULL DEFAULT 0.0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_daily_usage_provider_model_date_unique
  ON daily_usage_summary(provider, model, date);

-- ensureUsageEvidenceSchema(db) additions (guarded via PRAGMA table_info):
--   call_logs: usage_evidence TEXT
--   usage_history: usage_evidence TEXT, usage_provenance TEXT
--   request_cost_ledger: usage_evidence TEXT
--   daily_usage_summary: total_cache_read_tokens INTEGER, estimated_requests INTEGER,
--     unknown_evidence_requests INTEGER, cached_input_unknown_requests INTEGER

-- -----------------------------------------------------------------------------
-- 5. Indexed Inventory of All 271 Versioned Migrations (src/lib/db/migrations/*.sql)
-- -----------------------------------------------------------------------------
-- Total SQL migration files: 271
-- 001. 001_initial_schema.sql :: tables=[provider_connections, provider_nodes, key_value, combos, api_keys, db_meta, usage_history, call_logs, proxy_logs, domain_fallback_chains, domain_budgets, domain_cost_history, domain_lockout_state, domain_circuit_breakers, semantic_cache]
-- 002. 002_mcp_a2a_tables.sql :: tables=[mcp_tool_audit, a2a_tasks, a2a_task_events, routing_decisions, combo_adaptation_state]
-- 003. 003_provider_node_custom_paths.sql :: add=[provider_nodes.chat_path, provider_nodes.models_path]
-- 004. 004_proxy_registry.sql :: tables=[proxy_registry, proxy_assignments]
-- 005. 005_combo_agent_fields.sql :: add=[combos.system_message, combos.tool_filter_regex, combos.context_cache_protection]
-- 006. 006_detailed_request_logs.sql :: tables=[request_detail_logs]
-- 007. 007_search_request_type.sql :: add=[call_logs.request_type]
-- 008. 008_registered_keys.sql :: tables=[registered_keys, provider_key_limits, account_key_limits]
-- 009. 009_requested_model.sql :: add=[call_logs.requested_model]
-- 010. 010_model_combo_mappings.sql :: tables=[model_combo_mappings]
-- 011. 011_webhooks.sql :: tables=[webhooks]
-- 012. 012_fix_token_input_cache_tokens.sql :: dml/seed/data-migration
-- 013. 013_quota_snapshots.sql :: tables=[quota_snapshots]
-- 014. 014_unified_log_artifacts.sql :: dml/seed/data-migration
-- 015. 015_create_memories.sql :: tables=[memories]
-- 016. 016_create_skills.sql :: tables=[skills, skill_executions]
-- 017. 017_version_manager_upstream_proxy.sql :: tables=[version_manager, upstream_proxy_config]
-- 018. 018_call_logs_detailed_tokens.sql :: add=[call_logs.tokens_cache_read, call_logs.tokens_cache_creation, call_logs.tokens_reasoning]
-- 019. 019_context_handoffs.sql :: tables=[context_handoffs]
-- 020. 020_combo_sort_order.sql :: add=[combos.sort_order]
-- 021. 021_combo_call_log_targets.sql :: add=[call_logs.combo_step_id, call_logs.combo_execution_key]
-- 022. 022_add_memory_fts5.sql :: tables=[memories, memory_fts]
-- 023. 023_fix_memory_fts_uuid.sql :: tables=[memory_fts]; add=[memories.memory_id]
-- 024. 024_create_sync_tokens.sql :: tables=[sync_tokens]
-- 025. 025_call_logs_summary_storage.sql :: tables=[call_logs]
-- 026. 027_skill_mode_and_metadata.sql :: add=[skills.mode, skills.source_provider, skills.tags, skills.install_count]
-- 027. 028_create_files_and_batches.sql :: tables=[files, batches]
-- 028. 029_provider_connection_max_concurrent.sql :: add=[provider_connections.max_concurrent]
-- 029. 030_create_eval_runs.sql :: tables=[eval_runs]
-- 030. 031_create_eval_suites.sql :: tables=[eval_suites, eval_cases]
-- 031. 032_apikey_lifecycle.sql :: add=[api_keys.revoked_at, api_keys.expires_at, api_keys.last_used_at, api_keys.key_prefix, api_keys.ip_allowlist, api_keys.scopes]
-- 032. 033_create_reasoning_cache.sql :: tables=[reasoning_cache]
-- 033. 034_compression_settings.sql :: dml/seed/data-migration
-- 034. 035_standard_compression_config.sql :: dml/seed/data-migration
-- 035. 036_aggressive_compression.sql :: dml/seed/data-migration
-- 036. 037_ultra_compression.sql :: dml/seed/data-migration
-- 037. 038_compression_analytics.sql :: tables=[compression_analytics]
-- 038. 039_compression_cache_stats.sql :: tables=[compression_cache_stats]
-- 039. 040_oneproxy_proxy_fields.sql :: add=[proxy_registry.source, proxy_registry.quality_score, proxy_registry.latency_ms, proxy_registry.anonymity, proxy_registry.google_access, proxy_registry.last_validated, proxy_registry.country_code]
-- 040. 041_compression_receipts.sql :: add=[compression_analytics.actual_prompt_tokens, compression_analytics.actual_completion_tokens, compression_analytics.actual_total_tokens, compression_analytics.actual_cache_read_tokens, compression_analytics.actual_cache_write_tokens, compression_analytics.estimated_usd_saved, compression_analytics.mcp_description_tokens_saved, compression_analytics.multimodal_skip_count, compression_analytics.receipt_source, compression_analytics.validation_fallback, compression_analytics.output_mode]
-- 041. 042_compression_combos.sql :: tables=[compression_combos, compression_combo_assignments]
-- 042. 043_default_compression_combo_pipeline.sql :: dml/seed/data-migration
-- 043. 044_usage_history_api_key_backfill.sql :: dml/seed/data-migration
-- 044. 045_compression_tokens.sql :: add=[call_logs.tokens_compressed]
-- 045. 046_database_settings.sql :: dml/seed/data-migration
-- 046. 047_aggregation_tables.sql :: tables=[hourly_usage_summary, daily_usage_summary]
-- 047. 048_summary_indexes.sql :: indexes=[idx_daily_usage_provider_date, idx_daily_usage_model_date, idx_daily_usage_provider_model_date_composite, idx_hourly_usage_provider_date, idx_hourly_usage_model_date, idx_hourly_usage_provider_model_date_composite, idx_daily_usage_unique, idx_hourly_usage_unique]
-- 048. 049_compression_analytics_indexes.sql :: indexes=[idx_compression_analytics_timestamp, idx_compression_analytics_provider, idx_compression_analytics_provider_timestamp]
-- 049. 050_session_account_affinity.sql :: tables=[session_account_affinity]
-- 050. 051_hot_path_db_indexes.sql :: indexes=[idx_dch_key_timestamp, idx_usage_history_api_key_id_timestamp, idx_usage_history_api_key_name_timestamp, idx_call_logs_combo_name_timestamp]
-- 051. 052_api_key_combo_throttle.sql :: add=[api_keys.allowed_combos, api_keys.throttle_delay_ms]
-- 052. 053_remove_status_from_files.sql :: dml/seed/data-migration
-- 053. 054_usage_history_service_tier.sql :: add=[usage_history.service_tier]
-- 054. 056_mcp_accessibility_compression.sql :: dml/seed/data-migration
-- 055. 057_provider_connection_quota_window_thresholds.sql :: add=[provider_connections.quota_window_thresholds_json]
-- 056. 058_command_code_auth_sessions.sql :: tables=[command_code_auth_sessions]
-- 057. 059_manifest_routing.sql :: tables=[tier_config, tier_assignments]
-- 058. 060_create_gamification.sql :: tables=[leaderboard, user_levels, badge_definitions, user_badges, xp_audit_log, token_ledger, invite_tokens, community_servers]
-- 059. 061_cloud_agent_credentials.sql :: tables=[cloud_agent_credentials]
-- 060. 062_usage_history_combo_strategy.sql :: add=[usage_history.combo_strategy]
-- 061. 063_add_last_model_to_handoffs.sql :: add=[context_handoffs.last_model]
-- 062. 064_create_session_model_history.sql :: tables=[session_model_history]
-- 063. 065_middleware_hooks.sql :: tables=[middleware_hooks, middleware_logs]
-- 064. 066_api_key_groups.sql :: tables=[key_groups, group_model_permissions, key_group_members]
-- 065. 067_relay_proxies.sql :: tables=[relay_tokens, relay_rate_limits, relay_logs]
-- 066. 068_free_proxies.sql :: tables=[free_proxies]
-- 067. 069_webhook_deliveries.sql :: tables=[webhook_deliveries]
-- 068. 070_webhooks_kind_metadata.sql :: add=[webhooks.kind, webhooks.metadata_encrypted]
-- 069. 071_services.sql :: add=[version_manager.logs_buffer_path, version_manager.provider_expose, version_manager.last_sync_at]
-- 070. 072_free_proxies_fk.sql :: dml/seed/data-migration
-- 071. 073_per_model_token_limits.sql :: tables=[api_key_token_limits, api_key_token_counters, api_key_token_limit_reset_logs]
-- 072. 074_discovery_results.sql :: tables=[discovery_results]
-- 073. 075_api_key_self_service_usage_scopes.sql :: tables=[key_value]
-- 074. 076_create_plugins.sql :: tables=[plugins]
-- 075. 077_api_key_stream_default_mode.sql :: add=[api_keys.stream_default_mode]
-- 076. 078_quota_consumption.sql :: tables=[quota_consumption]
-- 077. 079_provider_plans.sql :: tables=[provider_plans]
-- 078. 080_agent_bridge.sql :: tables=[agent_bridge_state, agent_bridge_mappings, agent_bridge_bypass]
-- 079. 081_inspector_custom_hosts.sql :: tables=[inspector_custom_hosts]
-- 080. 082_inspector_sessions.sql :: tables=[inspector_sessions, inspector_session_requests]
-- 081. 083_memory_vec.sql :: tables=[memory_vec_meta]; add=[memories.needs_reindex]
-- 082. 084_playground_presets.sql :: tables=[playground_presets]
-- 083. 085_quota_pools.sql :: tables=[quota_pools, quota_allocations]
-- 084. 086_api_key_allowed_quotas.sql :: add=[api_keys.allowed_quotas]
-- 085. 087_quota_pool_connections.sql :: tables=[quota_pool_connections]
-- 086. 088_quota_groups.sql :: tables=[quota_groups]; add=[quota_pools.group_id]
-- 087. 089_add_disable_non_public_to_api_keys.sql :: add=[api_keys.disable_non_public_models]
-- 088. 090_plugin_metrics.sql :: tables=[plugin_metrics]
-- 089. 091_plugin_analytics.sql :: tables=[plugin_analytics]
-- 090. 092_api_key_context_sources.sql :: tables=[api_key_context_sources]
-- 091. 093_proxy_enable_toggles.sql :: add=[provider_connections.proxy_enabled]
-- 092. 094_per_key_proxy_toggles.sql :: add=[provider_connections.per_key_proxy_enabled]
-- 093. 095_provider_node_custom_headers.sql :: add=[provider_nodes.custom_headers_json]
-- 094. 096_sync_context_cache_protection.sql :: dml/seed/data-migration
-- 095. 097_model_intelligence.sql :: tables=[model_intelligence]
-- 096. 098_clear_semantic_cache_for_key_isolation.sql :: dml/seed/data-migration
-- 097. 099_proxy_family.sql :: add=[proxy_registry.family, upstream_proxy_config.family]
-- 098. 100_cli_access_tokens.sql :: tables=[cli_access_tokens]
-- 099. 101_api_key_usage_limits.sql :: add=[api_keys.usage_limit_enabled, api_keys.daily_usage_limit_usd, api_keys.weekly_usage_limit_usd]
-- 100. 102_compression_engines_map.sql :: dml/seed/data-migration
-- 101. 103_strip_legacy_combo_config_keys.sql :: dml/seed/data-migration
-- 102. 104_normalize_database_cache_size.sql :: dml/seed/data-migration
-- 103. 105_usage_history_endpoint.sql :: add=[usage_history.endpoint]
-- 104. 106_quota_allocation_model_caps.sql :: tables=[quota_allocation_model_caps]
-- 105. 107_quota_combos_quota_share_strategy.sql :: dml/seed/data-migration
-- 106. 108_provider_quota_reset_events.sql :: tables=[provider_quota_reset_events]
-- 107. 109_call_logs_correlation_id.sql :: add=[call_logs.correlation_id]
-- 108. 110_model_context_overrides.sql :: tables=[model_context_overrides]
-- 109. 111_memory_typed_decay.sql :: add=[memories.access_count, memories.last_accessed_at]
-- 110. 112_batch_item_checkpoints.sql :: tables=[batch_item_checkpoints]
-- 111. 113_provider_node_icon_url.sql :: add=[provider_nodes.icon_url]
-- 112. 114_mux_service_seed.sql :: dml/seed/data-migration
-- 113. 115_bifrost_service.sql :: dml/seed/data-migration
-- 114. 116_call_logs_reasoning_source.sql :: add=[call_logs.reasoning_source, call_logs.reasoning_chars]
-- 115. 117_proxy_pool_rotation.sql :: tables=[proxy_assignments, proxy_scope_rotation]
-- 116. 118_provider_param_filters.sql :: dml/seed/data-migration
-- 117. 119_model_capability_overrides.sql :: tables=[model_capability_overrides]
-- 118. 120_interception_rules.sql :: dml/seed/data-migration
-- 119. 122_free_proxy_sync_errors.sql :: tables=[free_proxy_sync_errors]
-- 120. 123_quota_auto_ping.sql :: add=[provider_connections.last_ping_at, provider_connections.last_pinged_reset_key]
-- 121. 124_generic_session_affinity_ttl.sql :: dml/seed/data-migration
-- 122. 125_provider_connection_quota_visibility.sql :: add=[provider_connections.quota_visible]
-- 123. 126_reasoning_routing_rules.sql :: tables=[reasoning_routing_rules]
-- 124. 127_usage_history_account_identity.sql :: indexes=[idx_uh_account_key]
-- 125. 128_auto_candidate_overrides.sql :: tables=[auto_candidate_overrides]
-- 126. 129_usage_history_codex_strong_identity.sql :: dml/seed/data-migration
-- 127. 130_remove_unregistered_qwen_data.sql :: dml/seed/data-migration
-- 128. 131_proxy_subscriptions.sql :: tables=[proxy_subscriptions]; add=[proxy_registry.subscription_id]
-- 129. 132_proxy_subscriptions_meta.sql :: add=[proxy_subscriptions.last_error_at, proxy_subscriptions.consecutive_failures]
-- 130. 133_call_logs_session_tag.sql :: add=[call_logs.session_tag]
-- 131. 134_proxy_logs_egress_ip.sql :: add=[proxy_logs.egress_ip]
-- 132. 135_migrate_model_capability_max_token.sql :: dml/seed/data-migration
-- 133. 136_radar_cache_settings.sql :: tables=[radar_feed_cache, radar_settings]
-- 134. 137_auto_restart_adopted.sql :: add=[version_manager.auto_restart_adopted]
-- 135. 138_dario_fallback_backend.sql :: add=[upstream_proxy_config.fallback_backend]
-- 136. 139_ccr_blocks.sql :: tables=[ccr_blocks]
-- 137. 140_connection_runtime_state.sql :: tables=[connection_runtime_state]
-- 138. 141_modality_bridge_settings.sql :: dml/seed/data-migration
-- 139. 142_radar_referrals_cache.sql :: tables=[radar_referrals_cache]
-- 140. 143_api_key_cache_default_mode.sql :: add=[api_keys.cache_default_mode]
-- 141. 144_radar_offers_cache.sql :: tables=[radar_offers_cache]
-- 142. 145_radar_intel_cache.sql :: tables=[radar_intel_cache]
-- 143. 146_job_registry.sql :: tables=[jobs, job_runs]
-- 144. 147_api_keys_model_access_mode.sql :: add=[api_keys.model_access_mode]
-- 145. 148_provider_quota_state.sql :: tables=[provider_quota_state]
-- 146. 149_api_key_combo_access.sql :: dml/seed/data-migration
-- 147. 150_api_key_compression_enabled.sql :: add=[api_keys.compression_enabled]
-- 148. 151_windsurf_to_devin_desktop.sql :: dml/seed/data-migration
-- 149. 152_remove_puter_provider.sql :: dml/seed/data-migration
-- 150. 153_radar_local_model_state.sql :: tables=[radar_local_model_state]
-- 151. 154_call_logs_response_id.sql :: add=[call_logs.response_id]
-- 152. 155_agentic_conversations.sql :: tables=[agentic_conversations]
-- 153. 156_conversation_turn_nodes.sql :: tables=[conversation_turn_nodes]
-- 154. 157_exclusive_connection_leases.sql :: tables=[exclusive_connection_leases]
-- 155. 158_call_logs_error_type.sql :: add=[call_logs.error_type]
-- 156. 159_remove_mimocode_provider.sql :: dml/seed/data-migration
-- 157. 160_rename_freepik_to_magnific.sql :: dml/seed/data-migration
-- 158. 161_config_audit_log.sql :: tables=[config_audit_log]
-- 159. 162_remove_hackclub_provider.sql :: dml/seed/data-migration
-- 160. 163_radar_feed_cache_generated_at.sql :: add=[radar_feed_cache.generated_at]
-- 161. 164_retire_microsoft_designer_web.sql :: dml/seed/data-migration
-- 162. 165_retire_felo_web.sql :: dml/seed/data-migration
-- 163. 166_retire_gpl_derived_providers.sql :: dml/seed/data-migration
-- 164. 167_retire_qwen_web.sql :: dml/seed/data-migration
-- 165. 168_retire_chatgpt_web.sql :: dml/seed/data-migration
-- 166. 169_model_capabilities.sql :: tables=[model_capabilities]
-- 167. 170_log_export_destinations.sql :: tables=[log_export_destinations]
-- 168. 171_restore_chatgpt_web_cleanroom.sql :: dml/seed/data-migration
-- 169. 172_provider_node_daily_quota_reset.sql :: add=[provider_nodes.daily_quota_reset_timezone, provider_nodes.daily_quota_reset_hour]
-- 170. 173_call_logs_video_content_removed.sql :: add=[call_logs.video_content_removed]
-- 171. 174_server_tool_executions.sql :: tables=[server_tool_executions]
-- 172. 175_call_logs_provider_stats_indexes.sql :: indexes=[idx_cl_provider_timestamp, idx_cl_request_provider]
-- 173. 176_xp_action_counts.sql :: tables=[xp_action_counts]
-- 174. 177_provider_connection_synced_models_at.sql :: add=[provider_connections.synced_models_at]
-- 175. 178_memory_fts_au_conditional.sql :: dml/seed/data-migration
-- 176. 179_proxy_logs_upstream_status.sql :: add=[proxy_logs.upstream_status]
-- 177. 180_openwa_service_seed.sql :: dml/seed/data-migration
-- 178. 181_proxy_logs_proxy_name.sql :: add=[proxy_logs.proxy_name]
-- 179. 182_request_cost_ledger_and_key_quota.sql :: tables=[request_cost_ledger, api_key_quota_limits, api_key_quota_counters]
-- 180. 183_proxy_logs_rotation_account.sql :: add=[proxy_logs.rotation_account]
-- 181. 184_proxy_logs_correlation_id.sql :: add=[proxy_logs.correlation_id]
-- 182. 185_usage_history_cpa_auth_index.sql :: add=[usage_history.cpa_auth_index]
-- 183. 186_conversation_turn_nodes_last_seen_index.sql :: indexes=[idx_turn_nodes_last_seen]
-- 184. 187_proxy_logs_attempts.sql :: add=[proxy_logs.attempt_number, proxy_logs.attempt_issue]
-- 185. 188_call_logs_reasoning_encrypted.sql :: add=[call_logs.reasoning_duration_ms, call_logs.reasoning_effort_requested, call_logs.reasoning_effort_upstream, call_logs.reasoning_encrypted]
-- 186. 189_quota_schedules.sql :: tables=[quota_schedules]
-- 187. 190_call_logs_content_provenance.sql :: add=[call_logs.has_content, call_logs.usage_provenance]
-- 188. 191_call_logs_resilience_actions.sql :: add=[call_logs.resilience_actions]
-- 189. 192_call_logs_added_wait.sql :: add=[call_logs.added_wait_ms, call_logs.added_wait_cause]
-- 190. 193_proxy_subscription_selector_control.sql :: add=[proxy_subscriptions.control_url, proxy_subscriptions.control_secret_enc, proxy_subscriptions.selector_min_gap_seconds, proxy_subscriptions.selector_last_switch_at, proxy_subscriptions.selector_last_switch_result, proxy_subscriptions.selector_last_switch_member]
-- 191. 194_proxy_logs_attempt_timing.sql :: add=[proxy_logs.headers_ms, proxy_logs.first_chunk_ms]
-- 192. 195_call_logs_ttft_ms.sql :: add=[call_logs.ttft_ms]
-- 193. 196_token_limits_unique_per_window.sql :: tables=[api_key_token_limits_new]
-- 194. 197_proxy_subscription_core_config.sql :: add=[proxy_subscriptions.core_config_path, proxy_subscriptions.selector_last_switch_kind]
-- 195. 198_proxy_subscription_core_binary.sql :: add=[proxy_subscriptions.core_binary_path]
-- 196. 199_proxy_operator_egress.sql :: tables=[proxy_operator_egress]
-- 197. 200_provider_health_matrix_covering_index.sql :: indexes=[idx_cl_health_matrix_cover]
-- 198. 201_drop_unused_turn_node_indexes.sql :: dml/seed/data-migration
-- 199. 20261115112344_truthful_usage_evidence.sql :: add=[call_logs.usage_evidence, usage_history.usage_evidence, usage_history.usage_provenance, request_cost_ledger.usage_evidence]
-- 200. 20261115112345_daily_usage_evidence.sql :: add=[daily_usage_summary.estimated_requests, daily_usage_summary.unknown_evidence_requests, daily_usage_summary.cached_input_unknown_requests]
-- 201. 20261115151606_call_logs_artifact_overflow_order_index.sql :: indexes=[idx_cl_artifact_overflow_order]
-- 202. 20261115153452_xp_audit_log_created_at_index.sql :: indexes=[idx_xp_audit_log_created_cover]
-- 203. 20261115153725_skills_unique_owner_name_version.sql :: indexes=[idx_skills_owner_name_version]
-- 204. 20261115231913_agent_session_messages.sql :: tables=[agent_session_messages]
-- 205. 20261116083713_cost_reprice_cursor.sql :: tables=[cost_reprice_cursor]
-- 206. 20261116102450_launch_sessions.sql :: tables=[launch_sessions]
-- 207. 20261118120853_compression_run_telemetry.sql :: tables=[compression_run_telemetry]
-- 208. 20261118212845_cloud_agent_tasks.sql :: tables=[cloud_agent_tasks]
-- 209. 20261118212858_compression_engine_breakdown.sql :: tables=[compression_engine_breakdown]
-- 210. 20261119144750_cache_metrics.sql :: tables=[cache_metrics]
-- 211. 20261120092003_quota_percent_ledger.sql :: tables=[quota_percent_ledger, quota_percent_ledger_tokens]
-- 212. 20261121004221_quota_consent_lending.sql :: add=[quota_allocations.lending_percent, quota_allocations.lending_until, quota_pools.borrow_mode]
-- 213. 20261121024244_quota_member_breakdown.sql :: add=[quota_pools.member_breakdown]
-- 214. 20261123194156_prompt_templates.sql :: tables=[prompt_templates]
-- 215. 20261123220943_call_logs_buyer_cost_micro.sql :: add=[call_logs.buyer_cost_micro]
-- 216. 20261123224456_proxy_registry_rotating_egress.sql :: add=[proxy_registry.rotating_egress]
-- 217. 20261126132654_model_availability_evidence.sql :: tables=[model_availability_evidence, model_availability_requests]; add=[provider_connections.model_availability_revision]
-- 218. 20261126161248_semantic_cache_original_cost_usd.sql :: add=[semantic_cache.original_cost_usd]
-- 219. 20261129025252_call_logs_stream_output_timing.sql :: add=[call_logs.generation_ms, call_logs.max_output_gap_ms]
-- 220. 20261129125404_add_daily_credit_check_ins.sql :: tables=[daily_check_in_enabled_providers, daily_check_in_attempts]
-- 221. 20261129125700_api_key_compression_engines.sql :: add=[api_keys.compression_engines]
-- 222. 20261129143055_webhook_delivery_queue.sql :: tables=[webhook_delivery_queue]
-- 223. 20261129143352_add_model_capability_probes.sql :: tables=[model_capability_probes]
-- 224. 20261129160131_api_key_token_limit_metrics.sql :: tables=[api_key_token_limits_by_metric]; add=[api_key_token_limits.metric]
-- 225. 20261130005449_call_log_context_token_counts.sql :: add=[call_logs.context_token_counts]
-- 226. 20261130091000_passkeys.sql :: tables=[passkeys]
-- 227. 20261130222148_call_logs_quota_metadata.sql :: add=[call_logs.quota_id, call_logs.quota_window, call_logs.retry_delay_ms, call_logs.reset_at]
-- 228. 20261202094203_radar_promotions_cache.sql :: tables=[radar_promotions_cache]
-- 229. 20261202212114_radar_star_pass.sql :: add=[radar_settings.star_pass_encrypted, radar_settings.star_github_token_encrypted, radar_settings.star_login, radar_settings.star_pass_expires_at, radar_settings.star_gate_mode, radar_settings.star_gate_enforce_after, radar_settings.star_last_gate_result]
-- 230. 20261203131002_quota_snapshot_latest_by_window.sql :: indexes=[idx_quota_snapshots_conn_window_latest]
-- 231. 20261204030451_radar_voter_id.sql :: tables=[radar_voter_id]
-- 232. 202_model_capabilities_reasoning_efforts.sql :: add=[model_capabilities.reasoning_efforts]
-- 233. 203_memory_fts_content_rowid.sql :: tables=[memory_fts]
-- 234. 204_llmlingua_service.sql :: dml/seed/data-migration
-- 235. 205_api_key_codex_service_mode.sql :: add=[api_keys.codex_service_mode]
-- 236. 206_codex_wakeup_tasks.sql :: tables=[codex_wakeup_tasks, codex_wakeup_runs]
-- 237. 207_remove_opencode_free_provider.sql :: dml/seed/data-migration
-- 238. 208_proxy_subscription_selector_last_switch_by_selector.sql :: add=[proxy_subscriptions.selector_last_switch_by_selector]
-- 239. 209_call_logs_artifact_relpath_index.sql :: indexes=[idx_cl_artifact_relpath]
-- 240. 210_call_logs_detail_pending.sql :: add=[call_logs.detail_pending_until]
-- 241. 211_recreate_turn_nodes_content_hash_index.sql :: indexes=[idx_turn_nodes_content_hash]
-- 242. 212_usage_history_provider_reported_cost.sql :: add=[usage_history.provider_credits, usage_history.provider_cost_usd]
-- 243. 213_api_key_preferred_connections.sql :: add=[api_keys.preferred_connections]
-- 244. 214_call_logs_client_session_id.sql :: add=[call_logs.client_session_id]
-- 245. 215_team_cost_centers.sql :: tables=[teams, api_key_billing_team_history, daily_team_usage_summary]
-- 246. 216_team_cost_shapes.sql :: add=[daily_team_usage_summary.token_shapes_json, daily_team_usage_summary.successful_token_shapes_json]
-- 247. 217_quota_recovery_tickets.sql :: tables=[quota_recovery_tickets]
-- 248. 218_proxy_subscription_mirror_urls.sql :: add=[proxy_subscriptions.mirror_urls]
-- 249. 219_semantic_cache_expires_at_index.sql :: indexes=[idx_semantic_cache_expires_at]
-- 250. 220_compression_combos_output_styles.sql :: add=[compression_combos.output_styles]
-- 251. 221_singbox_service_seed.sql :: dml/seed/data-migration
-- 252. 222_entra_sso_identities.sql :: tables=[sso_identities]; add=[api_keys.source]
-- 253. 223_call_logs_queue_wait_ms.sql :: add=[call_logs.queue_wait_ms]
-- 254. 224_proxy_logs_egress_ip_families.sql :: add=[proxy_logs.egress_ip_v4, proxy_logs.egress_ip_v6]
-- 255. 225_token_ledger_balance_indexes.sql :: indexes=[idx_token_ledger_to_created, idx_token_ledger_from_created]
-- 256. 226_request_cost_ledger_read_indexes.sql :: indexes=[idx_rcl_api_key_ts_cover, idx_rcl_request_id]
-- 257. 227_quota_recovery_due_cover.sql :: indexes=[idx_quota_recovery_due]
-- 258. 228_purge_orphaned_provider_catalogs.sql :: dml/seed/data-migration
-- 259. 229_api_key_five_hour_limit.sql :: add=[api_keys.five_hour_usage_limit_usd]
-- 260. 230_call_logs_cache_write_tiers.sql :: add=[call_logs.tokens_cache_creation_5m, call_logs.tokens_cache_creation_1h, call_logs.cache_creation_tier_status, call_logs.cache_write_cost_usd, call_logs.cache_write_priced_tokens]
-- 261. 231_daily_cached_input.sql :: add=[daily_usage_summary.total_cache_read_tokens]
-- 262. 232_proxy_payload_traffic.sql :: tables=[proxy_payload_traffic]
-- 263. 233_api_key_self_service_settings.sql :: tables=[api_key_self_service_settings]
-- 264. 234_agent_sessions.sql :: tables=[agent_sessions]
-- 265. 235_usage_history_agent_session_id.sql :: add=[usage_history.agent_session_id]
-- 266. 236_key_templates.sql :: tables=[key_templates]
-- 267. 237_usage_history_calculated_cost.sql :: add=[usage_history.calculated_cost_usd, usage_history.billing_unit, usage_history.billing_quantity, usage_history.billing_unit_price_usd]
-- 268. 238_codex_connection_fences.sql :: tables=[codex_connection_fences]
-- 269. 239_call_logs_pending_detail_index.sql :: indexes=[idx_cl_detail_pending]
-- 270. 240_provider_node_custom_json_config.sql :: add=[provider_nodes.custom_json_config_json]
-- 271. 241_seen_models.sql :: tables=[seen_models]
