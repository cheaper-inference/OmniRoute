// Relay backends share x-relay-target, x-relay-path and x-relay-auth.
// The registry keeps protected relay credentials separate from editable text
// inside the notes column. See proxies/relayNotes.ts for storage policy.
import { randomUUID } from "crypto";
import { getDbInstance } from "./core";
import { ensureApiKeyFallbackColumns } from "./apiKeyColumnFallbacks";
import {
  isRelayProxyType,
  mergeProxyNotes,
  validateNewProxyNotes,
  preparePublicProxyNotes,
} from "./proxies/relayNotes";
import { parseProxyUrl } from "../../../open-sse/utils/executorProxy";
import { backupDbFile } from "./backup";
import { encryptSecretColumn } from "./secretColumns";
import type {
  JsonRecord,
  ProxyRegistryRecord,
  ProxyAssignmentRecord,
  ProxyPayload,
  ProxyAssignmentPayload,
  ProxyMutationResult,
  LegacyProxyClearStatus,
  ProxyTransactionResult,
  LegacyProxyConfig,
  ProxyRotationStrategy,
} from "./proxies/types";
import {
  isScopeIdMissing,
  mapProxyRow,
  mapAssignmentRow,
  normalizeScope,
  normalizeAssignmentScopeId,
  toLegacyProxyLevel,
  coerceProxyPayload,
  redactProxySecrets,
} from "./proxies/mappers";
import { isGlobalProxyEnabled, PROXY_ALIVE_PREDICATE } from "./proxies/guards";
import { bumpProxyRegistryGeneration } from "./proxies/registryGeneration";
import { bumpProxyConfigGeneration } from "./settings/proxyResolutionState";
import { ensureDbReadCacheLoaders, getDbReadCacheLoader } from "./cacheInvalidation";
import { isProxyRegistryStatus } from "@/shared/constants/proxyRegistryStatus";

/** upsertProxy input: like ProxyPayload, but an import may omit the proxy type. */
export type UpsertProxyPayload = Omit<ProxyPayload, "type"> & { type?: ProxyPayload["type"] };

export {
  hasBlockingProxyAssignment,
  hasBlockingProxyAssignmentForProvider,
} from "./proxies/guards";
export { extractRelayAuth, redactProxySecrets } from "./proxies/mappers";
export { addProxiesToScopePool } from "./proxySubscriptions";
export {
  bumpProxyRegistryGeneration,
  getProxyRegistryGeneration,
} from "./proxies/registryGeneration";
import {
  normalizeRotationScopeId,
  clearRotationState,
  resetRotationCursor,
  normalizeRotationStrategy,
  getScopePoolEgressRows,
  getScopeProxyPool,
  getScopeRotationStrategy,
  resolveProxyForConnectionFromRegistry,
  resolveProxyForScopeFromRegistry,
} from "./proxies/rotation";
export {
  getScopePoolEgressRows,
  getScopeProxyPool,
  getScopeRotationStrategy,
  resolveProxyForConnectionFromRegistry,
  resolveProxyForScopeFromRegistry,
};

function assertSubscriptionExists(
  db: ReturnType<typeof getDbInstance>,
  subscriptionId: string
): void {
  const row = db
    .prepare("SELECT 1 AS one FROM proxy_subscriptions WHERE id = ?")
    .get(subscriptionId);
  if (!row) {
    const err = new Error("Subscription not found") as Error & { status?: number };
    err.status = 404;
    throw err;
  }
}

// Mutate legacy proxyConfig rows directly so these writes stay inside the same
// SQLite transaction as the proxy registry row and assignment upsert.
function clearLegacyProxyForAssignment(
  db: ReturnType<typeof getDbInstance>,
  assignment: ProxyAssignmentPayload
): LegacyProxyClearStatus {
  const normalizedScope = normalizeScope(assignment.scope);
  const scopeId = normalizeAssignmentScopeId(normalizedScope, assignment.scopeId);
  const level = toLegacyProxyLevel(normalizedScope);

  const writeProxyConfig = db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('proxyConfig', ?, ?)"
  );

  if (level === "global") {
    const row = db
      .prepare("SELECT value FROM key_value WHERE namespace = 'proxyConfig' AND key = 'global'")
      .get() as { value?: string } | undefined;
    if (!row) return "absent";

    try {
      if (typeof row.value === "string" && JSON.parse(row.value) === null) return "absent";
    } catch {
      // Malformed global proxy config still needs to be overwritten with null.
    }

    writeProxyConfig.run("global", JSON.stringify(null));
    return "cleared";
  }

  if (!scopeId) return "absent";

  const mapKey = `${level}s`;
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = 'proxyConfig' AND key = ?")
    .get(mapKey) as { value?: string } | undefined;
  if (!row) return "absent";

  let map: JsonRecord = {};
  let shouldWrite = false;
  if (typeof row.value === "string") {
    try {
      const parsed = JSON.parse(row.value);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        map = parsed as JsonRecord;
      } else {
        shouldWrite = true;
      }
    } catch {
      shouldWrite = true;
    }
  }

  if (Object.prototype.hasOwnProperty.call(map, scopeId)) {
    delete map[scopeId];
    shouldWrite = true;
  }

  if (!shouldWrite) return "absent";

  writeProxyConfig.run(mapKey, JSON.stringify(map));
  return "cleared";
}

export function insertProxyRow(
  db: ReturnType<typeof getDbInstance>,
  id: string,
  payload: ProxyPayload,
  now: string
) {
  validateNewProxyNotes(payload);
  db.prepare(
    `INSERT INTO proxy_registry
      (id, name, type, host, port, username, password, region, notes, status, source, family, subscription_id, rotating_egress, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    payload.name,
    payload.type,
    payload.host,
    Number(payload.port),
    payload.username || "",
    encryptSecretColumn(payload.password || ""),
    payload.region || null,
    payload.notes || null,
    payload.status || "active",
    payload.source || "manual",
    payload.family || "auto",
    payload.subscriptionId ?? null,
    payload.rotatingEgress === true ? 1 : 0,
    now,
    now
  );
}

/**
 * Resolve the fields an update must preserve when the caller omits them: credentials,
 * subscription link and the rotating-egress flag.
 */
function mergePreservedProxyFields(existing: ProxyRegistryRecord, payload: Partial<ProxyPayload>) {
  const relay = isRelayProxyType(existing.type);
  const incomingUsername =
    typeof payload.username === "string" ? payload.username.trim() : undefined;

  return {
    // Relay auth is managed separately. Ordinary proxies support explicit clearing.
    username: relay || incomingUsername === undefined ? existing.username : incomingUsername,
    // subscription_id: only override when the caller explicitly passes it (string|null);
    // otherwise preserve whatever the existing row already carries.
    subscriptionId:
      payload.subscriptionId === undefined ? existing.subscriptionId : payload.subscriptionId,
    rotatingEgress:
      payload.rotatingEgress === undefined ? existing.rotatingEgress : payload.rotatingEgress,
  };
}

function updateProxyRow(
  db: ReturnType<typeof getDbInstance>,
  id: string,
  existing: ProxyRegistryRecord,
  payload: Partial<ProxyPayload>,
  now: string
) {
  const relay = isRelayProxyType(existing.type);
  const incomingPassword =
    relay || typeof payload.password !== "string" ? undefined : payload.password.trim();
  const merged = {
    ...existing,
    ...payload,
    ...mergePreservedProxyFields(existing, payload),
    notes: mergeProxyNotes(existing, payload),
    updatedAt: now,
  };

  db.prepare(
    `UPDATE proxy_registry
       SET name = ?, type = ?, host = ?, port = ?, username = ?, password = COALESCE(?, password), region = ?, notes = ?, status = ?, source = ?, family = ?, subscription_id = ?, rotating_egress = ?, updated_at = ?
     WHERE id = ?`
  ).run(
    merged.name,
    merged.type,
    merged.host,
    Number(merged.port),
    merged.username || "",
    // null (password omitted) keeps the stored value as is, envelope or legacy plaintext.
    incomingPassword === undefined ? null : encryptSecretColumn(incomingPassword),
    merged.region || null,
    merged.notes || null,
    merged.status || "active",
    merged.source || "manual",
    merged.family || "auto",
    merged.subscriptionId ?? null,
    merged.rotatingEgress === true ? 1 : 0,
    merged.updatedAt,
    id
  );
}

function upsertAssignmentRow(
  db: ReturnType<typeof getDbInstance>,
  assignment: ProxyAssignmentPayload,
  proxyId: string,
  now: string
) {
  const normalizedScope = normalizeScope(assignment.scope);
  const normalizedScopeId = normalizeAssignmentScopeId(normalizedScope, assignment.scopeId);
  // Contract: normalizedScope is already normalized — the raw-scope guard applies to it directly.
  if (isScopeIdMissing(normalizedScope, normalizedScopeId)) {
    throw new Error("scopeId is required for non-global proxy assignments");
  }

  // Single-assignment (replace) semantics: since #6365 lifted UNIQUE(scope,
  // scope_id) to allow proxy POOLS, this path keeps the legacy behavior where a
  // scope resolves to exactly one proxy — clear any existing pool and set a
  // 1-element pool at position 0. Pools are built explicitly via
  // addProxyToScopePool().
  replaceScopeWithSingleProxy(db, normalizedScope, normalizedScopeId, proxyId, now);
}

// Replace whatever proxies are attached to (scope, scope_id) with a single proxy
// at position 0. Uses `IS` for the scope_id match so a NULL scope_id compares
// correctly (global stores '__global__', but non-global combos may be null).
function replaceScopeWithSingleProxy(
  db: ReturnType<typeof getDbInstance>,
  normalizedScope: string,
  normalizedScopeId: string | null,
  proxyId: string,
  now: string
) {
  db.prepare("DELETE FROM proxy_assignments WHERE scope = ? AND scope_id IS ?").run(
    normalizedScope,
    normalizedScopeId
  );
  db.prepare(
    `INSERT INTO proxy_assignments (proxy_id, scope, scope_id, position, created_at, updated_at)
     VALUES (?, ?, ?, 0, ?, ?)`
  ).run(proxyId, normalizedScope, normalizedScopeId, now, now);
}

function getAssignmentRow(
  db: ReturnType<typeof getDbInstance>,
  scope: string,
  scopeId?: string | null
) {
  const normalizedScope = normalizeScope(scope);
  const normalizedScopeId = normalizeAssignmentScopeId(normalizedScope, scopeId);
  const row = db
    .prepare(
      "SELECT id, proxy_id, scope, scope_id, position, created_at, updated_at FROM proxy_assignments WHERE scope = ? AND scope_id IS ?"
    )
    .get(normalizedScope, normalizedScopeId);
  return row ? mapAssignmentRow(row) : null;
}

interface CountResult {
  cnt: number;
}

export async function listProxies(options?: {
  includeSecrets?: boolean;
  limit?: number;
  offset?: number;
}) {
  const includeSecrets = options?.includeSecrets === true;
  const limit = options?.limit;
  const offset = options?.offset ?? 0;
  const db = getDbInstance();
  let sql =
    "SELECT id, name, type, host, port, username, password, region, notes, status, source, family, subscription_id, rotating_egress, created_at, updated_at FROM proxy_registry ORDER BY datetime(updated_at) DESC, name ASC";
  const params: unknown[] = [];
  if (limit !== undefined) {
    sql += " LIMIT ? OFFSET ?";
    params.push(limit, offset);
  }
  const rows = db.prepare(sql).all(...params) as unknown[];
  const total = (db.prepare("SELECT count(*) as cnt FROM proxy_registry").get() as CountResult).cnt;
  const proxies = rows.map(mapProxyRow);
  return { items: includeSecrets ? proxies : proxies.map(redactProxySecrets), total };
}

export async function getProxyById(id: string, options?: { includeSecrets?: boolean }) {
  const db = getDbInstance();
  return getProxyRowById(db, id, options);
}

function getProxyRowById(
  db: ReturnType<typeof getDbInstance>,
  id: string,
  options?: { includeSecrets?: boolean }
) {
  const includeSecrets = options?.includeSecrets === true;
  const row = db
    .prepare(
      "SELECT id, name, type, host, port, username, password, region, notes, status, source, family, subscription_id, rotating_egress, created_at, updated_at FROM proxy_registry WHERE id = ?"
    )
    .get(id);
  if (!row) return null;
  const proxy = mapProxyRow(row);
  return includeSecrets ? proxy : redactProxySecrets(proxy);
}

function getProxyRowByIdOrThrow(
  db: ReturnType<typeof getDbInstance>,
  id: string,
  options?: { includeSecrets?: boolean }
) {
  const proxy = getProxyRowById(db, id, options);
  if (!proxy) {
    throw new Error(`Failed to read proxy after mutation: ${id}`);
  }
  return proxy;
}

export async function createProxy(payload: ProxyPayload) {
  const db = getDbInstance();
  const id = randomUUID();
  const now = new Date().toISOString();

  insertProxyRow(db, id, payload, now);

  backupDbFile("pre-write");
  bumpProxyRegistryGeneration();
  return getProxyById(id, { includeSecrets: false });
}

function buildUpsertProxyUpdateChanges(payload: UpsertProxyPayload): Partial<ProxyPayload> {
  const { status, type, ...rest } = payload;
  const changes: Partial<ProxyPayload> = { ...rest };
  if (type !== undefined) changes.type = type;
  if (isProxyRegistryStatus(status)) changes.status = status;
  return changes;
}

/**
 * Upsert a proxy by its identity tuple (host+port+username).
 * If a proxy with the same host, port, and username already exists, update it.
 * Otherwise, create a new one. Used by the bulk import feature.
 *
 * #7594: host+port alone is NOT a stable identity. Rotating residential/gateway
 * proxies route every credential through one shared host:port, so keying only on
 * host+port collapsed distinct-credential imports onto the first existing row
 * (the same entry got "updated" N times instead of N entries being created).
 *
 * #7703: password is mutable and must not be part of the identity key. Including
 * it caused password-only credential rotations to create duplicate entries.
 *
 * On an existing row the status is written only when the payload carries a valid one,
 * so a write that omits it never revives a proxy the operator or auto-disable turned off.
 * Likewise an omitted type keeps the stored one; only a new row defaults to "http".
 *
 * `claimOwnership: false` is reserved for subscription sync: a matched row whose
 * subscription_id differs from the payload's (manual rows included), or whose source
 * differs from the payload's (a manual row attached to the subscription by id), is not
 * written at all and the call returns `action: "skipped"`. The sync always sends its subscriptionId:
 * a caller that omits it would find manual rows (null === null) counted as owned.
 */
export async function upsertProxy(
  payload: UpsertProxyPayload
): Promise<{ proxy: ProxyRegistryRecord | null; action: "created" | "updated" }>;
export async function upsertProxy(
  payload: UpsertProxyPayload,
  options: { claimOwnership?: boolean }
): Promise<{ proxy: ProxyRegistryRecord | null; action: "created" | "updated" | "skipped" }>;
export async function upsertProxy(
  payload: UpsertProxyPayload,
  options: { claimOwnership?: boolean } = {}
): Promise<{ proxy: ProxyRegistryRecord | null; action: "created" | "updated" | "skipped" }> {
  const db = getDbInstance();
  const host = (payload.host || "").trim();
  const port = Number(payload.port);
  const username = (payload.username || "").trim();

  const existing = db
    .prepare(
      "SELECT id, subscription_id, source FROM proxy_registry WHERE host = ? AND port = ? AND username = ? LIMIT 1"
    )
    .get(host, port, username) as
    { id?: string; subscription_id?: string | null; source?: string | null } | undefined;

  if (existing?.id) {
    const claimOwnership = options.claimOwnership ?? true;
    const ownerChanged = (existing.subscription_id ?? null) !== (payload.subscriptionId ?? null);
    // A manual row attached to the subscription by id shares its owner but not its
    // source: the sync must not rewrite it into a synced row (which a later feed
    // omission would then delete).
    const sourceChanged =
      payload.source !== undefined && (existing.source ?? "manual") !== payload.source;
    if (!claimOwnership && (ownerChanged || sourceChanged)) {
      return { proxy: null, action: "skipped" };
    }
    const changes = buildUpsertProxyUpdateChanges(payload);
    // Sync and import paths delegate here with an already-proven subscription
    // (sync checks the subscription once up front; import payloads never carry
    // one), so the existence check is skipped on this path. Route updates go
    // through updateProxy directly and keep the check.
    const updated = await updateProxy(existing.id, changes, {
      skipSubscriptionCheck: true,
    });
    return { proxy: updated, action: "updated" };
  }

  const resolvedType = payload.type ?? "http";
  const created = await createProxy({
    ...payload,
    type: resolvedType,
    notes: preparePublicProxyNotes({ type: resolvedType, notes: payload.notes }),
  });
  return { proxy: created, action: "created" };
}

export async function updateProxy(
  id: string,
  payload: Partial<ProxyPayload>,
  options?: { skipSubscriptionCheck?: boolean }
) {
  // No status filtering here: callers own the status they send. Writes that must
  // preserve the stored status filter it in upsertProxy before calling this.
  const db = getDbInstance();
  // Read and merge in the same transaction so a concurrent relay promotion
  // cannot be lost to a metadata write based on an older credential.
  const updated = db.transaction(() => {
    const existing = getProxyRowById(db, id, { includeSecrets: true });
    if (!existing) return false;
    if (
      !options?.skipSubscriptionCheck &&
      payload.subscriptionId !== undefined &&
      payload.subscriptionId !== null
    ) {
      assertSubscriptionExists(db, payload.subscriptionId);
    }
    updateProxyRow(db, id, existing, payload, new Date().toISOString());
    return true;
  })();
  if (!updated) return null;

  backupDbFile("pre-write");
  bumpProxyRegistryGeneration();
  return getProxyById(id, { includeSecrets: false });
}

export async function createProxyAndAssign(
  payload: ProxyPayload,
  assignment: ProxyAssignmentPayload
): Promise<ProxyMutationResult> {
  const db = getDbInstance();
  const id = randomUUID();
  const now = new Date().toISOString();

  const tx = db.transaction((): ProxyTransactionResult => {
    insertProxyRow(db, id, payload, now);
    upsertAssignmentRow(db, assignment, id, now);
    const legacyClearStatus = clearLegacyProxyForAssignment(db, assignment);
    return {
      legacyClearStatus,
      proxy: getProxyRowByIdOrThrow(db, id, { includeSecrets: false }),
      assignment: getAssignmentRow(db, assignment.scope, assignment.scopeId),
    };
  });
  const result = tx();

  backupDbFile("pre-write");
  bumpProxyRegistryGeneration();
  if (result.legacyClearStatus === "cleared") {
    bumpProxyConfigGeneration();
  }
  return {
    proxy: result.proxy,
    assignment: result.assignment,
  };
}

export async function updateProxyAndAssign(
  id: string,
  payload: Partial<ProxyPayload>,
  assignment: ProxyAssignmentPayload
): Promise<ProxyMutationResult | null> {
  const db = getDbInstance();
  const now = new Date().toISOString();

  if (payload.subscriptionId !== undefined && payload.subscriptionId !== null) {
    assertSubscriptionExists(db, payload.subscriptionId);
  }

  const tx = db.transaction((): ProxyTransactionResult | null => {
    const existing = getProxyRowById(db, id, { includeSecrets: true });
    if (!existing) return null;

    updateProxyRow(db, id, existing, payload, now);
    upsertAssignmentRow(db, assignment, id, now);
    const legacyClearStatus = clearLegacyProxyForAssignment(db, assignment);
    return {
      legacyClearStatus,
      proxy: getProxyRowByIdOrThrow(db, id, { includeSecrets: false }),
      assignment: getAssignmentRow(db, assignment.scope, assignment.scopeId),
    };
  });
  const result = tx();
  if (!result) return null;

  backupDbFile("pre-write");
  bumpProxyRegistryGeneration();
  if (result.legacyClearStatus === "cleared") {
    bumpProxyConfigGeneration();
  }
  return {
    proxy: result.proxy,
    assignment: result.assignment,
  };
}

export async function getProxyAssignments(filters?: { proxyId?: string; scope?: string }) {
  try {
    const db = getDbInstance();

    if (filters?.proxyId) {
      return db
        .prepare(
          "SELECT id, proxy_id, scope, scope_id, position, created_at, updated_at FROM proxy_assignments WHERE proxy_id = ? ORDER BY scope, scope_id"
        )
        .all(filters.proxyId)
        .map(mapAssignmentRow);
    }

    if (filters?.scope) {
      return db
        .prepare(
          "SELECT id, proxy_id, scope, scope_id, position, created_at, updated_at FROM proxy_assignments WHERE scope = ? ORDER BY scope_id"
        )
        .all(normalizeScope(filters.scope))
        .map(mapAssignmentRow);
    }

    return db
      .prepare(
        "SELECT id, proxy_id, scope, scope_id, position, created_at, updated_at FROM proxy_assignments ORDER BY scope, scope_id"
      )
      .all()
      .map(mapAssignmentRow);
  } catch (error: unknown) {
    // Fix #1706: Gracefully handle missing proxy_assignments table on fresh
    // Electron installs where migration 004 hasn't run yet.
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.includes("no such table")) return [];
    throw error;
  }
}

/** The proxy of an API key is a column of the key, not an assignment row. */
export function getApiKeyIdsUsingProxy(proxyId: string): string[] {
  const db = getDbInstance();
  ensureApiKeyFallbackColumns(db);
  const rows = db
    .prepare("SELECT id FROM api_keys WHERE proxy_id = ? ORDER BY rowid")
    .all(proxyId) as Array<{ id: string }>;
  return rows.map((row) => row.id);
}

export async function getProxyWhereUsed(proxyId: string) {
  const db = getDbInstance();
  const rows = db
    .prepare(
      "SELECT id, proxy_id, scope, scope_id, position, created_at, updated_at FROM proxy_assignments WHERE proxy_id = ? ORDER BY scope, scope_id"
    )
    .all(proxyId)
    .map(mapAssignmentRow);

  const connectionRows = db
    .prepare("SELECT id, provider, provider_specific_data FROM provider_connections ORDER BY rowid")
    .all() as Array<{
    id?: string;
    provider?: string;
    provider_specific_data?: string | null;
  }>;
  const accountReferences: Array<{
    connectionId: string;
    provider: string;
    accountCount: number;
  }> = [];
  let accountReferenceCount = 0;
  for (const connection of connectionRows) {
    if (typeof connection.id !== "string" || typeof connection.provider !== "string") continue;
    let providerSpecificData: unknown;
    try {
      providerSpecificData = connection.provider_specific_data
        ? JSON.parse(connection.provider_specific_data)
        : null;
    } catch {
      continue;
    }
    if (!providerSpecificData || typeof providerSpecificData !== "object") continue;
    const accountProxies = (providerSpecificData as { accountProxies?: unknown }).accountProxies;
    if (!Array.isArray(accountProxies)) continue;
    const accountCount = accountProxies.filter(
      (entry) =>
        !!entry && typeof entry === "object" && (entry as { proxyId?: unknown }).proxyId === proxyId
    ).length;
    if (accountCount === 0) continue;
    accountReferenceCount += accountCount;
    accountReferences.push({
      connectionId: connection.id,
      provider: connection.provider,
      accountCount,
    });
  }

  const apiKeyIds = getApiKeyIdsUsingProxy(proxyId);

  return {
    count: rows.length + accountReferenceCount + apiKeyIds.length,
    assignmentCount: rows.length,
    assignments: rows,
    accountReferenceCount,
    accountReferences,
    apiKeyIds,
  };
}

export async function assignProxyToScope(
  scope: string,
  scopeId: string | null,
  proxyId: string | null
): Promise<ProxyAssignmentRecord | null> {
  const normalizedScope = normalizeScope(scope);
  const normalizedScopeId = normalizeAssignmentScopeId(normalizedScope, scopeId);
  // Contract: scope already normalized above — the raw-scope guard applies to it directly.
  if (isScopeIdMissing(normalizedScope, normalizedScopeId)) {
    throw new Error("scopeId is required for non-global proxy assignments");
  }
  const db = getDbInstance();

  if (!proxyId) {
    db.prepare("DELETE FROM proxy_assignments WHERE scope = ? AND scope_id IS ?").run(
      normalizedScope,
      normalizedScopeId
    );
    clearRotationState(db, normalizedScope, normalizedScopeId);
    backupDbFile("pre-write");
    bumpProxyRegistryGeneration();
    return null;
  }

  const proxy = await getProxyById(proxyId, { includeSecrets: true });
  if (!proxy) {
    const err = new Error(`Proxy not found: ${proxyId}`) as Error & { status?: number };
    err.status = 404;
    throw err;
  }

  const now = new Date().toISOString();
  // Replace semantics (#6365): a plain assignProxyToScope always yields a
  // 1-element pool. Reset any round-robin cursor so the fresh single assignment
  // starts clean. Multi-proxy pools are built via addProxyToScopePool().
  replaceScopeWithSingleProxy(db, normalizedScope, normalizedScopeId, proxyId, now);
  resetRotationCursor(db, normalizedScope, normalizedScopeId);

  backupDbFile("pre-write");
  bumpProxyRegistryGeneration();

  return getAssignmentRow(db, normalizedScope, normalizedScopeId);
}

// ──────────────── Proxy Pools & Rotation (#6365) ────────────────
// Pure rotation helpers (cursor math, strategy normalization, alive-pool
// resolution) live in ./proxies/rotation.ts — imported above, re-exported below.

/**
 * Add a proxy to a scope's rotation POOL (#6365). Idempotent per
 * (scope, scope_id, proxy_id): re-adding the same proxy is a no-op. New members
 * are appended after the current highest `position` so round-robin order is stable.
 */
export async function addProxyToScopePool(
  scope: string,
  scopeId: string | null,
  proxyId: string
): Promise<ProxyAssignmentRecord | null> {
  const normalizedScope = normalizeScope(scope);
  const normalizedScopeId = normalizeAssignmentScopeId(normalizedScope, scopeId);
  // Contract: normalizedScope is already normalized — the raw-scope guard applies to it directly.
  if (isScopeIdMissing(normalizedScope, normalizedScopeId)) {
    throw new Error("scopeId is required for non-global proxy assignments");
  }

  const db = getDbInstance();
  const proxy = await getProxyById(proxyId, { includeSecrets: true });
  if (!proxy) {
    const err = new Error(`Proxy not found: ${proxyId}`) as Error & { status?: number };
    err.status = 404;
    throw err;
  }

  const existing = db
    .prepare(
      "SELECT id FROM proxy_assignments WHERE scope = ? AND scope_id IS ? AND proxy_id = ? LIMIT 1"
    )
    .get(normalizedScope, normalizedScopeId, proxyId);

  if (!existing) {
    const now = new Date().toISOString();
    const maxRow = db
      .prepare(
        "SELECT MAX(position) AS maxPos FROM proxy_assignments WHERE scope = ? AND scope_id IS ?"
      )
      .get(normalizedScope, normalizedScopeId) as { maxPos?: number | null } | undefined;
    const nextPosition = maxRow && typeof maxRow.maxPos === "number" ? maxRow.maxPos + 1 : 0;
    db.prepare(
      `INSERT INTO proxy_assignments (proxy_id, scope, scope_id, position, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(proxyId, normalizedScope, normalizedScopeId, nextPosition, now, now);

    backupDbFile("pre-write");
    bumpProxyRegistryGeneration();
  }

  const row = db
    .prepare(
      "SELECT id, proxy_id, scope, scope_id, position, created_at, updated_at FROM proxy_assignments WHERE scope = ? AND scope_id IS ? AND proxy_id = ? LIMIT 1"
    )
    .get(normalizedScope, normalizedScopeId, proxyId);
  return row ? mapAssignmentRow(row) : null;
}

// addProxiesToScopePool moved to ./proxySubscriptions.ts to keep this file under
// the frozen size cap; re-exported below for existing callers.

/**
 * Remove one proxy from a scope's pool (#6365). Returns true if a row was deleted.
 * Leaves other pool members (and the rotation cursor) intact.
 */
export async function removeProxyFromScopePool(
  scope: string,
  scopeId: string | null,
  proxyId: string
): Promise<boolean> {
  const normalizedScope = normalizeScope(scope);
  const normalizedScopeId = normalizeAssignmentScopeId(normalizedScope, scopeId);
  const db = getDbInstance();
  const result = db
    .prepare("DELETE FROM proxy_assignments WHERE scope = ? AND scope_id IS ? AND proxy_id = ?")
    .run(normalizedScope, normalizedScopeId, proxyId);
  if (result.changes > 0) {
    backupDbFile("pre-write");
    bumpProxyRegistryGeneration();
  }
  return result.changes > 0;
}

/**
 * Set the rotation strategy for a scope's pool (#6365). Unknown values fall back
 * to the default (`round-robin`). Preserves the existing cursor so switching to
 * and back from `random` does not reset round-robin fairness.
 */
export async function setScopeRotationStrategy(
  scope: string,
  scopeId: string | null,
  strategy: ProxyRotationStrategy | string,
  options?: { stickyWindowMinutes?: number }
): Promise<ProxyRotationStrategy> {
  const normalizedScope = normalizeScope(scope);
  const rotationScopeId = normalizeRotationScopeId(normalizedScope, scopeId);
  const normalizedStrategy = normalizeRotationStrategy(strategy);
  const now = new Date().toISOString();
  const db = getDbInstance();

  const stickyWindow =
    options?.stickyWindowMinutes !== undefined && Number.isFinite(options.stickyWindowMinutes)
      ? Math.max(1, Math.floor(options.stickyWindowMinutes))
      : null;

  if (stickyWindow !== null) {
    db.prepare(
      `INSERT INTO proxy_scope_rotation (scope, scope_id, strategy, sticky_window_minutes, updated_at)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(scope, scope_id)
       DO UPDATE SET strategy = excluded.strategy, sticky_window_minutes = excluded.sticky_window_minutes, updated_at = excluded.updated_at`
    ).run(normalizedScope, rotationScopeId, normalizedStrategy, stickyWindow, now);
  } else {
    db.prepare(
      `INSERT INTO proxy_scope_rotation (scope, scope_id, strategy, updated_at)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(scope, scope_id)
       DO UPDATE SET strategy = excluded.strategy, updated_at = excluded.updated_at`
    ).run(normalizedScope, rotationScopeId, normalizedStrategy, now);
  }

  bumpProxyRegistryGeneration();
  return normalizedStrategy;
}

export async function deleteProxyById(id: string, options?: { force?: boolean; abandonPending?: boolean }) {
  const force = options?.force === true;
  const db = getDbInstance();
  const usage = await getProxyWhereUsed(id);

  if (!force && usage.count > 0) {
    const err = new Error(
      "Proxy is still in use. Remove assignments or account references first, or use force=true. API keys that use this proxy count too."
    ) as Error & {
      status?: number;
      code?: string;
      details?: unknown;
    };
    err.status = 409;
    err.code = "proxy_in_use";
    err.details = usage;
    throw err;
  }

  const result = db.transaction(() => {
    const pending = db
      .prepare("SELECT lease_until FROM proxy_relay_deployments WHERE proxy_id=? AND operation_id IS NOT NULL")
      .get(id) as { lease_until: number } | undefined;
    if (pending) {
      const active = pending.lease_until > Date.now();
      if (!options?.abandonPending || active) {
        throw Object.assign(new Error(active
          ? "A relay deployment is still active. Wait before retrying deletion."
          : "Resume the pending deployment or explicitly abandon it before deleting this relay."), {
          status: 409,
          code: "relay_deployment_pending",
          details: { code: "relay_deployment_pending", active },
        });
      }
      // Explicit operator acknowledgement: local deletion only. Do not contact
      // Cloudflare; the Worker may still exist with the pending credential.
      db.prepare("DELETE FROM proxy_relay_deployments WHERE proxy_id=? AND operation_id IS NOT NULL").run(id);
    }
    if (force && usage.count > 0) {
      // Account proxyId references intentionally remain as unresolved required bindings.
      // Only an explicit account edit may unbind them; clearing them here would make
      // the next request silently fall back to direct egress.
      db.prepare("DELETE FROM proxy_assignments WHERE proxy_id = ?").run(id);
    }
    // Some SQLite connections run without foreign key cascades. Release
    // the completed Worker identity in the same transaction as its proxy.
    db.prepare("DELETE FROM proxy_relay_deployments WHERE proxy_id=? AND operation_id IS NULL").run(
      id
    );
    return db.prepare("DELETE FROM proxy_registry WHERE id = ?").run(id);
  })();
  backupDbFile("pre-write");
  bumpProxyRegistryGeneration();
  return result.changes > 0;
}

export async function migrateLegacyProxyConfigToRegistry(options?: { force?: boolean }) {
  const force = options?.force === true;
  const db = getDbInstance();

  const existingCountRow = db.prepare("SELECT COUNT(*) AS cnt FROM proxy_registry").get() as
    { cnt?: number } | undefined;
  const existingCount = Number(existingCountRow?.cnt || 0);
  if (!force && existingCount > 0) {
    return { migrated: 0, skipped: true, reason: "registry_not_empty" as const };
  }

  const rows = db
    .prepare("SELECT key, value FROM key_value WHERE namespace = 'proxyConfig'")
    .all() as Array<{ key?: string; value?: string }>;

  const raw: LegacyProxyConfig = {};
  for (const row of rows) {
    if (!row?.key || typeof row.value !== "string") continue;
    try {
      raw[row.key as keyof LegacyProxyConfig] = JSON.parse(row.value);
    } catch {
      // ignore malformed legacy entry
    }
  }

  let migrated = 0;

  if (raw.global) {
    const payload = coerceProxyPayload(raw.global, "Legacy Global Proxy");
    if (payload) {
      const created = await createProxy(payload);
      if (created?.id) {
        await assignProxyToScope("global", null, created.id);
        migrated++;
      }
    }
  }

  for (const [providerId, proxyValue] of Object.entries(raw.providers || {})) {
    const payload = coerceProxyPayload(proxyValue, `Legacy Provider Proxy (${providerId})`);
    if (!payload) continue;
    const created = await createProxy(payload);
    if (created?.id) {
      await assignProxyToScope("provider", providerId, created.id);
      migrated++;
    }
  }

  for (const [comboId, proxyValue] of Object.entries(raw.combos || {})) {
    const payload = coerceProxyPayload(proxyValue, `Legacy Combo Proxy (${comboId})`);
    if (!payload) continue;
    const created = await createProxy(payload);
    if (created?.id) {
      await assignProxyToScope("combo", comboId, created.id);
      migrated++;
    }
  }

  for (const [connectionId, proxyValue] of Object.entries(raw.keys || {})) {
    const payload = coerceProxyPayload(proxyValue, `Legacy Account Proxy (${connectionId})`);
    if (!payload) continue;
    const created = await createProxy(payload);
    if (created?.id) {
      await assignProxyToScope("account", connectionId, created.id);
      migrated++;
    }
  }

  return { migrated, skipped: false as const };
}

/**
 * Upstream failure spread grouped by provider, read from the proxy log. One row
 * per provider with real (non connection-test) requests since `since`, and per
 * exit (distinct proxy host + port) the attempts and 5xx counts behind that
 * provider. Providers with a null or blank name are excluded: they can never
 * own a regime line. Only numbers leave this function.
 */
export type ProviderUpstreamExit = { exit: string; attempts: number; serverErrors: number };

export type ProviderUpstreamRow = {
  provider: string;
  attempts: number;
  measured: number;
  serverErrors: number;
  exits: ProviderUpstreamExit[];
};

export function getProviderUpstreamSummary(since: string): ProviderUpstreamRow[] {
  const db = getDbInstance();
  const rows = db
    .prepare(
      `SELECT
         provider,
         proxy_host AS exit_host,
         proxy_port AS exit_port,
         COUNT(*) AS attempts,
         SUM(CASE WHEN upstream_status IS NOT NULL THEN 1 ELSE 0 END) AS measured,
         SUM(CASE WHEN upstream_status >= 500 AND upstream_status < 600 THEN 1 ELSE 0 END) AS server_errors
       FROM proxy_logs
       WHERE timestamp >= ?
         AND provider IS NOT NULL AND TRIM(provider) <> ''
         AND (target_url NOT LIKE '%/connection-test' OR target_url IS NULL)
       GROUP BY provider, exit_host, exit_port`
    )
    .all(since) as Array<{
    provider: string;
    exit_host: string | null;
    exit_port: number | null;
    attempts: number;
    measured: number;
    server_errors: number;
  }>;

  const byProvider = new Map<string, ProviderUpstreamRow>();
  for (const row of rows) {
    const provider = row.provider;
    let entry = byProvider.get(provider);
    if (!entry) {
      entry = { provider, attempts: 0, measured: 0, serverErrors: 0, exits: [] };
      byProvider.set(provider, entry);
    }
    const attempts = Number(row.attempts || 0);
    const measured = Number(row.measured || 0);
    const serverErrors = Number(row.server_errors || 0);
    entry.attempts += attempts;
    entry.measured += measured;
    entry.serverErrors += serverErrors;
    entry.exits.push({
      exit: `${row.exit_host ?? "?"}:${row.exit_port ?? "?"}`,
      attempts,
      serverErrors,
    });
  }
  return [...byProvider.values()].sort((a, b) => a.provider.localeCompare(b.provider));
}

export async function getProxyHealthStats(options?: { hours?: number }) {
  const db = getDbInstance();
  const hours = Math.max(1, Math.min(24 * 30, Number(options?.hours || 24)));
  const sinceIso = new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();

  const rows = db
    .prepare(
      `SELECT
         p.id as proxy_id,
         p.name as proxy_name,
         p.type as proxy_type,
         p.host as proxy_host,
         p.port as proxy_port,
         p.status as proxy_status,
         COUNT(l.id) as total_requests,
         SUM(CASE WHEN l.status = 'success' THEN 1 ELSE 0 END) as success_count,
         SUM(CASE WHEN l.status = 'error' THEN 1 ELSE 0 END) as error_count,
         SUM(CASE WHEN l.status = 'timeout' THEN 1 ELSE 0 END) as timeout_count,
         SUM(CASE WHEN l.id IS NOT NULL AND l.target_url LIKE '%/connection-test' THEN 1 ELSE 0 END) as connection_tests,
         SUM(CASE WHEN l.id IS NOT NULL AND l.target_url LIKE '%/connection-test' AND l.status = 'success' THEN 1 ELSE 0 END) as connection_test_success,
         SUM(CASE WHEN l.id IS NOT NULL AND (l.target_url NOT LIKE '%/connection-test' OR l.target_url IS NULL) THEN 1 ELSE 0 END) as real_requests,
         SUM(CASE WHEN l.id IS NOT NULL AND (l.target_url NOT LIKE '%/connection-test' OR l.target_url IS NULL) AND l.upstream_status IS NOT NULL THEN 1 ELSE 0 END) as measured_requests,
         SUM(CASE WHEN l.id IS NOT NULL AND (l.target_url NOT LIKE '%/connection-test' OR l.target_url IS NULL) AND (l.upstream_status IS NOT NULL OR l.status = 'success') THEN 1 ELSE 0 END) as transport_ok,
         SUM(CASE WHEN l.id IS NOT NULL AND (l.target_url NOT LIKE '%/connection-test' OR l.target_url IS NULL) AND l.status IN ('error', 'timeout') AND l.upstream_status IS NULL AND NOT (COALESCE(l.attempt_issue, '') = 'abandoned' AND COALESCE(l.error, '') LIKE 'OpencodeHeadersWaitTimeout:%') AND NOT (l.attempt_issue IS NOT NULL AND COALESCE(l.error, '') LIKE '%Request aborted%') THEN 1 ELSE 0 END) as transport_failures,
         SUM(CASE WHEN l.id IS NOT NULL AND (l.target_url NOT LIKE '%/connection-test' OR l.target_url IS NULL) AND l.status IN ('error', 'timeout') AND l.upstream_status IS NULL AND COALESCE(l.attempt_issue, '') = 'abandoned' AND COALESCE(l.error, '') LIKE 'OpencodeHeadersWaitTimeout:%' THEN 1 ELSE 0 END) as slow_abandoned,
         SUM(CASE WHEN l.id IS NOT NULL AND (l.target_url NOT LIKE '%/connection-test' OR l.target_url IS NULL) AND l.status IN ('error', 'timeout') AND l.upstream_status IS NULL AND l.attempt_issue IS NOT NULL AND COALESCE(l.error, '') LIKE '%Request aborted%' THEN 1 ELSE 0 END) as client_aborted,
         SUM(CASE WHEN l.id IS NOT NULL AND (l.target_url NOT LIKE '%/connection-test' OR l.target_url IS NULL) AND l.upstream_status >= 400 AND l.upstream_status < 500 THEN 1 ELSE 0 END) as upstream_4xx,
         SUM(CASE WHEN l.id IS NOT NULL AND (l.target_url NOT LIKE '%/connection-test' OR l.target_url IS NULL) AND l.upstream_status >= 500 AND l.upstream_status < 600 THEN 1 ELSE 0 END) as upstream_5xx,
         AVG(CASE WHEN l.latency_ms IS NOT NULL THEN l.latency_ms END) as avg_latency_ms,
         MAX(l.timestamp) as last_seen_at
       FROM proxy_registry p
       LEFT JOIN proxy_logs l
         ON l.proxy_host = p.host
        AND l.proxy_type = p.type
        AND l.proxy_port = p.port
        AND l.timestamp >= ?
       GROUP BY p.id, p.name, p.type, p.host, p.port
       ORDER BY p.name ASC`
    )
    .all(sinceIso) as Array<Record<string, unknown>>;

  return rows.map((row) => {
    const total = Number(row.total_requests || 0);
    const success = Number(row.success_count || 0);
    const error = Number(row.error_count || 0);
    const timeout = Number(row.timeout_count || 0);
    const successRate = total > 0 ? Math.round((success / total) * 10000) / 100 : null;
    const realRequests = Number(row.real_requests || 0);
    const transportOk = Number(row.transport_ok || 0);
    const transportFailures = Number(row.transport_failures || 0);
    const slowAbandoned = Number(row.slow_abandoned || 0);
    const clientAborted = Number(row.client_aborted || 0);
    const measuredRequests = Number(row.measured_requests || 0);
    const transportRate =
      !measuredRequests || transportOk + transportFailures === 0
        ? null
        : Math.round((transportOk / (transportOk + transportFailures)) * 10000) / 100;

    return {
      proxyId: String(row.proxy_id || ""),
      name: String(row.proxy_name || ""),
      type: String(row.proxy_type || "http"),
      host: String(row.proxy_host || ""),
      port: Number(row.proxy_port || 0),
      status: String(row.proxy_status || "active"),
      totalRequests: total,
      successCount: success,
      errorCount: error,
      timeoutCount: timeout,
      successRate,
      connectionTests: Number(row.connection_tests || 0),
      connectionTestSuccess: Number(row.connection_test_success || 0),
      realRequests,
      measuredRequests,
      measured: measuredRequests > 0,
      transportOk,
      transportFailures,
      slowAbandoned,
      clientAborted,
      transportRate,
      upstream4xx: Number(row.upstream_4xx || 0),
      upstream5xx: Number(row.upstream_5xx || 0),
      avgLatencyMs:
        row.avg_latency_ms === null || row.avg_latency_ms === undefined
          ? null
          : Math.round(Number(row.avg_latency_ms)),
      lastSeenAt: row.last_seen_at ? String(row.last_seen_at) : null,
    };
  });
}

export async function bulkAssignProxyToScope(
  scope: string,
  scopeIds: string[],
  proxyId: string | null
): Promise<{ updated: number; failed: Array<{ scopeId: string; reason: string }> }> {
  const uniqueScopeIds = [
    ...new Set((scopeIds || []).map((id) => String(id).trim()).filter(Boolean)),
  ];
  const failed: Array<{ scopeId: string; reason: string }> = [];
  let updated = 0;

  if (scope === "global") {
    await assignProxyToScope("global", null, proxyId);
    return { updated: 1, failed: [] };
  }

  for (const scopeId of uniqueScopeIds) {
    try {
      await assignProxyToScope(scope, scopeId, proxyId);
      updated++;
    } catch (error) {
      failed.push({
        scopeId,
        reason: error instanceof Error ? error.message : "Unknown error",
      });
    }
  }

  return { updated, failed };
}

type LegacyProxyRecord = {
  type?: string;
  host: string;
  port?: number;
  username?: string;
  password?: string;
};

/**
 * Read one legacy proxy level. `null` means the level is unset; a saved value
 * without a host is a misconfiguration, not an absent proxy, and throws so the
 * caller cannot connect direct behind the operator's back.
 */
function readLegacyProxyLevel(value: unknown, label: string): LegacyProxyRecord | null {
  // A legacy level may hold a URL string rather than a record (the shape executorProxy already
  // parses). Reading it here keeps a global proxy from shadowing the more specific one, and a
  // string that cannot be parsed stays an error instead of a silent direct connection.
  if (typeof value === "string") {
    if (!value.trim()) return null;
    const parsed = parseProxyUrl(value);
    const host = String(parsed.host ?? "").trim();
    if (!host) {
      throw new Error(`${label} has no host; fix or remove it instead of connecting directly`);
    }
    return {
      type: parsed.type ?? "http",
      host,
      port: parsed.port === undefined ? undefined : Number(parsed.port),
      username: parsed.username ?? undefined,
      password: parsed.password ?? undefined,
    };
  }
  if (!value || typeof value !== "object") return null;
  const record = value as {
    type?: string;
    host?: string;
    port?: number;
    username?: string;
    password?: string;
  };
  if (!String(record.host ?? "").trim()) {
    throw new Error(`${label} has no host; fix or remove it instead of connecting directly`);
  }
  return {
    type: record.type,
    host: String(record.host),
    port: record.port,
    username: record.username,
    password: record.password,
  };
}

/**
 * Resolve proxy for a provider (without connection ID).
 * Used during OAuth flow before connection is created.
 * Priority: provider-level → global → null
 */
export async function resolveProxyForProvider(providerId: string) {
  try {
    const db = getDbInstance();
    if (!isGlobalProxyEnabled(db)) return null;

    // Resolve by specificity across both storage backends. The GUI Custom tab
    // still writes provider/global proxies to the legacy config, while Saved
    // Proxy uses the registry. A registry-global fallback must not shadow a
    // more-specific legacy provider proxy (#2601).
    const registryProvider = await resolveProxyForScopeFromRegistry("provider", providerId);
    if (registryProvider?.proxy) return registryProvider.proxy;

    // Fallback: honor the legacy per-provider / global proxy config (set via
    // /api/settings/proxy?level=provider&id=...). The proxy registry only tracks
    // explicit assignments; without this fallback the OAuth token exchange and
    // token-refresh paths ignore a proxy configured the legacy way and connect
    // directly — which on a VPS trips Anthropic's IP rate limit (#2456).
    // resolveProxyForConnection already has this fallback; mirror it here.
    // Legacy level reader registered by settings.ts (see cacheInvalidation):
    // a static import would close proxies <-> settings.
    await ensureDbReadCacheLoaders();
    const getProxyForLevel = getDbReadCacheLoader("getProxyForLevel");
    if (!getProxyForLevel) throw new Error("DB read-cache loader not registered: getProxyForLevel");
    const legacyProvider = readLegacyProxyLevel(
      await getProxyForLevel("provider", providerId),
      `Provider proxy for "${providerId}"`
    );
    if (legacyProvider) return legacyProvider;

    const registryGlobal = await resolveProxyForScopeFromRegistry("global");
    if (registryGlobal?.proxy) return registryGlobal.proxy;

    const legacyGlobal = readLegacyProxyLevel(await getProxyForLevel("global"), "Global proxy");
    if (legacyGlobal) return legacyGlobal;

    return null;
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.includes("no such table")) return null;
    throw error;
  }
}
