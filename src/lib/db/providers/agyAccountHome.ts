import { homeIdOfAuth, requiresAgySignIn } from "@omniroute/open-sse/services/agyCliPlatform.ts";
import { getDbInstance, isBuildPhase, isCloud } from "../core";
import { syncedAvailableModelRepositories } from "../repositories/syncedAvailableModelRepositories";

/** Catalog and quota reads need profile ownership, not the connection's credentials. */
export function getAgyAccountProfiles() {
  if (isBuildPhase || isCloud) return [];
  const rows = getDbInstance()
    .prepare(
      `SELECT id, is_active AS active, auth_type AS authType,
              json_extract(settings, '$.agyHome') AS agyHome,
              json_extract(settings, '$.agyStorage') AS agyStorage,
              json_extract(settings, '$.importedAt') AS importedAt
       FROM (SELECT id, is_active, auth_type,
                    CASE WHEN json_valid(provider_specific_data) THEN provider_specific_data END AS settings
             FROM provider_connections WHERE provider = 'agy-acp')`
    )
    .all() as Array<{
    id: string;
    active: number;
    authType: string | null;
    agyHome: string | null;
    agyStorage: string | null;
    importedAt: string | null;
  }>;
  return rows.map((row) => ({
    id: row.id,
    active: row.active === 1,
    importedAt: row.importedAt,
    needsSignIn: requiresAgySignIn({ authType: row.authType, providerSpecificData: row }),
  }));
}

/** Load once per read, and only if the result contains dedicated ACP rows. */
export function createAgyCatalogFilter() {
  let keys: Set<string> | undefined;
  return (key: string) => {
    if (!key.startsWith("agy-acp:")) return true;
    keys ??= new Set(
      getAgyAccountProfiles()
        .filter((row) => row.active && !row.needsSignIn)
        .map((row) => `agy-acp:${row.id}`)
    );
    return keys.has(key);
  };
}

export class StaleAgyHomeError extends Error {
  readonly status = 409;

  constructor() {
    super("The ACP sign-in changed during this request. Retry with the current connection.");
  }
}

/** A connection keeps its id across sign-ins. Only the home identifies the CLI that answered. */
export function expectedAgyHome(connection: {
  provider?: unknown;
  providerSpecificData?: unknown;
}) {
  return connection.provider === "agy-acp" ? homeIdOfAuth(connection) : undefined;
}

/** Run inside the connection update transaction, so a failed reset leaves the old sign-in usable. */
export function resetChangedAgyHome(
  id: string,
  previous: Record<string, unknown>,
  next: Record<string, unknown>
): void {
  if (next.provider !== "agy-acp" || homeIdOfAuth(previous) === homeIdOfAuth(next)) return;
  const db = getDbInstance();
  db.prepare("DELETE FROM key_value WHERE namespace = 'providerLimitsCache' AND key = ?").run(id);
  syncedAvailableModelRepositories.legacySync.syncedModels.removeConnectionCatalog(`agy-acp:${id}`);
  db.prepare("UPDATE provider_connections SET synced_models_at = NULL WHERE id = ?").run(id);
  next.syncedModelsAt = null;
}

export function matchesAgyHome(connectionId: string, expected: string | undefined): boolean {
  if (expected === undefined) return true;
  if (!expected) return false;
  return Boolean(
    getDbInstance()
      .prepare(
        `SELECT 1 FROM provider_connections WHERE id = ? AND provider = 'agy-acp'
         AND json_valid(provider_specific_data) AND json_extract(provider_specific_data, '$.agyHome') = ?`
      )
      .get(connectionId, expected)
  );
}

export function assertCurrentAgyHome(connectionId: string, expected: string | undefined): void {
  if (!matchesAgyHome(connectionId, expected)) throw new StaleAgyHomeError();
}
