/**
 * MCP tool annotations for the tools OmniRoute registers (#23100).
 *
 * The MCP spec defaults an omitted `readOnlyHint` to `false`, so a client that applies a
 * confirmation policy asks before every call, including pure lookups such as
 * `omniroute_web_search`. This table publishes the behavior of every tool that
 * `createMcpServer` registers, except two kinds: a tool that passes its own annotations
 * (`omniroute_perplexity_research`), and the `skill_*` tools built from the skills table, whose
 * code belongs to the operator and which therefore keep the spec defaults.
 *
 * Each entry was set by reading the tool's handler, not derived from its scopes:
 * `omniroute_pick_fastest_model` only needs `read:*` scopes yet can rewrite a combo
 * (`applyToCombo`), `omniroute_db_health_check` can run `autoRepair` and `rosebud_account` can
 * switch a connection off. Usage counters and audit rows do not make a lookup a write; saving
 * or replacing data that later calls return does. A hint is only
 * set when the handler supports it; omitted hints keep the spec's conservative defaults
 * (`destructiveHint: true`, `idempotentHint: false`, `openWorldHint: true`).
 *
 * Annotations are client hints only. Scopes, auditing, rate limits and budgets are enforced
 * server-side as before.
 */

import type { ToolAnnotations } from "@modelcontextprotocol/sdk/types.js";

/** A lookup that only reads OmniRoute's own state. */
const LOCAL_READ: ToolAnnotations = { readOnlyHint: true, openWorldHint: false };

/** A search or fetch that reads only, but reaches outside OmniRoute. */
const OPEN_WORLD_READ: ToolAnnotations = {
  readOnlyHint: true,
  destructiveHint: false,
  openWorldHint: true,
};

/** Changes state; destructiveness and idempotency are left at the spec defaults. */
const MUTATING: ToolAnnotations = { readOnlyHint: false };

/** Deletes data the caller cannot get back from OmniRoute. */
const DESTRUCTIVE: ToolAnnotations = { readOnlyHint: false, destructiveHint: true };

/** Sends real requests to providers (spends quota or credits). */
const UPSTREAM_CALL: ToolAnnotations = { readOnlyHint: false, openWorldHint: true };

/** Annotations keyed by MCP tool name. A new tool needs a line here. */
export const MCP_TOOL_ANNOTATIONS: Readonly<Record<string, Readonly<ToolAnnotations>>> = {
  omniroute_tool_search: LOCAL_READ,
  omniroute_get_health: LOCAL_READ,
  omniroute_list_combos: LOCAL_READ,
  omniroute_get_combo_metrics: LOCAL_READ,
  omniroute_cost_report: LOCAL_READ,
  omniroute_simulate_route: LOCAL_READ,
  omniroute_get_provider_metrics: LOCAL_READ,
  omniroute_best_combo_for_task: LOCAL_READ,
  omniroute_explain_route: LOCAL_READ,
  omniroute_get_session_snapshot: LOCAL_READ,
  omniroute_cache_stats: LOCAL_READ,
  omniroute_oneproxy_fetch: LOCAL_READ,
  omniroute_oneproxy_stats: LOCAL_READ,
  omniroute_check_quota: LOCAL_READ,
  omniroute_web_search: OPEN_WORLD_READ,
  omniroute_x_search: OPEN_WORLD_READ,
  omniroute_web_fetch: OPEN_WORLD_READ,
  omniroute_web_map: OPEN_WORLD_READ,
  omniroute_switch_combo: MUTATING,
  omniroute_create_combo: { readOnlyHint: false, destructiveHint: false },
  omniroute_set_budget_guard: MUTATING,
  omniroute_set_routing_strategy: MUTATING,
  omniroute_set_resilience_profile: MUTATING,
  // `applyToCombo` switches the target combo to latency routing.
  omniroute_pick_fastest_model: MUTATING,
  // Live discovery through /api/providers/[id]/models replaces the connection's stored model
  // list, so a catalog lookup can change what later reads return.
  omniroute_list_models_catalog: MUTATING,
  // `autoRepair` rewrites the database.
  omniroute_db_health_check: MUTATING,
  // `sync_pricing` saves unless `dryRun` is set.
  omniroute_sync_pricing: UPSTREAM_CALL,
  // Rotation advances the pool cursor (POST).
  omniroute_oneproxy_rotate: MUTATING,
  omniroute_cache_flush: DESTRUCTIVE,
  omniroute_route_request: UPSTREAM_CALL,
  omniroute_test_combo: UPSTREAM_CALL,
  omniroute_radar_catalog: LOCAL_READ,

  // Memory. A search can send the query to the configured embedding or rerank provider. It also
  // counts the use of each memory it returns. With MEMORY_TYPED_DECAY_ENABLED (off by default)
  // that postpones the memory's removal.
  omniroute_memory_search: OPEN_WORLD_READ,
  // Overwrites the memory that already has the same key.
  omniroute_memory_add: MUTATING,
  omniroute_memory_clear: DESTRUCTIVE,

  // Skills
  omniroute_skills_list: LOCAL_READ,
  omniroute_skills_executions: LOCAL_READ,
  omniroute_skills_enable: MUTATING,
  omniroute_skills_execute: UPSTREAM_CALL,
  omniroute_agent_skills_list: LOCAL_READ,
  omniroute_agent_skills_coverage: LOCAL_READ,
  // Falls back to the published file on GitHub when the local one is missing.
  omniroute_agent_skills_get: OPEN_WORLD_READ,
  omniroute_github_skills_search: OPEN_WORLD_READ,
  // Checks the text it is given.
  omniroute_github_skills_scan: LOCAL_READ,
  // Only plans the install paths today; announced as what its name promises.
  omniroute_github_skills_install: MUTATING,

  // Plugins
  plugin_list: LOCAL_READ,
  plugin_executions: LOCAL_READ,
  plugin_install: MUTATING,
  plugin_activate: MUTATING,
  plugin_deactivate: MUTATING,
  plugin_uninstall: DESTRUCTIVE,
  // Reads the config when called without one, and saves it otherwise.
  plugin_configure: MUTATING,
  // Registers the plugins it finds.
  plugin_scan: MUTATING,

  // Compression. The status call also saves the pending counters of description compression.
  omniroute_compression_status: LOCAL_READ,
  omniroute_list_compression_combos: LOCAL_READ,
  omniroute_compression_combo_stats: LOCAL_READ,
  omniroute_compression_configure: MUTATING,
  omniroute_set_compression_engine: MUTATING,
  // Returns the stored block unchanged. It counts the retrieval, and a block retrieved often is
  // left uncompressed in later requests.
  omniroute_ccr_retrieve: LOCAL_READ,
  omniroute_ccr_inspect: LOCAL_READ,
  omniroute_ccr_list: LOCAL_READ,
  omniroute_ccr_stats: LOCAL_READ,
  // A full store evicts the oldest blocks.
  omniroute_ccr_store: MUTATING,
  omniroute_ccr_delete: DESTRUCTIVE,
  omniroute_rtk_discover: LOCAL_READ,
  // Returns a draft filter and saves nothing.
  omniroute_rtk_learn: LOCAL_READ,

  // Web session pools
  omniroute_pool_status: LOCAL_READ,
  omniroute_pool_sessions: LOCAL_READ,
  omniroute_pool_health: LOCAL_READ,
  omniroute_browser_pool_status: LOCAL_READ,
  omniroute_pool_reset: MUTATING,
  omniroute_pool_warm: MUTATING,

  // Gamification
  gamification_leaderboard: LOCAL_READ,
  gamification_rank: LOCAL_READ,
  gamification_profile: LOCAL_READ,
  gamification_badges: LOCAL_READ,
  gamification_servers: LOCAL_READ,
  gamification_anomalies: LOCAL_READ,
  gamification_transfer: MUTATING,
  gamification_invite: MUTATING,

  // Notion
  notion_search: OPEN_WORLD_READ,
  notion_get_page: OPEN_WORLD_READ,
  notion_list_block_children: OPEN_WORLD_READ,
  notion_query_database: OPEN_WORLD_READ,
  notion_get_database: OPEN_WORLD_READ,
  notion_append_blocks: MUTATING,

  // Local corpus. The index is rebuilt in memory only.
  local_corpus_status: LOCAL_READ,
  local_corpus_search: LOCAL_READ,
  local_corpus_read: LOCAL_READ,

  // Rosebud. Replaces the stored model list.
  rosebud_models: MUTATING,
  // Saves the account state and can switch the connection on or off.
  rosebud_account: MUTATING,
  rosebud_quote: OPEN_WORLD_READ,
  rosebud_list_assets: OPEN_WORLD_READ,
  // Both save the refreshed job and its credit record.
  rosebud_asset_status: MUTATING,
  rosebud_download_asset: MUTATING,
  rosebud_generate_image: UPSTREAM_CALL,
  rosebud_generate_sprite: UPSTREAM_CALL,
  rosebud_generate_skybox: UPSTREAM_CALL,
  rosebud_generate_3d_model: UPSTREAM_CALL,
  rosebud_generate_sound: UPSTREAM_CALL,
  rosebud_generate_music: UPSTREAM_CALL,
  rosebud_generate_video: UPSTREAM_CALL,
  rosebud_generate_speech: UPSTREAM_CALL,
  // Can submit the generation again.
  rosebud_recover_asset: UPSTREAM_CALL,
  rosebud_publish_game: MUTATING,
  rosebud_update_game: MUTATING,
  // Hands the local project file to the Rosebud CLI, whose handling of it is not verified here.
  rosebud_game_status: MUTATING,
  rosebud_pull: MUTATING,

  // Obsidian
  obsidian_check_status: OPEN_WORLD_READ,
  obsidian_search_simple: OPEN_WORLD_READ,
  obsidian_search_structured: OPEN_WORLD_READ,
  obsidian_read_note: OPEN_WORLD_READ,
  obsidian_list_vault: OPEN_WORLD_READ,
  obsidian_get_document_map: OPEN_WORLD_READ,
  obsidian_get_note_metadata: OPEN_WORLD_READ,
  obsidian_get_active_file: OPEN_WORLD_READ,
  obsidian_get_periodic_note: OPEN_WORLD_READ,
  obsidian_get_tags: OPEN_WORLD_READ,
  obsidian_list_commands: OPEN_WORLD_READ,
  obsidian_sync_status: OPEN_WORLD_READ,
  obsidian_sync_conflicts: OPEN_WORLD_READ,
  obsidian_write_note: MUTATING,
  obsidian_append_note: MUTATING,
  obsidian_patch_note: MUTATING,
  obsidian_delete_note: DESTRUCTIVE,
  obsidian_move_note: MUTATING,
  obsidian_execute_command: MUTATING,
  // Creates the file when it does not exist.
  obsidian_open_file: MUTATING,
  obsidian_sync_trigger: MUTATING,
  obsidian_sync_resolve_conflict: MUTATING,
};

/**
 * Add the table's annotations for `name` to a tool registration config.
 *
 * @param name - MCP tool name being registered.
 * @param config - The registration config passed to `registerTool`.
 * @returns The config unchanged when the tool has no table entry or already carries its own
 *   `annotations`; otherwise a copy with the table's annotations added.
 */
export function withToolAnnotations<T extends Record<string, unknown>>(name: string, config: T): T {
  const annotations = MCP_TOOL_ANNOTATIONS[name];
  if (!annotations || config.annotations !== undefined) return config;
  return { ...config, annotations: { ...annotations } };
}
