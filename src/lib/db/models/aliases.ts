/** db/models/aliases.ts — model alias CRUD (modelAliases namespace, providerAliases namespace). */

import type { ModelAliasRepository } from "@/domain/persistence/modelCatalogRepositories";
import { getDbInstance } from "../core";
import { backupDbFile } from "../backup";
import { getKeyValue } from "./shared";
import { finishModelCatalogWriteWithBackup } from "./modelCatalogWriteSignals";
import { modelCatalogRepositories } from "../repositories/modelCatalogRepositories";
import { PROVIDER_ID_TO_ALIAS } from "@/shared/constants/models";
import { ALIAS_TO_PROVIDER_ID } from "@omniroute/open-sse/services/providerAlias.ts";

// Global aliases and the managed-name marker persist behind ModelAliasRepository. This
// facade keeps the original async shape and suspension points over the SQLite-only legacy
// access, so each write, its pre-write backup and the model-catalog cache invalidation
// still run in the same turn; it also owns marker cleanup on delete and the provider
// cascade below.
const legacy = modelCatalogRepositories.legacySync.aliases;

/** Async persistence contract; it never backs up or invalidates caches on its own. */
export function getModelAliasRepository(): ModelAliasRepository {
  return modelCatalogRepositories.aliases;
}

export async function getModelAliases() {
  return legacy.list();
}

export async function setModelAlias(alias: string, model: unknown) {
  legacy.set(alias, model);
  finishModelCatalogWriteWithBackup();
}

export async function deleteModelAlias(alias: string) {
  legacy.remove(alias);
  await unmarkManagedModelAlias(alias);
  finishModelCatalogWriteWithBackup();
}

// ──────── Managed-alias provenance marker (#11836) ────────
// Distinguishes an alias OmniRoute itself generated during a provider model sync from one a
// person typed in the dashboard. Only alias names recorded here are eligible for the
// sync's prune passes — resolveManagedModelAlias() and syncManagedAvailableModelAliases()
// must never delete or "adopt" an alias unless its name is present in this set, so a
// hand-created custom alias that happens to already point at a model's full id is never
// silently claimed (and later pruned) as if OmniRoute had generated it.

async function getManagedModelAliasNamesRow(): Promise<string[]> {
  return legacy.readManagedNames();
}

/**
 * The set of alias names OmniRoute has generated/adopted itself during a managed
 * provider model sync (OpenRouter + OpenAI/Anthropic-compatible custom providers).
 * Only these are eligible for sync-triggered pruning.
 */
export async function getManagedModelAliasNames(): Promise<Set<string>> {
  return new Set(await getManagedModelAliasNamesRow());
}

async function writeManagedModelAliasNames(names: Set<string>): Promise<void> {
  legacy.writeManagedNames(names);
}

/** Record that `alias` was generated/adopted by OmniRoute's own sync logic. */
export async function markManagedModelAlias(alias: string): Promise<void> {
  const names = await getManagedModelAliasNames();
  if (names.has(alias)) return;
  names.add(alias);
  await writeManagedModelAliasNames(names);
}

/** Clear the managed marker for `alias` (called whenever an alias row is deleted). */
export async function unmarkManagedModelAlias(alias: string): Promise<void> {
  const names = await getManagedModelAliasNames();
  if (!names.has(alias)) return;
  names.delete(alias);
  await writeManagedModelAliasNames(names);
}

/**
 * Cascade-delete every model-alias row that resolves to the given provider.
 *
 * Managed/imported aliases are stored as `key = <alias>`, `value = "<providerId>/<model>"`
 * (e.g. `setModelAlias("x-fast", "providerX/fast-model")`). When a custom provider is
 * removed, its connections and node are deleted but these alias rows are left behind,
 * which then block re-importing the same provider ("already exists" / no new models) — see
 * #1409. This removes every alias whose stored value begins with `<providerId>/`, so a
 * fresh import is unblocked.
 *
 * Only string values starting with the exact `"<providerId>/"` prefix match, so unrelated
 * providers and user-facing settings aliases (whose value is the bare alias, not a
 * `<providerId>/<model>` string) are left untouched.
 *
 * @returns the list of alias keys that were removed.
 */
// ──────── Provider-scoped aliases (#9068) ────────
// These survive rediscovery: an alias in this namespace is never touched by
// model sync, and always resolves the same way regardless of upstream ID changes.

export type ProviderAliasMap = Record<string, string>; // alias → upstream model ID

/**
 * Get the provider-scoped alias map for a given provider.
 * Returns `{}` when no aliases have been set.
 */
export function getProviderAliases(providerId: string): ProviderAliasMap {
  const db = getDbInstance();
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = 'providerAliases' AND key = ?")
    .get(providerId);
  const parsed = getKeyValue(row).value;
  if (!parsed) return {};
  try {
    const v = JSON.parse(parsed);
    return typeof v === "object" && v !== null ? (v as ProviderAliasMap) : {};
  } catch {
    return {};
  }
}

/**
 * Set a provider-scoped alias.
 */
export function setProviderAlias(providerId: string, alias: string, upstreamModelId: string): void {
  const current = getProviderAliases(providerId);
  current[alias] = upstreamModelId;
  const db = getDbInstance();
  db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('providerAliases', ?, ?)"
  ).run(providerId, JSON.stringify(current));
  backupDbFile("pre-write");
}

/**
 * Remove a provider-scoped alias.
 */
export function removeProviderAlias(providerId: string, alias: string): void {
  const current = getProviderAliases(providerId);
  if (!(alias in current)) return;
  delete current[alias];
  const db = getDbInstance();
  if (Object.keys(current).length === 0) {
    db.prepare("DELETE FROM key_value WHERE namespace = 'providerAliases' AND key = ?").run(
      providerId
    );
  } else {
    db.prepare(
      "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('providerAliases', ?, ?)"
    ).run(providerId, JSON.stringify(current));
  }
  backupDbFile("pre-write");
}

/**
 * Built-in provider segments accepted by the router: canonical provider ids,
 * their public aliases, manual `ALIAS_TO_PROVIDER_ID` overrides (such as
 * `xiaomi` and `azure`), and the built-in `auto` route prefix.
 */
export function collectBuiltInProviderSegments(): Set<string> {
  const segments = new Set<string>(["auto"]);
  for (const [id, alias] of Object.entries(PROVIDER_ID_TO_ALIAS)) {
    segments.add(id.toLowerCase());
    if (alias) segments.add(alias.toLowerCase());
  }
  for (const alias of Object.keys(ALIAS_TO_PROVIDER_ID)) {
    segments.add(alias.toLowerCase());
  }
  return segments;
}

/** The prefixes of a deleted node that no other node and no built-in provider still uses. */
function prefixesWithoutOwner(providerId: string, extraPrefixes: string[]): string[] {
  const protectedSegments = collectBuiltInProviderSegments();
  try {
    const db = getDbInstance();
    const rows = db
      .prepare("SELECT id, prefix FROM provider_nodes WHERE id != ?")
      .all(providerId) as Array<{ id?: unknown; prefix?: unknown }>;
    for (const row of rows) {
      if (typeof row.id === "string" && row.id) protectedSegments.add(row.id.toLowerCase());
      if (typeof row.prefix === "string" && row.prefix.trim()) {
        protectedSegments.add(row.prefix.trim().toLowerCase());
      }
    }
  } catch {
    // Best-effort: if provider_nodes cannot be read, do not sweep shared extra prefixes.
    return [];
  }
  return extraPrefixes
    .map((p) => p.trim())
    .filter((p) => p && !protectedSegments.has(p.toLowerCase()));
}

export async function deleteModelAliasesForProvider(
  providerId: string,
  extraPrefixes: string[] = []
): Promise<string[]> {
  // #24129: an alias can be stored under the node's id OR its operator-defined
  // prefix (e.g. `oc/...`), so the cascade must sweep both forms — but leave a
  // prefix alone if another live node or a built-in provider still uses it.
  const ownPrefixes = [providerId, ...prefixesWithoutOwner(providerId, extraPrefixes)];
  const prefixes = ownPrefixes.map((p) => `${p}/`);
  const aliases = await getModelAliases();
  const removed: string[] = [];
  for (const [alias, value] of Object.entries(aliases)) {
    if (typeof value !== "string" || !prefixes.some((prefix) => value.startsWith(prefix))) continue;
    await deleteModelAlias(alias);
    removed.push(alias);
  }
  return removed;
}
