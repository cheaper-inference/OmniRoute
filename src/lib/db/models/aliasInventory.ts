/**
 * db/models/aliasInventory.ts — the routing-visible alias inventory (#24129).
 *
 * Requests resolve aliases through getCombinedModelAliases(), which merges the
 * `key_value` (`namespace = 'modelAliases'`) rows with `settings.modelAliases`
 * (settings win). The Settings → Routing → Model Aliases page only ever showed
 * the settings blob, so a key_value-only row was invisible there while still
 * overriding provider inference at request time — and when its target's
 * provider segment stopped matching any live provider (renamed provider alias,
 * deleted custom node prefix) it turned into a "ghost alias": invisible, but
 * every request it matched failed 401 provider_not_configured.
 *
 * This module surfaces the merged map the router actually consults, with the
 * store each row came from and an orphan flag for dangling targets, so the
 * dashboard can show and delete every active alias.
 */
import { getDbInstance } from "../core";
import { getModelAliases } from "./aliases";
import { getSettings } from "../settings";
// `@omniroute/open-sse/config/providerModels.ts` is the map's home; the shared
// constants re-export is the sanctioned import surface for lib/db code.
import { PROVIDER_ID_TO_ALIAS } from "@/shared/constants/models";

export type RoutingAliasSource = "db" | "settings";

export interface RoutingAliasRow {
  alias: string;
  target: string;
  source: RoutingAliasSource;
  /** True when the target's provider segment matches no live provider identifier. */
  orphaned: boolean;
}

/**
 * Provider segments an alias target's `<segment>/...` prefix can still resolve
 * against: built-in provider ids, their public aliases, and the ids and
 * operator-defined prefixes of custom provider nodes.
 */
export function collectLiveProviderSegments(): Set<string> {
  const segments = new Set<string>();
  for (const [id, alias] of Object.entries(PROVIDER_ID_TO_ALIAS)) {
    segments.add(id.toLowerCase());
    if (alias) segments.add(alias.toLowerCase());
  }
  try {
    const db = getDbInstance();
    const rows = db.prepare("SELECT id, prefix FROM provider_nodes").all() as Array<{
      id?: unknown;
      prefix?: unknown;
    }>;
    for (const row of rows) {
      if (typeof row.id === "string" && row.id) segments.add(row.id.toLowerCase());
      if (typeof row.prefix === "string" && row.prefix.trim()) {
        segments.add(row.prefix.trim().toLowerCase());
      }
    }
  } catch {
    // Best-effort: a missing/closed DB must not hide the alias inventory.
  }
  return segments;
}

/**
 * A target like `oc/claude-haiku-5-5` is orphaned when its provider segment
 * matches no live provider identifier — routing would treat it as an unknown
 * provider and reject matching requests with 401 provider_not_configured.
 * Targets without a `<segment>/` shape carry no provider claim to verify.
 */
export function isAliasTargetOrphaned(target: string, liveSegments: Set<string>): boolean {
  if (typeof target !== "string") return false;
  const slash = target.indexOf("/");
  if (slash <= 0) return false;
  const segment = target.slice(0, slash).trim().toLowerCase();
  if (!segment) return false;
  return !liveSegments.has(segment);
}

/**
 * The alias map the router consults (key_value rows + settings blob, settings
 * winning), one row per alias with its store of origin — `settings` rows are
 * already visible on the page, `db` rows are the previously invisible ones.
 * Ordered by alias name for a stable listing.
 */
export async function getRoutingAliasInventory(): Promise<RoutingAliasRow[]> {
  const [dbAliases, settings] = await Promise.all([
    getModelAliases().catch(() => ({}) as Record<string, unknown>),
    getSettings().catch(() => ({}) as Record<string, unknown>),
  ]);

  const settingsAliases =
    settings.modelAliases &&
    typeof settings.modelAliases === "object" &&
    !Array.isArray(settings.modelAliases)
      ? (settings.modelAliases as Record<string, unknown>)
      : {};

  const liveSegments = collectLiveProviderSegments();
  const rows: RoutingAliasRow[] = [];
  for (const alias of Object.keys({ ...dbAliases, ...settingsAliases }).sort()) {
    const target = (settingsAliases[alias] ?? dbAliases[alias]) as unknown;
    if (typeof target !== "string") continue;
    rows.push({
      alias,
      target,
      source: alias in settingsAliases ? "settings" : "db",
      orphaned: isAliasTargetOrphaned(target, liveSegments),
    });
  }
  return rows;
}
