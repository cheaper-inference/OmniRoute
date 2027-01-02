import {
  apiKeyFailureFenceFor,
  matchesApiKeyFailureFence,
} from "@omniroute/open-sse/handlers/chatCore/apiKeyFailureFence.ts";
import type { DispatchHealthMerge } from "@omniroute/open-sse/utils/registeredConnectionStore.ts";
import { getDbInstance } from "../core";
import { invalidateDbCache } from "../cacheInvalidation";
import { decryptConnectionFields, encryptConnectionFields } from "../encryption";
import { parseProviderSpecificData } from "../webSessionDedup";
import { selectedApiKeyMaterial } from "@omniroute/open-sse/utils/selectedApiKeyMaterial.ts";
import { omitMediaServiceSettings } from "@/shared/constants/serviceKinds";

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
    Record<string, unknown> | ((current: Record<string, unknown>) => Record<string, unknown> | null)
): Promise<void> {
  mergeInTransaction(id, patch, null);
}

/** Commit routing metadata only if the account's response fence still matches at write time. */
export function mergeFencedAccountRoutingData(
  id: string,
  patch: (current: Record<string, unknown>) => Record<string, unknown> | null
): DispatchHealthMerge {
  return mergeInTransaction(id, patch, null, undefined, true);
}

type KeySlot = { keyId: string; material: string; provider: unknown };

/**
 * Apply a request outcome only if the stored API-key slot still identifies the
 * credential sent by that request. This comparison and the write share a row.
 * Distinguish a stale credential, a valid no-op, and a committed write.
 */
export function mergeDispatchedApiKeyHealth(
  id: string,
  slot: KeySlot,
  patch: (current: Record<string, unknown>) => Record<string, unknown> | null
): DispatchHealthMerge {
  return mergeInTransaction(id, patch, null, slot);
}

/**
 * Write a runtime-discovered project id to the `project_id` column and to
 * `providerSpecificData.projectId` in ONE update, inside the same transaction that
 * reads the current metadata, so the two copies can never diverge (#20459).
 */
export async function persistConnectionProjectId(id: string, projectId: string): Promise<void> {
  mergeInTransaction(id, { projectId }, projectId);
}

function mergeInTransaction(
  id: string,
  patch:
    | Record<string, unknown>
    | ((current: Record<string, unknown>) => Record<string, unknown> | null),
  projectIdColumn: string | null,
  slot?: KeySlot,
  fenceAccountResponse = false
): DispatchHealthMerge {
  const fence = fenceAccountResponse ? apiKeyFailureFenceFor(id) : undefined;
  const db = getDbInstance() as unknown as DbLike;
  // Transaction so a concurrent merge cannot lose a key: the SELECT and
  // UPDATE must observe the same row version (codex account-state precedent).
  return db.transaction(() => {
    const row = db
      .prepare<{
        provider_specific_data?: unknown;
        api_key?: string;
        auth_type?: string;
        provider?: string;
      }>(
        slot || fence
          ? "SELECT provider_specific_data, api_key, auth_type, provider FROM provider_connections WHERE id = ?"
          : "SELECT provider_specific_data FROM provider_connections WHERE id = ?"
      )
      .get(id);
    if (!row) return "stale";

    const existing = parseProviderSpecificData(row.provider_specific_data) ?? {};
    if (
      fence &&
      !matchesApiKeyFailureFence(fence, {
        ...decryptConnectionFields({ apiKey: row.api_key, providerSpecificData: existing }),
        authType: row.auth_type,
        provider: row.provider,
      })
    )
      return "stale";
    if (slot) {
      if (
        row.auth_type !== "apikey" ||
        (typeof slot.provider === "string" && row.provider !== slot.provider)
      )
        return "stale";
      const creds = decryptConnectionFields({
        apiKey: row.api_key,
        providerSpecificData: existing,
      });
      const material = selectedApiKeyMaterial(creds.apiKey, creds.providerSpecificData, slot.keyId);
      if (material !== slot.material) return "stale";
    }
    const changes = typeof patch === "function" ? patch(existing) : patch;
    if (!changes) return "unchanged";
    // Runtime patches can carry a full metadata snapshot. Media switches are
    // written by the operator against the current row in updateProviderConnection.
    const merged = { ...existing, ...omitMediaServiceSettings(changes) };
    // A patch carrying a declared secret field in plaintext (a quota fetcher refreshing
    // a console cookie, an executor minting a bearer) is enveloped exactly like a
    // full-row write; values already stored as envelopes are left as they are.
    const stored = encryptConnectionFields(
      { providerSpecificData: merged },
      { providerSpecificData: existing }
    ).providerSpecificData;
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
    return "written";
  })();
}
