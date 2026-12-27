/**
 * db/providers/deletion.ts — Provider connection deletion & reordering.
 *
 * Extracted from db/providers.ts (god-file shrink): the three provider
 * connection delete paths plus the connection reorder helper they share.
 * Each delete path also purges the connection's account-scoped
 * proxy_assignments (#9232) so orphans never keep routing to removed
 * connections.
 */

import { getDbInstance } from "../core";
import { backupDbFile } from "../backup";
import { deleteCodexAutospendCount } from "../codexResetCreditAutospend";
import { cleanupComboConnectionRefs } from "../combos";
import { deleteLKGPByConnectionIds } from "../settings/lkgp";
import { deleteProviderLimitsCache } from "../providerLimits";
import {
  removeConnectionHealth,
  removeConnectionIndex,
} from "@omniroute/open-sse/services/apiKeyRotator.ts";
import { invalidateConnectionSpeedCache } from "../cacheInvalidation";
import { getNativeCodexPinRevoker } from "@omniroute/open-sse/services/combo/nativeCodexPinBridge.ts";
import { invalidateDbCache } from "../cacheInvalidation";
import { invalidateReasoningRoutingRuleCache } from "../reasoningRoutingRules";
import { bumpProxyConfigGeneration } from "../settings/proxyResolutionState";
import { deleteSyncedAvailableModelsForProvider } from "../models/syncedAvailableModelPersistence";
import {
  deleteDiscoveryStatesForConnections,
  deleteDiscoveryStatesForProvider,
} from "../discoveryState";
import { toRecord } from "./columns";
import { recordZeroConfigOptOut } from "../zeroConfigState";
import {
  isZeroConfigOptOutActive,
  isZeroConfigProviderId,
} from "@/lib/providers/zeroConfigAutoEnable";

async function revokeNativeCodexPins(connectionId: string): Promise<void> {
  let revoke = getNativeCodexPinRevoker();
  if (!revoke) {
    const loaded = await import("@omniroute/open-sse/services/combo/nativeCodexTurnPin.ts");
    revoke = loaded.revokeNativeCodexTurnPinsForConnection;
  }
  revoke(connectionId);
}

interface StatementLike<TRow = unknown> {
  all: (...params: unknown[]) => TRow[];
  get: (...params: unknown[]) => TRow | undefined;
  run: (...params: unknown[]) => { changes?: number };
}

interface DbLike {
  prepare: <TRow = unknown>(sql: string) => StatementLike<TRow>;
  transaction: <T>(fn: () => T) => () => T;
}

// Purge account-scoped proxy_assignments for the deleted connections (#9232):
// orphan assignments otherwise keep routing to provider_connections that no
// longer exist. scope='account' lives in exactly this one place.
function _deleteAccountProxyAssignments(db: DbLike, ids: string[]) {
  if (ids.length === 0) return;
  const placeholders = ids.map(() => "?").join(",");
  db.prepare(
    `DELETE FROM proxy_assignments WHERE scope = 'account' AND scope_id IN (${placeholders})`
  ).run(...ids);
}

function _selectExistingConnections(
  db: DbLike,
  ids: string[]
): Array<{ id: string; provider: string }> {
  if (ids.length === 0) return [];

  const placeholders = ids.map(() => "?").join(",");

  return db
    .prepare(`SELECT id, provider FROM provider_connections WHERE id IN (${placeholders})`)
    .all(...ids)
    .map((row) => {
      const record = toRecord(row);
      const id = typeof record.id === "string" ? record.id : null;
      const provider = typeof record.provider === "string" ? record.provider : "";
      return id ? { id, provider } : null;
    })
    .filter((entry): entry is { id: string; provider: string } => entry !== null);
}

async function _cleanupDeletedComboConnectionRefs(connectionIds: string | string[]): Promise<void> {
  try {
    await cleanupComboConnectionRefs(connectionIds);
  } catch (error) {
    console.error("Failed to clean up combo route refs for deleted connections:", error);
  }
}

async function _cleanupDeletedLKGPConnectionRefs(connectionIds: string | string[]): Promise<void> {
  const ids = Array.isArray(connectionIds) ? connectionIds : [connectionIds];
  if (ids.length === 0) return;

  try {
    await deleteLKGPByConnectionIds(ids);
  } catch (error) {
    console.error("Failed to clean up LKGP refs for deleted connections:", error);
  }
}

// Purge the provider limits cache of the deleted connections (#15531): orphan
// cache entries otherwise keep serving quotas for provider_connections that no
// longer exist. Do not turn a leftover purge into a failed delete.
function _purgeProviderLimitsCacheForConnections(ids: string[]) {
  if (ids.length === 0) return;
  for (const id of ids) {
    try {
      invalidateConnectionSpeedCache(id);
      deleteProviderLimitsCache(id);
    } catch (error) {
      console.error("Failed to purge provider limits cache for deleted connection:", error);
    }
    try {
      deleteCodexAutospendCount(id);
    } catch (error) {
      console.error("Failed to purge reset-credit auto-spend state of deleted connection:", error);
    }
  }
}

export async function deleteProviderConnection(id: string) {
  const db = getDbInstance() as unknown as DbLike;
  const deleted = db.transaction(() => {
    const existing = db.prepare("SELECT provider FROM provider_connections WHERE id = ?").get(id);
    if (!existing) return null;

    _deleteAccountProxyAssignments(db, [id]);
    db.prepare("DELETE FROM quota_snapshots WHERE connection_id = ?").run(id);
    db.prepare("DELETE FROM provider_connections WHERE id = ?").run(id);

    const existingRecord = toRecord(existing);
    const providerId =
      typeof existingRecord.provider === "string"
        ? existingRecord.provider
        : String(existingRecord.provider || "");
    if (isZeroConfigOptOutActive() && isZeroConfigProviderId(providerId)) {
      recordZeroConfigOptOut(db);
    }
    return providerId;
  })();
  if (deleted === null) return false;
  const providerId = deleted;

  // These two helpers touch disjoint tables (combos vs lkgp) and are safe to run concurrently.
  await Promise.all([
    _cleanupDeletedComboConnectionRefs(id),
    _cleanupDeletedLKGPConnectionRefs(id),
  ]);
  void revokeNativeCodexPins(id).catch(() => {});

  removeConnectionHealth(id);
  removeConnectionIndex(id);
  _purgeProviderLimitsCacheForConnections([id]);
  bumpProxyConfigGeneration();

  // The discovery outcome of the deleted connection goes with it: a stored
  // failure of a connection that no longer exists is a leftover.
  try {
    deleteDiscoveryStatesForConnections([{ provider: providerId, id }]);
  } catch (error) {
    // Do not turn a leftover purge into a 500, but leave a trace: the stored
    // outcome of a connection that no longer exists stays behind.
    console.error("Failed to purge the stored discovery outcome of a deleted connection:", error);
  }
  reorderConnections(db, providerId);
  backupDbFile("pre-write");
  invalidateDbCache("connections"); // Bust connections read cache
  invalidateReasoningRoutingRuleCache();
  return true;
}

export async function deleteProviderConnections(ids: string[]): Promise<number> {
  if (ids.length === 0) return 0;

  const db = getDbInstance() as unknown as DbLike;

  const { existingConnections, deletedCount } = db.transaction(() => {
    const existing = _selectExistingConnections(db, ids);
    const placeholders = ids.map(() => "?").join(",");

    db.prepare(`DELETE FROM quota_snapshots WHERE connection_id IN (${placeholders})`).run(...ids);

    _deleteAccountProxyAssignments(db, ids);

    const result = db
      .prepare(`DELETE FROM provider_connections WHERE id IN (${placeholders})`)
      .run(...ids);

    const changes = result.changes ?? 0;
    if (
      changes > 0 &&
      isZeroConfigOptOutActive() &&
      existing.some((entry) => isZeroConfigProviderId(entry.provider))
    ) {
      recordZeroConfigOptOut(db);
    }

    return { existingConnections: existing, deletedCount: changes };
  })();

  await Promise.all([
    _cleanupDeletedComboConnectionRefs(existingConnections.map((entry) => entry.id)),
    _cleanupDeletedLKGPConnectionRefs(existingConnections.map((entry) => entry.id)),
  ]);

  // The discovery outcomes of the deleted connections go with them.
  try {
    deleteDiscoveryStatesForConnections(existingConnections);
  } catch (error) {
    // Do not turn a leftover purge into a 500, but leave a trace: the stored
    // outcomes of connections that no longer exist stay behind.
    console.error("Failed to purge the stored discovery outcomes of deleted connections:", error);
  }

  _purgeProviderLimitsCacheForConnections(ids);
  for (const id of ids) {
    removeConnectionHealth(id);
    removeConnectionIndex(id);
    void revokeNativeCodexPins(id).catch(() => {});
  }

  backupDbFile("pre-write");
  invalidateDbCache("connections");
  invalidateReasoningRoutingRuleCache();

  return deletedCount;
}

export async function deleteProviderConnectionsByProvider(providerId: string) {
  const db = getDbInstance() as unknown as DbLike;

  const { connectionIds, result } = db.transaction(() => {
    const ids = db
      .prepare("SELECT id FROM provider_connections WHERE provider = ?")
      .all(providerId)
      .map((row) => {
        const record = toRecord(row);
        return typeof record.id === "string" ? record.id : null;
      })
      .filter((id): id is string => id !== null);

    if (ids.length > 0) {
      const deleteSnapshots = db.prepare("DELETE FROM quota_snapshots WHERE connection_id = ?");
      for (const connectionId of ids) {
        deleteSnapshots.run(connectionId);
      }
      _deleteAccountProxyAssignments(db, ids);
    }
    const delResult = db
      .prepare("DELETE FROM provider_connections WHERE provider = ?")
      .run(providerId);
    if (
      (delResult.changes ?? 0) > 0 &&
      isZeroConfigOptOutActive() &&
      isZeroConfigProviderId(providerId)
    ) {
      recordZeroConfigOptOut(db);
    }
    return { connectionIds: ids, result: delResult };
  })();

  await Promise.all([
    _cleanupDeletedComboConnectionRefs(connectionIds),
    _cleanupDeletedLKGPConnectionRefs(connectionIds),
  ]);

  _purgeProviderLimitsCacheForConnections(connectionIds);
  for (const connectionId of connectionIds) {
    removeConnectionHealth(connectionId);
    removeConnectionIndex(connectionId);
    void revokeNativeCodexPins(connectionId).catch(() => {});
  }

  backupDbFile("pre-write");
  invalidateDbCache("connections");
  invalidateReasoningRoutingRuleCache();
  bumpProxyConfigGeneration();
  try {
    await deleteSyncedAvailableModelsForProvider(providerId);
  } catch {
    // Rows are already gone. Do not turn a leftover purge into a 500.
  }
  try {
    deleteDiscoveryStatesForProvider(providerId);
  } catch (error) {
    // Do not turn a leftover purge into a 500, but leave a trace: the stored
    // outcomes of a provider that no longer exists stay behind.
    console.error("Failed to purge the stored discovery outcomes of a deleted provider:", error);
  }
  return result.changes;
}

export async function reorderProviderConnections(providerId: string) {
  const db = getDbInstance() as unknown as DbLike;
  reorderConnections(db, providerId);
}

export function reorderConnections(db: DbLike, providerId: string) {
  const rows = db
    .prepare(
      "SELECT id, priority, updated_at FROM provider_connections WHERE provider = ? ORDER BY priority ASC, updated_at DESC"
    )
    .all(providerId);

  const update = db.prepare("UPDATE provider_connections SET priority = ? WHERE id = ?");
  rows.forEach((row, index) => {
    const current = toRecord(row);
    // Skip rows already at their rank: each UPDATE outside a transaction is its own commit.
    if (current.priority === index + 1) return;
    update.run(index + 1, current.id);
  });
}
