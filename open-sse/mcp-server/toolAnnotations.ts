/**
 * MCP tool annotations for the core OmniRoute tools (#23100).
 *
 * The MCP spec defaults an omitted `readOnlyHint` to `false`, so a client that applies a
 * confirmation policy asks before every call, including pure lookups such as
 * `omniroute_web_search`. This table publishes the behavior of the tools registered
 * directly in `createMcpServer`.
 *
 * Each entry was set by reading the tool's handler, not derived from its scopes:
 * `omniroute_pick_fastest_model` only needs `read:*` scopes yet can rewrite a combo
 * (`applyToCombo`), and `omniroute_db_health_check` can run `autoRepair`. A hint is only
 * set when the handler supports it; omitted hints keep the spec's conservative defaults
 * (`destructiveHint: true`, `idempotentHint: false`, `openWorldHint: true`).
 *
 * Annotations are client hints only. Scopes, auditing, rate limits and budgets are enforced
 * server-side as before.
 */

import type { ToolAnnotations } from "@modelcontextprotocol/sdk/types.js";

/** A lookup that only reads OmniRoute's own state. */
const LOCAL_READ: ToolAnnotations = { readOnlyHint: true, openWorldHint: false };

/** A search or fetch against the open web: reads only, but reaches outside OmniRoute. */
const OPEN_WORLD_READ: ToolAnnotations = {
  readOnlyHint: true,
  destructiveHint: false,
  openWorldHint: true,
};

/** Changes OmniRoute state; destructiveness and idempotency are left at the spec defaults. */
const MUTATING: ToolAnnotations = { readOnlyHint: false };

/** Sends real requests to providers (spends quota or credits). */
const UPSTREAM_CALL: ToolAnnotations = { readOnlyHint: false, openWorldHint: true };

/**
 * Annotations for the core tools, keyed by MCP tool name. Tools from the other families
 * (memory, skills, plugins, compression, pool, context sources, …) are not listed here and
 * keep the spec defaults.
 */
export const CORE_MCP_TOOL_ANNOTATIONS: Readonly<Record<string, Readonly<ToolAnnotations>>> = {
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
  omniroute_cache_flush: { readOnlyHint: false, destructiveHint: true },
  omniroute_route_request: UPSTREAM_CALL,
  omniroute_test_combo: UPSTREAM_CALL,
};

/**
 * Add the core annotations for `name` to a tool registration config.
 *
 * @param name - MCP tool name being registered.
 * @param config - The registration config passed to `registerTool`.
 * @returns The config unchanged when the tool has no table entry or already carries its own
 *   `annotations`; otherwise a copy with the table's annotations added.
 */
export function withToolAnnotations<T extends Record<string, unknown>>(name: string, config: T): T {
  const annotations = CORE_MCP_TOOL_ANNOTATIONS[name];
  if (!annotations || config.annotations !== undefined) return config;
  return { ...config, annotations: { ...annotations } };
}
