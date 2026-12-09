/**
 * SQLite implementation of the combo repository contract.
 */

import { v4 as uuidv4 } from "uuid";
import type {
  ComboDeleteOptions,
  ComboReorderResult,
  ComboRepository,
  ComboUpdateResult,
} from "@/domain/persistence/comboRepositories";
import {
  comboWithCapabilityRouteSteps,
  explicitChatRoute,
  synchronizeOrchestrationChatPlan,
} from "@/lib/combos/capabilityRoutes";
import { normalizeComboModels, normalizeComboRecord } from "@/lib/combos/steps";
import {
  hasExplicitOrchestration,
  orchestrationRoutingIdentity,
} from "@omniroute/open-sse/services/combo/orchestrationRoles.ts";
import { ComboReferencedError, validateComboInvariant } from "@/lib/combos/invariants";
import { getDbInstance } from "../core";
import { deleteLKGPRowsByComboName } from "../settings/lkgp";
import { clearRotationState } from "../proxies/rotation";
import { bumpProxyRegistryGeneration } from "../proxies/registryGeneration";
import { revokeComboGrantsByName } from "../apiKeys/comboGrantRevocation";

type JsonRecord = Record<string, unknown>;

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

function getSerializedData(value: unknown): string | null {
  const row = asRecord(value);
  return typeof row.data === "string" ? row.data : null;
}

function getSortOrder(value: unknown): number | null {
  const row = asRecord(value);
  return typeof row.sort_order === "number" ? row.sort_order : null;
}

function withSortOrder(payload: string, sortOrder: number | null): JsonRecord {
  const parsed = JSON.parse(payload) as JsonRecord;
  if (typeof sortOrder === "number") {
    parsed.sortOrder = sortOrder;
  }
  return parsed;
}

function getComboId(value: unknown): string | null {
  const row = asRecord(value);
  return typeof row.id === "string" && row.id.trim().length > 0 ? row.id : null;
}

/**
 * Enforces the SQLite row's primary key id on the parsed JSON record.
 * The database row.id column is always authoritative over any stale id
 * persisted inside the data JSON blob (e.g. from duplication or import).
 */
function withRowId(payload: string, row: JsonRecord): JsonRecord {
  const parsed = withSortOrder(payload, getSortOrder(row));
  const comboId = getComboId(row);
  if (comboId) {
    parsed.id = comboId;
  }
  return parsed;
}

function getComboNameSet(
  db: ReturnType<typeof getDbInstance>,
  extraNames: string[] = []
): Set<string> {
  const rows = db.prepare("SELECT name FROM combos").all();
  const names = new Set<string>();

  for (const row of rows) {
    const record = asRecord(row);
    if (typeof record.name === "string" && record.name.trim().length > 0) {
      names.add(record.name.trim());
    }
  }

  for (const name of extraNames) {
    if (typeof name === "string" && name.trim().length > 0) {
      names.add(name.trim());
    }
  }

  return names;
}

function normalizeStoredCombo(
  combo: JsonRecord,
  db: ReturnType<typeof getDbInstance>,
  extraNames: string[] = []
): JsonRecord {
  const normalized = normalizeComboRecord(combo, {
    allCombos: getComboNameSet(db, extraNames),
  });
  const chat = explicitChatRoute(normalized.routes);
  if (!chat || !hasExplicitOrchestration(normalized.config)) return normalized;
  return {
    ...normalized,
    routes: {
      ...asRecord(normalized.routes),
      chat: {
        ...chat,
        models: normalized.models,
        strategy: normalized.strategy,
        config: normalized.config,
      },
    },
  };
}

function parseComboRow(row: unknown): JsonRecord | null {
  const payload = getSerializedData(row);
  if (!payload) return null;
  const parsed = withRowId(payload, asRecord(row));
  // Merge deduplicated column values back into the record
  const record = asRecord(row);
  if (record.context_cache_protection !== undefined && record.context_cache_protection !== null) {
    // Column is authoritative when explicitly enabled (1).
    // When column is 0 (unset default) preserve the JSON blob value
    // to avoid silently disabling the feature on pre-migration rows.
    if (record.context_cache_protection === 1) {
      parsed.context_cache_protection = true;
    }
    // Column is 0 — keep existing JSON blob value
  }
  return parsed;
}

function getNextSortOrder() {
  const db = getDbInstance();
  const row = db.prepare("SELECT COALESCE(MAX(sort_order), 0) AS sort_order FROM combos").get();
  const sortOrder = getSortOrder(row);
  return (sortOrder ?? 0) + 1;
}

function readCombos(limit?: number, offset?: number) {
  const db = getDbInstance();
  let sql =
    "SELECT id, data, sort_order, context_cache_protection FROM combos ORDER BY sort_order ASC, name COLLATE NOCASE ASC";
  const params: unknown[] = [];
  if (limit !== undefined) {
    sql += " LIMIT ? OFFSET ?";
    params.push(limit, offset ?? 0);
  }
  const rawCombos = db
    .prepare(sql)
    .all(...params)
    .map((row) => parseComboRow(row))
    .filter((row): row is JsonRecord => row !== null);

  const comboNames = rawCombos
    .map((combo) => (typeof combo.name === "string" ? combo.name.trim() : ""))
    .filter((name): name is string => name.length > 0);

  return rawCombos.map((combo) =>
    normalizeComboRecord(combo, {
      allCombos: comboNames,
    })
  );
}

export async function getCombos(limit?: number, offset?: number) {
  return readCombos(limit, offset);
}

export function getCombosCount(): number {
  const db = getDbInstance();
  const row = db.prepare("SELECT count(*) as cnt FROM combos").get() as { cnt: number };
  return row.cnt;
}

export async function getComboById(id: string) {
  const db = getDbInstance();
  const row = db
    .prepare("SELECT id, data, sort_order, context_cache_protection FROM combos WHERE id = ?")
    .get(id);
  const combo = parseComboRow(row);
  if (!combo) return null;
  return normalizeStoredCombo(combo, db, typeof combo.name === "string" ? [combo.name] : []);
}

export async function getComboByName(name: string) {
  const db = getDbInstance();
  const row = db
    .prepare("SELECT id, data, sort_order, context_cache_protection FROM combos WHERE name = ?")
    .get(name);
  const combo = parseComboRow(row);
  if (!combo) return null;
  return normalizeStoredCombo(combo, db, [name]);
}

// #4446: case-insensitive name lookup. The opencode dispatch path forwards a
// lowercased combo slug (e.g. "master-light") for a combo provisioned as
// "MASTER-LIGHT"; the default BINARY collation of getComboByName misses it.
// Used only as a fallback after the exact match fails, so it cannot change the
// resolution of any combo that already resolves today.
export async function getComboByNameInsensitive(name: string) {
  const db = getDbInstance();
  const row = db
    .prepare(
      "SELECT id, data, sort_order, context_cache_protection FROM combos WHERE name = ? COLLATE NOCASE"
    )
    .get(name);
  const combo = parseComboRow(row);
  if (!combo) return null;
  const storedName = typeof combo.name === "string" ? combo.name : name;
  return normalizeStoredCombo(combo, db, [storedName]);
}

export async function createCombo(data: JsonRecord) {
  return insertComboRow(data);
}

/** Synchronous insert so batch writers can run it inside one `db.transaction`. */
function insertComboRow(input: JsonRecord): JsonRecord {
  const data = synchronizeOrchestrationChatPlan(input);
  const db = getDbInstance();
  const now = new Date().toISOString();
  const sortOrder = typeof data.sortOrder === "number" ? data.sortOrder : getNextSortOrder();
  const comboId = typeof data.id === "string" && data.id.trim().length > 0 ? data.id : uuidv4();
  const combo = normalizeStoredCombo(
    {
      ...data,
      id: comboId,
      name: data.name,
      models: data.models || [],
      strategy: data.strategy || "priority",
      config: data.config || {},
      isHidden: Boolean(data.isHidden),
      sortOrder,
      createdAt: now,
      updatedAt: now,
    },
    db,
    typeof data.name === "string" ? [data.name] : []
  );

  validateComboInvariant(combo);
  const contextCache = data.context_cache_protection ? 1 : 0;
  db.prepare(
    "INSERT INTO combos (id, name, data, sort_order, created_at, updated_at, context_cache_protection) VALUES (?, ?, ?, ?, ?, ?, ?)"
  ).run(combo.id, combo.name, JSON.stringify(combo), sortOrder, now, now, contextCache);

  return combo;
}

export async function updateCombo(
  id: string,
  input: JsonRecord
): Promise<ComboUpdateResult | null> {
  const db = getDbInstance();
  const existing = db
    .prepare("SELECT id, data, sort_order, context_cache_protection FROM combos WHERE id = ?")
    .get(id);
  if (!existing) return null;

  const current = parseComboRow(existing);
  if (!current) return null;
  const data = synchronizeOrchestrationChatPlan(input, current);
  const sortOrder =
    typeof data.sortOrder === "number"
      ? data.sortOrder
      : typeof current.sortOrder === "number"
        ? current.sortOrder
        : getNextSortOrder();
  const merged: JsonRecord = {
    ...current,
    ...data,
    sortOrder,
    updatedAt: new Date().toISOString(),
  };
  // Remove fields explicitly set to null (for deletion support)
  for (const key of Object.keys(data)) {
    if (data[key] === null) {
      delete merged[key];
    }
  }
  const currentName = typeof current.name === "string" ? current.name : "";
  const nextName =
    typeof merged["name"] === "string" && merged["name"].trim().length > 0
      ? merged["name"]
      : currentName;
  const normalizedMerged = normalizeStoredCombo({ ...merged, name: nextName }, db, [nextName]);
  validateComboInvariant({
    ...normalizedMerged,
    ...data,
    name: nextName,
    models: normalizedMerged.models,
  });
  const contextCacheProtection = normalizedMerged.context_cache_protection ? 1 : 0;

  db.prepare(
    "UPDATE combos SET name = ?, data = ?, sort_order = ?, updated_at = ?, context_cache_protection = ? WHERE id = ?"
  ).run(
    nextName,
    JSON.stringify(normalizedMerged),
    sortOrder,
    normalizedMerged.updatedAt,
    contextCacheProtection,
    id
  );

  return {
    combo: normalizedMerged,
    previousName: currentName,
    currentName: nextName,
    modelsFieldProvided: data.models !== undefined,
    orchestrationChanged:
      orchestrationRoutingIdentity(current.config) !==
      orchestrationRoutingIdentity(normalizedMerged.config),
  };
}

export async function reorderCombos(comboIds: string[]): Promise<ComboReorderResult> {
  const db = getDbInstance();
  const rows = db
    .prepare(
      "SELECT id, name, data, sort_order FROM combos ORDER BY sort_order ASC, name COLLATE NOCASE ASC"
    )
    .all();
  if (rows.length === 0) return { combos: [], rowsReordered: 0 };

  const existingIds = new Set(
    rows
      .map((row) => {
        const record = asRecord(row);
        return typeof record.id === "string" ? record.id : null;
      })
      .filter((id): id is string => id !== null)
  );

  const seen = new Set<string>();
  const requestedIds = comboIds.filter((id) => {
    if (!existingIds.has(id) || seen.has(id)) return false;
    seen.add(id);
    return true;
  });

  const orderedIds = [
    ...requestedIds,
    ...rows
      .map((row) => {
        const record = asRecord(row);
        return typeof record.id === "string" ? record.id : null;
      })
      .filter((id): id is string => id !== null && !seen.has(id)),
  ];

  const update = db.prepare(
    "UPDATE combos SET data = ?, sort_order = ?, updated_at = ? WHERE id = ?"
  );
  const now = new Date().toISOString();
  const rowById = new Map(
    rows.map((row) => {
      const record = asRecord(row);
      return [String(record.id), row];
    })
  );
  const comboNames = rows
    .map((row) => {
      const combo = parseComboRow(row);
      return combo && typeof combo.name === "string" ? combo.name.trim() : "";
    })
    .filter((name): name is string => name.length > 0);

  const reorderTransaction = db.transaction(() => {
    orderedIds.forEach((id, index) => {
      const row = rowById.get(id);
      const combo = row ? parseComboRow(row) : null;
      if (!combo) return;
      const sortOrder = index + 1;
      const updatedCombo = normalizeComboRecord(
        { ...combo, sortOrder, updatedAt: now },
        { allCombos: comboNames }
      );
      update.run(JSON.stringify(updatedCombo), sortOrder, now, id);
    });
  });

  reorderTransaction();
  return {
    combos: await getCombos(),
    rowsReordered: orderedIds.length,
  };
}

function deleteComboRow(db: ReturnType<typeof getDbInstance>, id: string) {
  const combo = db.prepare("SELECT name FROM combos WHERE id = ?").get(id) as
    { name?: string } | undefined;
  const result = db.prepare("DELETE FROM combos WHERE id = ?").run(id);
  if (result.changes === 0)
    return { deleted: false, name: combo?.name, lkgpKeys: [] as string[], purged: 0 };
  // Purge the combo's proxy assignments and rotation cursor with the combo row
  // (#14553, same shape as the account-scope purge in providers/deletion.ts
  // for #9232): orphaned proxy_assignments rows would keep answering for a
  // scope_id that no longer exists.
  const purged = db
    .prepare("DELETE FROM proxy_assignments WHERE scope = 'combo' AND scope_id IS ?")
    .run(id).changes;
  clearRotationState(db, "combo", id);
  return {
    deleted: true,
    name: combo?.name,
    lkgpKeys: combo?.name ? deleteLKGPRowsByComboName(combo.name) : ([] as string[]),
    purged,
  };
}

function assertComboUnreferenced(id: string) {
  const combos = readCombos();
  const target = combos.find((combo) => combo.id === id);
  if (!target) return;

  const comboNames = new Set(combos.map(({ name }) => String(name)));
  for (const combo of combos) {
    if (combo.id === id) continue;
    const steps = normalizeComboModels(comboWithCapabilityRouteSteps(combo).models, { comboNames });
    if (steps.some((step) => step.kind === "combo-ref" && step.comboName === target.name)) {
      throw new ComboReferencedError(`This combo is used by "${combo.name}".`);
    }
  }
}

export async function deleteCombo(id: string, options?: ComboDeleteOptions) {
  const db = getDbInstance();
  const deleteTransaction = db.transaction(() => {
    if (options?.preserveReferences) assertComboUnreferenced(id);
    const outcome = deleteComboRow(db, id);
    // Grants are stored by name: revoke them with the row, or a combo recreated
    // under the same name would inherit every key's old grant.
    const revokedKeys =
      outcome.deleted && outcome.name ? revokeComboGrantsByName(db, outcome.name).length : 0;
    return { ...outcome, revokedKeys };
  });

  const { deleted, lkgpKeys, purged, revokedKeys } = deleteTransaction();
  if (!deleted) return false;

  if (revokedKeys > 0) {
    const { clearApiKeyCaches } = await import("../apiKeys");
    const { invalidateModelCatalogCache } = await import("../readCache");
    clearApiKeyCaches();
    invalidateModelCatalogCache();
  }

  if (purged > 0) {
    bumpProxyRegistryGeneration();
  }

  if (lkgpKeys.length > 0) {
    const { invalidateCachedLKGP } = await import("../readCache");
    for (const key of lkgpKeys) {
      invalidateCachedLKGP(key);
    }
  }

  return true;
}

export interface ComboImportBatchResult {
  created: JsonRecord[];
  removed: number;
  lkgpKeys: string[];
  revokedKeys: number;
}

/**
 * Write a batch of already-validated combos in ONE transaction: any failure
 * (UNIQUE name race, combo invariant) rolls back every insert and, with
 * `replaceVisible`, every deletion. Hidden system-managed combos (quota pools)
 * are never removed.
 */
export function importComboBatch(
  entries: JsonRecord[],
  options: { replaceVisible: boolean }
): ComboImportBatchResult {
  const db = getDbInstance();
  const run = db.transaction(() => {
    const lkgpKeys: string[] = [];
    const removedNames: string[] = [];
    let removed = 0;
    let purged = 0;
    if (options.replaceVisible) {
      const rows = db.prepare("SELECT id, data FROM combos").all();
      for (const row of rows) {
        const combo = parseComboRow(row);
        if (!combo || combo.isHidden === true || typeof combo.id !== "string") continue;
        const outcome = deleteComboRow(db, combo.id);
        if (!outcome.deleted) continue;
        removed += 1;
        purged += outcome.purged;
        lkgpKeys.push(...outcome.lkgpKeys);
        if (outcome.name) removedNames.push(outcome.name);
      }
    }
    const created = entries.map((entry) => insertComboRow(entry));
    // Revoke key grants only for names the file did not bring back: the helper
    // skips names that exist again, so a replaced combo keeps its grants.
    let revokedKeys = 0;
    for (const name of removedNames) revokedKeys += revokeComboGrantsByName(db, name).length;
    return { created, removed, lkgpKeys, purged, revokedKeys };
  });

  const { created, removed, lkgpKeys, purged, revokedKeys } = run();
  if (purged > 0) bumpProxyRegistryGeneration();
  return { created, removed, lkgpKeys, revokedKeys };
}

export const sqliteComboRepository: ComboRepository = {
  list: getCombos,
  count: async () => getCombosCount(),
  findById: getComboById,
  findByName: getComboByName,
  findByNameInsensitive: getComboByNameInsensitive,
  create: createCombo,
  update: updateCombo,
  reorder: reorderCombos,
  deleteById: deleteCombo,
};
