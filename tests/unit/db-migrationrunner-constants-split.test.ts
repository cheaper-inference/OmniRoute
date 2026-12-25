/**
 * Characterization / snapshot test: migrationRunner.ts god-file decomposition.
 *
 * The static migration-compatibility data tables were extracted verbatim from
 * src/lib/db/migrationRunner.ts into the pure-data leaf
 * src/lib/db/migrationRunner/constants.ts (no imports, no DB, no behaviour).
 *
 * These tables drive the reconciliation / dedup / already-applied detection
 * paths in runMigrations(). The existing db-migration-runner.test.ts proves the
 * BEHAVIOUR is unchanged; this test PINS THE DATA so a bad move (a dropped row,
 * a transposed version, a corrupted sentinel) is caught immediately — the data
 * is the thing the move could silently break.
 *
 * Pure value assertions — no DB handle is opened.
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  RENAMED_MIGRATION_COMPATIBILITY,
  LEGACY_VERSION_SLOT_MIGRATIONS,
  SUPERSEDED_DUPLICATE_MIGRATIONS,
  PHYSICAL_SCHEMA_SENTINELS,
  INITIAL_SCHEMA_SENTINELS,
  OPTIONAL_FTS5_MIGRATION_VERSIONS,
} from "../../src/lib/db/migrationRunner/constants.ts";

// ── small tables — full snapshot ─────────────────────────────────────────────

describe("migrationRunner/constants — exact small-table snapshots", () => {
  it("LEGACY_VERSION_SLOT_MIGRATIONS is the 24-entry list, in order", () => {
    assert.deepEqual(
      LEGACY_VERSION_SLOT_MIGRATIONS.map((m) => `${m.version}:${m.name}`),
      [
        "028:evals_tables",
        "029:webhooks_templates",
        "030:mcp_scopes_api_keys",
        "031:api_keys_expires",
        "032:detailed_logs_warnings",
        "033:provider_connections_block_extra_usage",
        "033:add_batch_id_to_call_logs",
        "046:remove_status_from_files",
        "051:remove_status_from_files",
        "123:quota_allocation_lending",
        "124:quota_allocation_lending_percent",
        "134:quota_allocation_lending",
        "135:quota_allocation_lending_percent",
        "140:ccr_blocks",
        "141:api_key_cache_default_mode",
        "142:connection_runtime_state",
        "170:api_key_preferred_connections",
        "176:provider_connection_synced_models_at",
        "177:xp_action_counts",
        "178:memory_fts_skip_access_updates",
        "194:api_key_preferred_connections",
        "197:model_capabilities_reasoning_efforts",
        "223:proxy_logs_attempt_timing",
        "224:proxy_logs_attempt_timing",
      ]
    );
  });

  it("SUPERSEDED_DUPLICATE_MIGRATIONS is the single 041→050 session_account_affinity entry", () => {
    assert.deepEqual(SUPERSEDED_DUPLICATE_MIGRATIONS, [
      {
        version: "041",
        name: "session_account_affinity",
        supersededByVersion: "050",
        supersededByName: "session_account_affinity",
      },
    ]);
  });

  it("INITIAL_SCHEMA_SENTINELS pins the three baseline tables", () => {
    assert.deepEqual(INITIAL_SCHEMA_SENTINELS, ["provider_connections", "combos", "call_logs"]);
  });

  it("OPTIONAL_FTS5_MIGRATION_VERSIONS includes dependent FTS migrations", () => {
    assert.ok(OPTIONAL_FTS5_MIGRATION_VERSIONS instanceof Set);
    assert.deepEqual([...OPTIONAL_FTS5_MIGRATION_VERSIONS].sort(), ["022", "023", "178", "203"]);
  });
});

// ── large tables — count + shape + spot-checks (corruption guard) ─────────────

describe("migrationRunner/constants — large-table integrity", () => {
  it("RENAMED_MIGRATION_COMPATIBILITY has 129 well-formed entries", () => {
    assert.equal(RENAMED_MIGRATION_COMPATIBILITY.length, 129);
    assert.deepEqual(
      RENAMED_MIGRATION_COMPATIBILITY.filter(
        (entry) => entry.fromName === "agent_session_messages"
      ),
      ["237", "238", "199", "200", "210", "216", "231", "232"].map((fromVersion) => ({
        fromVersion,
        fromName: "agent_session_messages",
        toVersion: "20261115231913",
        toName: "agent_session_messages",
      }))
    );
    assert.deepEqual(
      RENAMED_MIGRATION_COMPATIBILITY.filter((entry) => entry.fromName === "launch_sessions"),
      ["240", "242"].map((fromVersion) => ({
        fromVersion,
        fromName: "launch_sessions",
        toVersion: "20261116102450",
        toName: "launch_sessions",
      }))
    );
    assert.deepEqual(
      RENAMED_MIGRATION_COMPATIBILITY.filter(
        (entry) => entry.fromName === "usage_history_calculated_cost"
      ),
      ["228", "231", "233", "236"].map((fromVersion) => ({
        fromVersion,
        fromName: "usage_history_calculated_cost",
        toVersion: "237",
        toName: "usage_history_calculated_cost",
      }))
    );
    assert.deepEqual(
      RENAMED_MIGRATION_COMPATIBILITY.filter((entry) => entry.fromName === "agent_sessions"),
      ["190", "197", "198", "208", "214", "229", "230"].map((fromVersion) => ({
        fromVersion,
        fromName: "agent_sessions",
        toVersion: "234",
        toName: "agent_sessions",
      }))
    );
    assert.deepEqual(
      RENAMED_MIGRATION_COMPATIBILITY.filter(
        (entry) => entry.fromName === "usage_history_agent_session_id"
      ),
      ["191", "198", "199", "209", "215", "230", "231"].map((fromVersion) => ({
        fromVersion,
        fromName: "usage_history_agent_session_id",
        toVersion: "235",
        toName: "usage_history_agent_session_id",
      }))
    );
    assert.deepEqual(
      RENAMED_MIGRATION_COMPATIBILITY.filter((entry) => entry.fromName === "key_templates"),
      ["228", "230", "231", "232", "234"].map((fromVersion) => ({
        fromVersion,
        fromName: "key_templates",
        toVersion: "236",
        toName: "key_templates",
      }))
    );
    assert.deepEqual(
      RENAMED_MIGRATION_COMPATIBILITY.filter((entry) => entry.fromName === "daily_cached_input"),
      ["206", "213", "214", "215", "217", "218", "223", "224", "225", "226", "228", "229"].map(
        (fromVersion) => ({
          fromVersion,
          fromName: "daily_cached_input",
          toVersion: "231",
          toName: "daily_cached_input",
        })
      )
    );
    assert.deepEqual(
      RENAMED_MIGRATION_COMPATIBILITY.filter((entry) => entry.fromName === "proxy_payload_traffic"),
      [
        "206",
        "207",
        "213",
        "214",
        "215",
        "217",
        "218",
        "223",
        "224",
        "225",
        "226",
        "228",
        "229",
      ].map((fromVersion) => ({
        fromVersion,
        fromName: "proxy_payload_traffic",
        toVersion: "232",
        toName: "proxy_payload_traffic",
      }))
    );
    for (const e of RENAMED_MIGRATION_COMPATIBILITY) {
      assert.equal(typeof e.fromVersion, "string");
      assert.equal(typeof e.fromName, "string");
      assert.equal(typeof e.toVersion, "string");
      assert.equal(typeof e.toName, "string");
    }
  });

  it("moves every published Kimi slot to its timestamped file by exact name", () => {
    assert.deepEqual(
      RENAMED_MIGRATION_COMPATIBILITY.filter(
        (entry) => entry.fromName === "canonical_kimi_provider"
      ),
      ["239", "240", "242"].map((fromVersion) => ({
        fromVersion,
        fromName: "canonical_kimi_provider",
        toVersion: "20261115232030",
        toName: "canonical_kimi_provider",
      }))
    );
  });

  it("RENAMED_MIGRATION_COMPATIBILITY spot-checks the boundary renames", () => {
    const first = RENAMED_MIGRATION_COMPATIBILITY[0];
    assert.deepEqual(first, {
      fromVersion: "022",
      fromName: "call_logs_summary_storage",
      toVersion: "025",
      toName: "call_logs_summary_storage",
    });
    // both manifest_routing collisions (052→059 and 056→059) must survive
    const manifest = RENAMED_MIGRATION_COMPATIBILITY.filter((e) => e.toName === "manifest_routing");
    assert.deepEqual(manifest.map((e) => e.fromVersion).sort(), ["052", "056"]);
    const devin = RENAMED_MIGRATION_COMPATIBILITY.filter(
      (e) => e.toName === "windsurf_to_devin_desktop"
    );
    assert.deepEqual(
      devin.map((e) => e.fromVersion),
      [
        "123",
        "124",
        "125",
        "126",
        "127",
        "128",
        "131",
        "133",
        "135",
        "136",
        "139",
        "140",
        "143",
        "144",
      ]
    );
    assert.deepEqual(
      RENAMED_MIGRATION_COMPATIBILITY.find(
        (e) => e.fromVersion === "074" && e.fromName === "inspector_custom_hosts"
      ),
      {
        fromVersion: "074",
        fromName: "inspector_custom_hosts",
        toVersion: "081",
        toName: "inspector_custom_hosts",
      }
    );
    assert.deepEqual(RENAMED_MIGRATION_COMPATIBILITY.at(-35), {
      fromVersion: "134",
      fromName: "ccr_blocks",
      toVersion: "139",
      toName: "ccr_blocks",
    });
    assert.deepEqual(RENAMED_MIGRATION_COMPATIBILITY.at(-34), {
      fromVersion: "139",
      fromName: "job_registry",
      toVersion: "146",
      toName: "job_registry",
    });
    assert.deepEqual(RENAMED_MIGRATION_COMPATIBILITY.at(-33), {
      fromVersion: "143",
      fromName: "radar_local_model_state",
      toVersion: "153",
      toName: "radar_local_model_state",
    });
    // npm 3.8.50 shipped model_capabilities as 163; it now lives at 169
    assert.deepEqual(RENAMED_MIGRATION_COMPATIBILITY.at(-32), {
      fromVersion: "163",
      fromName: "model_capabilities",
      toVersion: "169",
      toName: "model_capabilities",
    });
    // #12036: renamed migrations 056/073/077/101 appended as compatibility renames
    assert.deepEqual(RENAMED_MIGRATION_COMPATIBILITY.at(-31), {
      fromVersion: "056",
      fromName: "provider_default",
      toVersion: "056",
      toName: "mcp_accessibility_compression",
    });
    assert.deepEqual(RENAMED_MIGRATION_COMPATIBILITY.at(-30), {
      fromVersion: "073",
      fromName: "discovery_results",
      toVersion: "073",
      toName: "per_model_token_limits",
    });
    assert.deepEqual(RENAMED_MIGRATION_COMPATIBILITY.at(-29), {
      fromVersion: "077",
      fromName: "plugin_metrics",
      toVersion: "077",
      toName: "api_key_stream_default_mode",
    });
    assert.deepEqual(RENAMED_MIGRATION_COMPATIBILITY.at(-28), {
      fromVersion: "101",
      fromName: "proxy_pool_rotation",
      toVersion: "101",
      toName: "api_key_usage_limits",
    });
    assert.deepEqual(RENAMED_MIGRATION_COMPATIBILITY.at(-27), {
      fromVersion: "194",
      fromName: "api_key_self_service_settings",
      toVersion: "233",
      toName: "api_key_self_service_settings",
    });
    assert.deepEqual(RENAMED_MIGRATION_COMPATIBILITY.at(-26), {
      fromVersion: "197",
      fromName: "api_key_self_service_settings",
      toVersion: "233",
      toName: "api_key_self_service_settings",
    });
    assert.deepEqual(RENAMED_MIGRATION_COMPATIBILITY.at(-25), {
      fromVersion: "207",
      fromName: "api_key_self_service_settings",
      toVersion: "233",
      toName: "api_key_self_service_settings",
    });
    assert.deepEqual(RENAMED_MIGRATION_COMPATIBILITY.at(-24), {
      fromVersion: "206",
      fromName: "recreate_turn_nodes_content_hash_index",
      toVersion: "211",
      toName: "recreate_turn_nodes_content_hash_index",
    });
    assert.deepEqual(RENAMED_MIGRATION_COMPATIBILITY.at(-23), {
      fromVersion: "213",
      fromName: "api_key_self_service_settings",
      toVersion: "233",
      toName: "api_key_self_service_settings",
    });
    assert.deepEqual(RENAMED_MIGRATION_COMPATIBILITY.at(-22), {
      fromVersion: "228",
      fromName: "api_key_self_service_settings",
      toVersion: "233",
      toName: "api_key_self_service_settings",
    });
    assert.deepEqual(RENAMED_MIGRATION_COMPATIBILITY.at(-21), {
      fromVersion: "229",
      fromName: "api_key_self_service_settings",
      toVersion: "233",
      toName: "api_key_self_service_settings",
    });
  });

  it("name-locks every published Team draft slot to canonical migration 215", () => {
    assert.deepEqual(
      RENAMED_MIGRATION_COMPATIBILITY.filter((entry) => entry.toName === "team_cost_centers"),
      ["153", "154", "155", "161", "163", "164"].map((fromVersion) => ({
        fromVersion,
        fromName: "team_cost_centers",
        toVersion: "215",
        toName: "team_cost_centers",
      }))
    );
  });

  it("rehomes the earlier 236/237 pending-detail index heads to 239 (#19573)", () => {
    assert.deepEqual(
      RENAMED_MIGRATION_COMPATIBILITY.filter(
        (entry) => entry.fromName === "call_logs_pending_detail_index"
      ),
      ["236", "237"].map((fromVersion) => ({
        fromVersion,
        fromName: "call_logs_pending_detail_index",
        toVersion: "239",
        toName: "call_logs_pending_detail_index",
      }))
    );
  });

  it("PHYSICAL_SCHEMA_SENTINELS has 15 well-formed entries incl. the newest 064", () => {
    assert.equal(PHYSICAL_SCHEMA_SENTINELS.length, 15);
    for (const e of PHYSICAL_SCHEMA_SENTINELS) {
      assert.equal(typeof e.version, "string");
      assert.equal(typeof e.tableName, "string");
      assert.equal(typeof e.description, "string");
    }
    const byVersion = Object.fromEntries(
      PHYSICAL_SCHEMA_SENTINELS.map((e) => [e.version, e.tableName])
    );
    assert.equal(byVersion["064"], "session_model_history");
    assert.equal(byVersion["002"], "mcp_tool_audit");
    assert.equal(byVersion["028"], "batches");
  });
});
