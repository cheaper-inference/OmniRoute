import { getDbInstance } from "../core";
import { encryptConnectionFields, decryptConnectionFields } from "../encryption";
import { invalidateDbCache } from "../readCache";
import { parseProviderSpecificData } from "../webSessionDedup";
import { omitMediaServiceSettings } from "@/shared/constants/serviceKinds";
import { mergeKeyHealthDelta, type KeyHealthMergeOptions } from "./keyHealthDelta";

interface StatementLike<TRow = unknown> {
  get: (...params: unknown[]) => TRow | undefined;
  run: (...params: unknown[]) => { changes?: number };
}

interface DbLike {
  prepare: <TRow = unknown>(sql: string) => StatementLike<TRow>;
  transaction: <T>(fn: () => T) => () => T;
}

/**
 * Merge a patch into a connection's `provider_specific_data` WITHOUT dropping
 * the model catalog cache (`skipModelCatalog`, #13389) — the /v1/models
 * builder never reads account-state keys like `alibabaFreeDrainedModels`.
 * ONLY for non-structural patches on registry providers; a compatible node's
 * providerSpecificData can carry model lists and must go through
 * `updateProviderConnection()` so the catalog sees them.
 * A patch function can compare the stored values and return null to skip the update.
 */
export async function mergeConnectionProviderSpecificData(
  id: string,
  patch:
    | Record<string, unknown>
    | ((current: Record<string, unknown>) => Record<string, unknown> | null),
  options: KeyHealthMergeOptions = {}
): Promise<void> {
  mergeInTransaction(id, patch, null, options);
}

/**
 * Write a runtime-discovered project id to the `project_id` column and to
 * `providerSpecificData.projectId` in ONE update, inside the same transaction that
 * reads the current metadata, so the two copies can never diverge (#20459).
 */
export async function persistConnectionProjectId(id: string, projectId: string): Promise<void> {
  mergeInTransaction(id, { projectId }, projectId, {});
}

function mergeInTransaction(
  id: string,
  patch:
    | Record<string, unknown>
    | ((current: Record<string, unknown>) => Record<string, unknown> | null),
  projectIdColumn: string | null,
  options: KeyHealthMergeOptions
): void {
  const db = getDbInstance() as unknown as DbLike;
  // Transaction so a concurrent merge cannot lose a key: the SELECT and
  // UPDATE must observe the same row version (codex account-state precedent).
  db.transaction(() => {
    const row = db
      .prepare(
        "SELECT api_key, access_token, provider_specific_data FROM provider_connections WHERE id = ?"
      )
      .get(id);
    if (!row) return;

    const existing =
      parseProviderSpecificData(
        (row as { provider_specific_data?: unknown }).provider_specific_data
      ) ?? {};
    const changes = typeof patch === "function" ? patch(existing) : patch;
    if (!changes) return;
    const merged = { ...existing, ...omitMediaServiceSettings(changes) };
    if (
      options.mergeApiKeyHealth &&
      changes.apiKeyHealth &&
      typeof changes.apiKeyHealth === "object"
    ) {
      // An inference outcome owns one key, not the sibling snapshot captured at
      // dispatch. Merge its delta against the row read inside this transaction.
      const raw = row as { api_key?: unknown; access_token?: unknown };
      const credentials: { apiKey?: string; accessToken?: string; providerSpecificData?: unknown } =
        options.matchKeyGeneration
          ? decryptConnectionFields({
              apiKey: raw.api_key as string | undefined,
              accessToken: raw.access_token as string | undefined,
              providerSpecificData: existing ?? undefined,
            })
          : {};
      merged.apiKeyHealth = mergeKeyHealthDelta(
        (credentials.providerSpecificData ?? existing) as Record<string, unknown> | null,
        changes.apiKeyHealth,
        credentials,
        options
      );
    }
    // A patch carrying a declared secret field in plaintext (a quota fetcher refreshing
    // a console cookie, an executor minting a bearer) is enveloped exactly like a
    // full-row write; values already stored as envelopes are left as they are.
    const stored = encryptConnectionFields({ providerSpecificData: merged }).providerSpecificData;
    if (projectIdColumn === null) {
      db.prepare(
        "UPDATE provider_connections SET provider_specific_data = ?, updated_at = ? WHERE id = ?"
      ).run(JSON.stringify(stored), new Date().toISOString(), id);
    } else {
      db.prepare(
        "UPDATE provider_connections SET provider_specific_data = ?, project_id = ?, updated_at = ? WHERE id = ?"
      ).run(JSON.stringify(stored), projectIdColumn, new Date().toISOString(), id);
    }
    invalidateDbCache("connections", id, { skipModelCatalog: true });
  })();
}
