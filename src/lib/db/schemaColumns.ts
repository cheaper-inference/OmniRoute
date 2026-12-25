/**
 * db/schemaColumns.ts — idempotent schema-column reconciliation + table introspection.
 *
 * Extracted from db/core.ts (god-file decomposition): the helpers that bring older SQLite
 * files up to the current column set (ALTER TABLE … ADD COLUMN, guarded by PRAGMA
 * table_info) plus the small introspection utilities they build on. Each takes the db
 * handle explicitly — no module state — so they live as a co-located leaf that core.ts
 * calls during getDbInstance() bootstrap. Behavior-preserving move.
 */

import type { SqliteAdapter } from "./adapters/types";

type SqliteDatabase = SqliteAdapter;

const PROVIDER_CONNECTION_HEALED_COLUMNS: ReadonlyArray<readonly [string, string]> = [
  ["auth_type", "TEXT"],
  ["name", "TEXT"],
  ["email", "TEXT"],
  ["display_name", "TEXT"],
  ["provider_specific_data", "TEXT"],
  ["rate_limit_protection", "INTEGER DEFAULT 0"],
  ["last_used_at", "TEXT"],
  ["default_model", "TEXT"], // legacy-schema hole; later data migrations read it
  ["last_ping_at", "TEXT"], // added by 123_quota_auto_ping; back-filled here for divergent lineages
  ["last_pinged_reset_key", "TEXT"], // added by 123_quota_auto_ping; back-filled here for divergent lineages
  // 001 columns a pre-001 legacy table can lack; the Codex fence triggers (228) read them on
  // every provider_connections UPDATE, so a missing one would fail every write.
  ["access_token", "TEXT"],
  ["project_id", "TEXT"],
  ["test_status", "TEXT"],
  ["last_error", "TEXT"],
  ["last_error_at", "TEXT"],
  ["rate_limited_until", "TEXT"],
];

export function ensureProviderConnectionsColumns(db: SqliteDatabase) {
  try {
    const columns = db.prepare("PRAGMA table_info(provider_connections)").all() as Array<{
      name?: string;
    }>;
    const columnNames = new Set(columns.map((column) => String(column.name ?? "")));
    for (const [column, type] of PROVIDER_CONNECTION_HEALED_COLUMNS) {
      if (!columnNames.has(column)) {
        db.exec(`ALTER TABLE provider_connections ADD COLUMN ${column} ${type}`);
        console.log(`[DB] Added provider_connections.${column} column`);
      }
    }
    if (!columnNames.has("group")) {
      db.exec('ALTER TABLE provider_connections ADD COLUMN "group" TEXT');
      console.log('[DB] Added provider_connections."group" column');
    }
    if (!columnNames.has("max_concurrent")) {
      db.exec("ALTER TABLE provider_connections ADD COLUMN max_concurrent INTEGER");
      console.log("[DB] Added provider_connections.max_concurrent column");
    }
    if (!columnNames.has("proxy_enabled")) {
      db.exec(
        "ALTER TABLE provider_connections ADD COLUMN proxy_enabled INTEGER NOT NULL DEFAULT 1"
      );
      console.log("[DB] Added provider_connections.proxy_enabled column");
    }
    if (!columnNames.has("per_key_proxy_enabled")) {
      db.exec(
        "ALTER TABLE provider_connections ADD COLUMN per_key_proxy_enabled INTEGER NOT NULL DEFAULT 0"
      );
      console.log("[DB] Added provider_connections.per_key_proxy_enabled column");
    }
    if (!columnNames.has("quota_visible")) {
      db.exec(
        "ALTER TABLE provider_connections ADD COLUMN quota_visible INTEGER NOT NULL DEFAULT 1"
      );
      console.log("[DB] Added provider_connections.quota_visible column");
    }
    if (!columnNames.has("quota_window_thresholds_json")) {
      db.exec("ALTER TABLE provider_connections ADD COLUMN quota_window_thresholds_json TEXT");
      console.log("[DB] Added provider_connections.quota_window_thresholds_json column");
    }
    if (!columnNames.has("rate_limit_overrides_json")) {
      db.exec("ALTER TABLE provider_connections ADD COLUMN rate_limit_overrides_json TEXT");
      console.log("[DB] Added provider_connections.rate_limit_overrides_json column");
    }
    // `refresh_token` is part of 001_initial_schema.sql, but `CREATE TABLE IF NOT EXISTS`
    // is a no-op on a pre-existing legacy table that predates it — heal it defensively
    // before the index below relies on it, or a very old DB fails startup entirely.
    if (!columnNames.has("refresh_token")) {
      db.exec("ALTER TABLE provider_connections ADD COLUMN refresh_token TEXT");
      console.log("[DB] Added provider_connections.refresh_token column");
    }
    db.exec(
      "CREATE INDEX IF NOT EXISTS idx_pc_max_concurrent ON provider_connections(provider, max_concurrent)"
    );
    db.exec(
      "CREATE INDEX IF NOT EXISTS idx_pc_auth_active_refresh ON provider_connections(auth_type, is_active, refresh_token)"
    );
    db.exec(
      "CREATE INDEX IF NOT EXISTS idx_pc_provider_auth_type ON provider_connections(provider, auth_type)"
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn("[DB] Failed to verify provider_connections schema:", message);
  }
}

// Each index on the left is a leftmost prefix of the index on the right (or has exactly the same
// columns), so it only adds write cost. Old migrations (001, 007, 025, 047, 048) still create
// them; this runs after migrations on every boot and drops them. The wider index must exist
// first, so no lookup is left without an index. The summary tables' UNIQUE indexes (048) back the
// rollup's ON CONFLICT and stay.
const PREFIX_DUPLICATE_INDEXES = [
  ["idx_uh_provider", "idx_uh_provider_model_timestamp"],
  ["idx_uh_timestamp", "idx_uh_dedup"],
  ["idx_call_logs_request_type", "idx_cl_request_provider"],
  ["idx_daily_usage_provider_model_date", "idx_daily_usage_unique"],
  ["idx_daily_usage_provider_model_date_composite", "idx_daily_usage_unique"],
  ["idx_hourly_usage_provider_model_date", "idx_hourly_usage_unique"],
  ["idx_hourly_usage_provider_model_date_composite", "idx_hourly_usage_unique"],
] as const;

export function dropPrefixDuplicateIndexes(db: SqliteDatabase) {
  try {
    for (const [redundant, covering] of PREFIX_DUPLICATE_INDEXES) {
      const hasCovering = db
        .prepare("SELECT 1 FROM sqlite_master WHERE type = 'index' AND name = ?")
        .get(covering);
      if (hasCovering) db.exec(`DROP INDEX IF EXISTS ${redundant}`);
    }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn("[DB] Failed to drop prefix-duplicate indexes:", message);
  }
}

export function ensureUsageHistoryAccountIndex(db: SqliteDatabase) {
  try {
    db.exec("CREATE INDEX IF NOT EXISTS idx_uh_account_key ON usage_history(account_key)");
    db.exec(`
      CREATE INDEX IF NOT EXISTS idx_uh_account_label_latest
      ON usage_history(account_key, COALESCE(account_label_priority, 0) DESC, timestamp DESC, id DESC)
      WHERE NULLIF(TRIM(account_label), '') IS NOT NULL
    `);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn("[DB] Failed to verify usage_history account index:", message);
  }
}

// Cloud initialization uses the inline schema without versioned migrations.
// Reconcile stored-cost columns here as well as in the disk migration path.
const USAGE_HISTORY_BILLING_COLUMNS: ReadonlyArray<readonly [string, string]> = [
  ["provider_cost_usd", "REAL CHECK(provider_cost_usd >= 0)"],
  ["calculated_cost_usd", "REAL CHECK(calculated_cost_usd >= 0)"],
  ["billing_unit", "TEXT"],
  ["billing_quantity", "REAL CHECK(billing_quantity >= 0)"],
  ["billing_unit_price_usd", "REAL CHECK(billing_unit_price_usd >= 0)"],
];

function ensureUsageHistoryBillingColumns(db: SqliteDatabase, columnNames: Set<string>) {
  for (const [column, type] of USAGE_HISTORY_BILLING_COLUMNS) {
    if (!columnNames.has(column)) {
      db.exec(`ALTER TABLE usage_history ADD COLUMN ${column} ${type}`);
    }
  }
}

export function ensureUsageHistoryColumns(db: SqliteDatabase) {
  try {
    const columns = db.prepare("PRAGMA table_info(usage_history)").all() as Array<{
      name?: string;
    }>;
    const columnNames = new Set(columns.map((column) => String(column.name ?? "")));

    if (!columnNames.has("success")) {
      db.exec("ALTER TABLE usage_history ADD COLUMN success INTEGER DEFAULT 1");
      console.log("[DB] Added usage_history.success column");
    }
    ensureUsageHistoryBillingColumns(db, columnNames);
    if (!columnNames.has("end_user_id")) {
      db.exec("ALTER TABLE usage_history ADD COLUMN end_user_id TEXT");
    }
    if (!columnNames.has("latency_ms")) {
      db.exec("ALTER TABLE usage_history ADD COLUMN latency_ms INTEGER DEFAULT 0");
      console.log("[DB] Added usage_history.latency_ms column");
    }
    if (!columnNames.has("ttft_ms")) {
      db.exec("ALTER TABLE usage_history ADD COLUMN ttft_ms INTEGER DEFAULT 0");
      console.log("[DB] Added usage_history.ttft_ms column");
    }
    if (!columnNames.has("error_code")) {
      db.exec("ALTER TABLE usage_history ADD COLUMN error_code TEXT");
      console.log("[DB] Added usage_history.error_code column");
    }
    if (!columnNames.has("service_tier")) {
      db.exec("ALTER TABLE usage_history ADD COLUMN service_tier TEXT DEFAULT 'standard'");
      console.log("[DB] Added usage_history.service_tier column");
    }
    db.exec("CREATE INDEX IF NOT EXISTS idx_uh_service_tier ON usage_history(service_tier)");
    if (!columnNames.has("combo_strategy")) {
      db.exec("ALTER TABLE usage_history ADD COLUMN combo_strategy TEXT DEFAULT 'direct'");
      console.log("[DB] Added usage_history.combo_strategy column");
    }
    db.exec("CREATE INDEX IF NOT EXISTS idx_uh_combo_strategy ON usage_history(combo_strategy)");
    if (!columnNames.has("account_key")) {
      db.exec("ALTER TABLE usage_history ADD COLUMN account_key TEXT");
      console.log("[DB] Added usage_history.account_key column");
    }
    if (!columnNames.has("account_label")) {
      db.exec("ALTER TABLE usage_history ADD COLUMN account_label TEXT");
      console.log("[DB] Added usage_history.account_label column");
    }
    if (!columnNames.has("account_label_priority")) {
      db.exec("ALTER TABLE usage_history ADD COLUMN account_label_priority INTEGER DEFAULT 0");
      console.log("[DB] Added usage_history.account_label_priority column");
    }
    if (!columnNames.has("billing_team_id")) {
      db.exec("ALTER TABLE usage_history ADD COLUMN billing_team_id TEXT");
      console.log("[DB] Added usage_history.billing_team_id column");
    }
    if (!columnNames.has("team_rollup_processed_at")) {
      db.exec("ALTER TABLE usage_history ADD COLUMN team_rollup_processed_at TEXT");
      console.log("[DB] Added usage_history.team_rollup_processed_at column");
    }
    db.exec(
      "CREATE INDEX IF NOT EXISTS idx_uh_provider_model_timestamp ON usage_history(provider, model, timestamp)"
    );
    db.exec(
      `CREATE INDEX IF NOT EXISTS idx_uh_dedup ON usage_history(
        timestamp,
        COALESCE(provider, ''),
        COALESCE(model, ''),
        COALESCE(connection_id, ''),
        COALESCE(api_key_id, ''),
        tokens_input,
        tokens_output
      )`
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn("[DB] Failed to verify usage_history schema:", message);
  }
}

export function ensureCallLogsColumns(db: SqliteDatabase) {
  try {
    const columns = db.prepare("PRAGMA table_info(call_logs)").all() as Array<{
      name?: string;
    }>;
    const columnNames = new Set(columns.map((column) => String(column.name ?? "")));

    if (!columnNames.has("artifact_relpath")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN artifact_relpath TEXT");
      console.log("[DB] Added call_logs.artifact_relpath column");
    }
    if (!columnNames.has("has_pipeline_details")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN has_pipeline_details INTEGER DEFAULT 0");
      console.log("[DB] Added call_logs.has_pipeline_details column");
    }
    if (!columnNames.has("requested_model")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN requested_model TEXT DEFAULT NULL");
      console.log("[DB] Added call_logs.requested_model column");
    }
    if (!columnNames.has("request_type")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN request_type TEXT DEFAULT NULL");
      console.log("[DB] Added call_logs.request_type column");
    }
    if (!columnNames.has("tokens_cache_read")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN tokens_cache_read INTEGER DEFAULT NULL");
      console.log("[DB] Added call_logs.tokens_cache_read column");
    }
    if (!columnNames.has("tokens_cache_creation")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN tokens_cache_creation INTEGER DEFAULT NULL");
      console.log("[DB] Added call_logs.tokens_cache_creation column");
    }
    if (!columnNames.has("tokens_reasoning")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN tokens_reasoning INTEGER DEFAULT NULL");
      console.log("[DB] Added call_logs.tokens_reasoning column");
    }
    // Nullable diagnostic columns: leave existing rows unmeasured.
    for (const [column, type] of [
      ["tokens_cache_creation_5m", "REAL"],
      ["tokens_cache_creation_1h", "REAL"],
      ["cache_creation_tier_status", "TEXT"],
      ["cache_write_cost_usd", "REAL"],
      ["cache_write_priced_tokens", "REAL"],
      ["generation_ms", "INTEGER"],
      ["max_output_gap_ms", "INTEGER"],
    ]) {
      if (!columnNames.has(column)) db.exec(`ALTER TABLE call_logs ADD COLUMN ${column} ${type}`);
    }
    if (!columnNames.has("cache_source")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN cache_source TEXT DEFAULT 'upstream'");
      console.log("[DB] Added call_logs.cache_source column");
    }
    if (!columnNames.has("combo_step_id")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN combo_step_id TEXT DEFAULT NULL");
      console.log("[DB] Added call_logs.combo_step_id column");
    }
    if (!columnNames.has("combo_execution_key")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN combo_execution_key TEXT DEFAULT NULL");
      console.log("[DB] Added call_logs.combo_execution_key column");
    }
    if (!columnNames.has("error_summary")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN error_summary TEXT DEFAULT NULL");
      console.log("[DB] Added call_logs.error_summary column");
    }
    if (!columnNames.has("detail_state")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN detail_state TEXT DEFAULT 'none'");
      console.log("[DB] Added call_logs.detail_state column");
    }
    if (!columnNames.has("artifact_size_bytes")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN artifact_size_bytes INTEGER DEFAULT NULL");
      console.log("[DB] Added call_logs.artifact_size_bytes column");
    }
    if (!columnNames.has("artifact_sha256")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN artifact_sha256 TEXT DEFAULT NULL");
      console.log("[DB] Added call_logs.artifact_sha256 column");
    }
    if (!columnNames.has("has_request_body")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN has_request_body INTEGER DEFAULT 0");
      console.log("[DB] Added call_logs.has_request_body column");
    }
    if (!columnNames.has("has_response_body")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN has_response_body INTEGER DEFAULT 0");
      console.log("[DB] Added call_logs.has_response_body column");
    }
    if (!columnNames.has("request_summary")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN request_summary TEXT DEFAULT NULL");
      console.log("[DB] Added call_logs.request_summary column");
    }
    // added by 173_call_logs_video_content_removed; back-filled here because
    // resolvePreviousResponseState SELECTs it on every continuation lookup — a
    // lineage that skipped the migration would throw "no such column" there
    // rather than fail closed. Same hole #12470 closed for provider_connections.
    if (!columnNames.has("video_content_removed")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN video_content_removed INTEGER NOT NULL DEFAULT 0");
      console.log("[DB] Added call_logs.video_content_removed column");
    }
    // added by 195_call_logs_ttft_ms; reconciled here too because the dashboard
    // logs query SELECTs cl.* and mapSummaryRow reads ttft_ms on every row — a
    // lineage that skipped the migration must still expose the column.
    if (!columnNames.has("ttft_ms")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN ttft_ms INTEGER DEFAULT NULL");
      console.log("[DB] Added call_logs.ttft_ms column");
    }
    if (!columnNames.has("correlation_id")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN correlation_id TEXT DEFAULT NULL");
      console.log("[DB] Added call_logs.correlation_id column");
    }
    if (!columnNames.has("added_wait_ms")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN added_wait_ms INTEGER DEFAULT NULL");
      console.log("[DB] Added call_logs.added_wait_ms column");
    }
    // The call-log INSERT names this column on every write (migration 224).
    if (!columnNames.has("queue_wait_ms")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN queue_wait_ms INTEGER DEFAULT NULL");
      console.log("[DB] Added call_logs.queue_wait_ms column");
    }
    // The call-log INSERT names this column on every write (provider-reported charge).
    if (!columnNames.has("buyer_cost_micro")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN buyer_cost_micro INTEGER DEFAULT NULL");
      console.log("[DB] Added call_logs.buyer_cost_micro column");
    }
    // The call-log INSERT names this column on every write (categorized context tokens).
    if (!columnNames.has("context_token_counts")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN context_token_counts TEXT");
      console.log("[DB] Added call_logs.context_token_counts column");
    }
    if (!columnNames.has("added_wait_cause")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN added_wait_cause TEXT DEFAULT NULL");
      console.log("[DB] Added call_logs.added_wait_cause column");
    }
    if (!columnNames.has("model_pinned")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN model_pinned INTEGER DEFAULT 0");
      console.log("[DB] Added call_logs.model_pinned column");
    }
    if (!columnNames.has("session_tag")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN session_tag TEXT DEFAULT NULL");
      console.log("[DB] Added call_logs.session_tag column");
    }
    // added by 214_call_logs_client_session_id; back-filled here because the call-log
    // INSERT names it on every write.
    if (!columnNames.has("client_session_id")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN client_session_id TEXT DEFAULT NULL");
      console.log("[DB] Added call_logs.client_session_id column");
    }
    // added by 188_call_logs_reasoning_encrypted; back-filled here for
    // lineages that skipped the migration file — the call-log write path
    // references these columns on every insert.
    if (!columnNames.has("reasoning_duration_ms")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN reasoning_duration_ms INTEGER DEFAULT NULL");
      console.log("[DB] Added call_logs.reasoning_duration_ms column");
    }
    if (!columnNames.has("reasoning_effort_requested")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN reasoning_effort_requested TEXT DEFAULT NULL");
      console.log("[DB] Added call_logs.reasoning_effort_requested column");
    }
    if (!columnNames.has("reasoning_effort_upstream")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN reasoning_effort_upstream TEXT DEFAULT NULL");
      console.log("[DB] Added call_logs.reasoning_effort_upstream column");
    }
    if (!columnNames.has("reasoning_encrypted")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN reasoning_encrypted INTEGER DEFAULT NULL");
      console.log("[DB] Added call_logs.reasoning_encrypted column");
    }
    // added by 190_call_logs_content_provenance; back-filled here for
    // lineages that skipped the migration file — the call-log write path
    // references these columns on every insert.
    if (!columnNames.has("has_content")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN has_content INTEGER DEFAULT NULL");
      console.log("[DB] Added call_logs.has_content column");
    }
    if (!columnNames.has("usage_provenance")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN usage_provenance TEXT DEFAULT NULL");
      console.log("[DB] Added call_logs.usage_provenance column");
    }
    // added by 191_call_logs_resilience_actions; back-filled here for
    // lineages that skipped the migration file — the call-log write path
    // references this column on every insert (guarded by hasCallLogsColumn,
    // but the heal keeps old databases queryable without the guard).
    if (!columnNames.has("resilience_actions")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN resilience_actions TEXT DEFAULT NULL");
      console.log("[DB] Added call_logs.resilience_actions column");
    }
    // added by 20261130222148_call_logs_quota_metadata; back-filled here for
    // lineages that skipped the migration file — the call-log write path
    // references these columns on every insert (guarded by hasCallLogsColumn).
    if (!columnNames.has("quota_id")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN quota_id TEXT DEFAULT NULL");
      console.log("[DB] Added call_logs.quota_id column");
    }
    if (!columnNames.has("quota_window")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN quota_window TEXT DEFAULT NULL");
      console.log("[DB] Added call_logs.quota_window column");
    }
    if (!columnNames.has("retry_delay_ms")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN retry_delay_ms INTEGER DEFAULT NULL");
      console.log("[DB] Added call_logs.retry_delay_ms column");
    }
    if (!columnNames.has("reset_at")) {
      db.exec("ALTER TABLE call_logs ADD COLUMN reset_at INTEGER DEFAULT NULL");
      console.log("[DB] Added call_logs.reset_at column");
    }

    db.exec(
      "CREATE INDEX IF NOT EXISTS idx_call_logs_requested_model ON call_logs(requested_model)"
    );
    // #12832's provider-stats index. It lives here rather than in SCHEMA_SQL because
    // SCHEMA_SQL runs before this healing pass: on a legacy call_logs table that
    // predates `request_type` the CREATE INDEX aborts the whole schema exec.
    db.exec(
      "CREATE INDEX IF NOT EXISTS idx_cl_request_provider ON call_logs(request_type, provider)"
    );
    db.exec(
      "CREATE INDEX IF NOT EXISTS idx_cl_combo_target ON call_logs(combo_name, combo_execution_key, timestamp)"
    );
    db.exec("CREATE INDEX IF NOT EXISTS idx_cl_correlation_id ON call_logs(correlation_id)");
    db.exec("CREATE INDEX IF NOT EXISTS idx_cl_session_tag ON call_logs(session_tag)");
    db.exec("CREATE INDEX IF NOT EXISTS idx_cl_client_session_id ON call_logs(client_session_id)");
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn("[DB] Failed to verify call_logs schema:", message);
  }
}

export function ensureProxyLogsColumns(db: SqliteDatabase) {
  try {
    const columns = db.prepare("PRAGMA table_info(proxy_logs)").all() as Array<{
      name?: string;
    }>;
    const columnNames = new Set(columns.map((column) => String(column.name ?? "")));
    if (!columnNames.has("egress_ip")) {
      db.exec("ALTER TABLE proxy_logs ADD COLUMN egress_ip TEXT");
      console.log("[DB] Added proxy_logs.egress_ip column");
    }
    if (!columnNames.has("egress_ip_v4")) {
      db.exec("ALTER TABLE proxy_logs ADD COLUMN egress_ip_v4 TEXT");
      console.log("[DB] Added proxy_logs.egress_ip_v4 column");
    }
    if (!columnNames.has("egress_ip_v6")) {
      db.exec("ALTER TABLE proxy_logs ADD COLUMN egress_ip_v6 TEXT");
      console.log("[DB] Added proxy_logs.egress_ip_v6 column");
    }
    if (!columnNames.has("upstream_status")) {
      db.exec("ALTER TABLE proxy_logs ADD COLUMN upstream_status INTEGER");
      console.log("[DB] Added proxy_logs.upstream_status column");
    }
    if (!columnNames.has("proxy_name")) {
      db.exec("ALTER TABLE proxy_logs ADD COLUMN proxy_name TEXT");
      console.log("[DB] Added proxy_logs.proxy_name column");
    }
    if (!columnNames.has("rotation_account")) {
      db.exec("ALTER TABLE proxy_logs ADD COLUMN rotation_account TEXT");
      console.log("[DB] Added proxy_logs.rotation_account column");
    }
    if (!columnNames.has("correlation_id")) {
      db.exec("ALTER TABLE proxy_logs ADD COLUMN correlation_id TEXT");
      console.log("[DB] Added proxy_logs.correlation_id column");
    }
    if (!columnNames.has("attempt_number")) {
      db.exec("ALTER TABLE proxy_logs ADD COLUMN attempt_number INTEGER");
      console.log("[DB] Added proxy_logs.attempt_number column");
    }
    if (!columnNames.has("attempt_issue")) {
      db.exec("ALTER TABLE proxy_logs ADD COLUMN attempt_issue TEXT");
      console.log("[DB] Added proxy_logs.attempt_issue column");
    }
    if (!columnNames.has("headers_ms")) {
      db.exec("ALTER TABLE proxy_logs ADD COLUMN headers_ms INTEGER DEFAULT NULL");
      console.log("[DB] Added proxy_logs.headers_ms column");
    }
    if (!columnNames.has("first_chunk_ms")) {
      db.exec("ALTER TABLE proxy_logs ADD COLUMN first_chunk_ms INTEGER DEFAULT NULL");
      console.log("[DB] Added proxy_logs.first_chunk_ms column");
    }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn("[DB] Failed to verify proxy_logs schema:", message);
  }
}

export function hasColumn(db: SqliteDatabase, tableName: string, columnName: string): boolean {
  const rows = db.prepare(`PRAGMA table_info(${tableName})`).all() as Array<{ name?: string }>;
  return rows.some((row) => row.name === columnName);
}

export function hasTable(db: SqliteDatabase, tableName: string): boolean {
  return Boolean(
    db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?").get(tableName)
  );
}

export function quoteIdentifier(identifier: string): string {
  return `"${identifier.replace(/"/g, '""')}"`;
}

export function getTableColumns(db: SqliteDatabase, tableName: string): string[] {
  return (
    db.prepare(`PRAGMA table_info(${quoteIdentifier(tableName)})`).all() as Array<{ name?: string }>
  )
    .map((column) => String(column.name ?? ""))
    .filter((column) => column.length > 0);
}
