import { createHash } from "node:crypto";
import {
  sanitizeProviderBillingStatus,
  type ProviderBillingStatus,
} from "@/shared/utils/providerBilling";
import {
  projectClaudeExtraUsageDisplay,
  type ClaudeExtraUsageDisplay,
} from "@/shared/utils/claudeExtraUsageDisplay";
import { normalizeBankedResetExpirations } from "@/shared/utils/bankedResetExpirations";
import { getDbInstance, isBuildPhase, isCloud } from "./core";
import { parseCodexPaidCredits, type CodexPaidCredits } from "@/lib/providers/codexPaidCredits";
import {
  withCodexConnectionWrite,
  StaleCodexOperationError,
  isCodexConnectionFenceCurrent,
  type CodexConnectionFence,
} from "./codexConnectionFences";
import { projectCodexQuotaDisplay } from "@/lib/providers/codexQuotaDisplay";
import { rowToCamel } from "./core";
import { decryptConnectionFields } from "./encryption";
import { codexAppServerQuotaBinding } from "@omniroute/open-sse/executors/codex/appServerTransport.ts";
import { bumpAvailabilityCacheVersion } from "./stateReset";

type JsonRecord = Record<string, unknown>;

interface StatementLike<TRow = unknown> {
  all: (...params: unknown[]) => TRow[];
  get: (...params: unknown[]) => TRow | undefined;
  run: (...params: unknown[]) => { changes?: number };
}

interface DbLike {
  prepare: <TRow = unknown>(sql: string) => StatementLike<TRow>;
  transaction: <T extends (...args: any[]) => unknown>(fn: T) => T;
}

interface KeyValueRow {
  key: string;
  value: string;
}

export interface ProviderLimitsCacheEntry {
  quotas: JsonRecord | null;
  modelQuotas?: JsonRecord;
  plan: unknown;
  message: string | null;
  fetchedAt: string;
  source?: string | null;
  bankedResetCredits?: number;
  resetCreditRedemptionPending?: true;
  resetCreditRedemptionAvailable?: boolean;
  /** Original OAuth fetch time when direct Codex windows are overlaid by inference telemetry. */
  oauthUsageFetchedAt?: string;
  bankedResetExpirations?: string[];
  paidCredits?: CodexPaidCredits;
  billing?: ProviderBillingStatus;
  quotaGroups?: Array<Record<string, unknown>>;
  limitReached?: boolean;
  sparkLimitReached?: boolean;
  rateLimitReachedType?: string;
  /** Cursor only: per-model tokens + Cursor-billed cost for the current cycle (display-only). */
  modelUsage?: Array<Record<string, unknown>>;
  extraUsage?: ClaudeExtraUsageDisplay;
}

const PROVIDER_LIMITS_CACHE_NAMESPACE = "providerLimitsCache";

interface CodexQuotaDisplayRow {
  id: string;
  quota_data: string | null;
}

// Exclude credentials and potentially large synced model catalogs even from the read result.
const CODEX_QUOTA_DISPLAY_SQL = `SELECT id,
  CASE WHEN json_valid(provider_specific_data) THEN json_object(
    'codexQuotaStateByScope', json_extract(provider_specific_data, '$.codexQuotaStateByScope'),
    'codexQuotaState', json_extract(provider_specific_data, '$.codexQuotaState')
  ) ELSE NULL END AS quota_data
  FROM provider_connections WHERE provider = 'codex'`;

function parseJson(raw: string): unknown {
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}

function toRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

function sanitizeCacheEntryForStorage(entry: ProviderLimitsCacheEntry): ProviderLimitsCacheEntry {
  const { billing: rawBilling, ...rest } = entry;
  const billing = sanitizeProviderBillingStatus(rawBilling);
  return billing ? { ...rest, billing } : rest;
}

function cachedResetCredits(record: JsonRecord): Partial<ProviderLimitsCacheEntry> {
  if (record.resetCreditRedemptionPending === true) return { resetCreditRedemptionPending: true };
  const bankedResetCredits = Number(record.bankedResetCredits);
  const bankedResetExpirations = normalizeBankedResetExpirations(record.bankedResetExpirations);
  return {
    ...(Number.isFinite(bankedResetCredits) ? { bankedResetCredits } : {}),
    ...(bankedResetExpirations ? { bankedResetExpirations } : {}),
  };
}

function normalizeOptionalCacheFields(record: JsonRecord): Partial<ProviderLimitsCacheEntry> {
  const paidCredits = parseCodexPaidCredits(record.paidCredits);
  const billing = sanitizeProviderBillingStatus(record.billing);
  const modelQuotas = toRecord(record.modelQuotas);
  return {
    ...(modelQuotas ? { modelQuotas } : {}),
    ...(typeof record.limitReached === "boolean" ? { limitReached: record.limitReached } : {}),
    ...(typeof record.sparkLimitReached === "boolean"
      ? { sparkLimitReached: record.sparkLimitReached }
      : {}),
    ...(typeof record.rateLimitReachedType === "string"
      ? { rateLimitReachedType: record.rateLimitReachedType }
      : {}),
    ...cachedResetCredits(record),
    ...(typeof record.resetCreditRedemptionAvailable === "boolean"
      ? { resetCreditRedemptionAvailable: record.resetCreditRedemptionAvailable }
      : {}),
    ...(typeof record.oauthUsageFetchedAt === "string"
      ? { oauthUsageFetchedAt: record.oauthUsageFetchedAt }
      : {}),
    ...(paidCredits ? { paidCredits } : {}),
    ...(billing ? { billing } : {}),
    ...(Array.isArray(record.quotaGroups)
      ? { quotaGroups: record.quotaGroups as Array<Record<string, unknown>> }
      : {}),
    ...(Array.isArray(record.modelUsage)
      ? { modelUsage: record.modelUsage as Array<Record<string, unknown>> }
      : {}),
    ...projectClaudeExtraUsageDisplay(record.extraUsage),
  };
}
function normalizeCacheEntry(value: unknown): ProviderLimitsCacheEntry | null {
  const record = toRecord(value);
  if (!record) return null;

  const fetchedAt =
    typeof record.fetchedAt === "string" && record.fetchedAt.trim() ? record.fetchedAt : null;
  if (!fetchedAt) return null;

  return {
    quotas: toRecord(record.quotas),
    ...normalizeOptionalCacheFields(record),
    plan: record.plan ?? null,
    message: typeof record.message === "string" ? record.message : null,
    fetchedAt,
    source: typeof record.source === "string" ? record.source : null,
  };
}

interface AppServerCacheIdentity {
  daemonBinding: string;
  accountKey?: string;
}

function readStoredObservation(db: DbLike, connectionId: string) {
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = ? AND key = ?")
    .get(PROVIDER_LIMITS_CACHE_NAMESPACE, connectionId) as KeyValueRow | undefined;
  const raw = row?.value ? toRecord(parseJson(row.value)) : null;
  const entry = normalizeCacheEntry(raw);
  if (!entry || !raw) return null;
  const identity = toRecord(raw.appServerIdentity);
  return { entry, identity };
}

function readStoredCache(db: DbLike, connectionId: string): ProviderLimitsCacheEntry | null {
  return readStoredObservation(db, connectionId)?.entry ?? null;
}

/** The persisted read time itself, before the Codex quota-state display projection. */
export function getStoredProviderLimitsFetchedAt(connectionId: string): string | null {
  if (isBuildPhase || isCloud) return null;
  return readStoredCache(getDbInstance() as unknown as DbLike, connectionId)?.fetchedAt ?? null;
}

function isAppServerCache(entry: ProviderLimitsCacheEntry | null | undefined): boolean {
  return typeof entry?.resetCreditRedemptionAvailable === "boolean";
}

export function getProviderLimitsCache(connectionId: string): ProviderLimitsCacheEntry | null {
  if (isBuildPhase || isCloud) return null;
  const db = getDbInstance() as unknown as DbLike;
  const cached = readStoredCache(db, connectionId);
  if (isAppServerCache(cached)) return cached;
  const connection = db.prepare(`${CODEX_QUOTA_DISPLAY_SQL} AND id = ?`).get(connectionId) as
    CodexQuotaDisplayRow | undefined;
  return connection
    ? projectCodexQuotaDisplay(cached, parseJson(connection.quota_data || "null"))
    : cached;
}

export function getAllProviderLimitsCache(): Record<string, ProviderLimitsCacheEntry> {
  if (isBuildPhase || isCloud) return {};
  const db = getDbInstance() as unknown as DbLike;
  const rows = db
    .prepare("SELECT key, value FROM key_value WHERE namespace = ?")
    .all(PROVIDER_LIMITS_CACHE_NAMESPACE) as KeyValueRow[];

  const result: Record<string, ProviderLimitsCacheEntry> = {};
  for (const row of rows) {
    const parsed = normalizeCacheEntry(parseJson(row.value));
    if (parsed) {
      result[row.key] = parsed;
    }
  }
  // Only quota metadata is read: no credential decryption, network calls or per-account writes.
  const observations = db.prepare(CODEX_QUOTA_DISPLAY_SQL).all() as CodexQuotaDisplayRow[];
  for (const observation of observations) {
    const cached = result[observation.id] ?? null;
    if (isAppServerCache(cached)) continue;
    const entry = projectCodexQuotaDisplay(cached, parseJson(observation.quota_data || "null"));
    if (entry) result[observation.id] = entry;
  }
  return result;
}

export const APP_SERVER_RESET_CACHE_SOURCE = "reset-credit";

function observedMoreRecently(previous: ProviderLimitsCacheEntry, next: ProviderLimitsCacheEntry) {
  const delta = Date.parse(previous.fetchedAt) - Date.parse(next.fetchedAt);
  return (
    delta > 0 ||
    (delta === 0 &&
      previous.source === APP_SERVER_RESET_CACHE_SOURCE &&
      next.source !== APP_SERVER_RESET_CACHE_SOURCE)
  );
}

function writeCacheObservation(
  db: DbLike,
  connectionId: string,
  entry: ProviderLimitsCacheEntry,
  identity?: AppServerCacheIdentity
) {
  db.prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)").run(
    PROVIDER_LIMITS_CACHE_NAMESPACE,
    connectionId,
    JSON.stringify(identity ? { ...entry, appServerIdentity: identity } : entry)
  );
  return entry;
}

function pendingBalance(entry: ProviderLimitsCacheEntry): ProviderLimitsCacheEntry {
  return {
    ...entry,
    source: APP_SERVER_RESET_CACHE_SOURCE,
    bankedResetCredits: undefined,
    bankedResetExpirations: undefined,
    resetCreditRedemptionAvailable: false,
    resetCreditRedemptionPending: true,
  };
}

function resolvePendingCacheObservation(
  previous: NonNullable<ReturnType<typeof readStoredObservation>>,
  entry: ProviderLimitsCacheEntry,
  identity?: AppServerCacheIdentity
): ProviderLimitsCacheEntry {
  if (!(Date.parse(entry.fetchedAt) > Date.parse(previous.entry.fetchedAt))) {
    return previous.entry;
  }
  if (!identity && !isAppServerCache(entry)) return entry.quotas ? entry : previous.entry;
  if (!identity?.accountKey) return previous.entry;
  if (identity.accountKey !== previous.identity?.accountKey) return entry;
  return typeof entry.bankedResetCredits === "number" ? entry : pendingBalance(entry);
}

function storeObservedCache(
  db: DbLike,
  connectionId: string,
  entry: ProviderLimitsCacheEntry,
  identity?: AppServerCacheIdentity
) {
  const previous = readStoredObservation(db, connectionId);
  if (previous && (isAppServerCache(entry) || isAppServerCache(previous.entry))) {
    if (observedMoreRecently(previous.entry, entry)) return previous.entry;
    if (previous.entry.resetCreditRedemptionPending) {
      const resolved = resolvePendingCacheObservation(previous, entry, identity);
      if (resolved === previous.entry) return resolved;
      return writeCacheObservation(db, connectionId, resolved, identity);
    }
  }
  return writeCacheObservation(db, connectionId, entry, identity);
}

function matchesAppServerBinding(db: DbLike, connectionId: string, expected?: string): boolean {
  if (expected === undefined) return true;
  const row = db
    .prepare("SELECT provider, provider_specific_data FROM provider_connections WHERE id = ?")
    .get(connectionId);
  const connection = row ? decryptConnectionFields(rowToCamel(row)) : null;
  return codexAppServerQuotaBinding(connection) === expected;
}

export function assertAppServerQuotaBindingCurrent(connectionId: string, expected?: string): void {
  if (expected === undefined) return;
  if (!matchesAppServerBinding(getDbInstance() as unknown as DbLike, connectionId, expected)) {
    throw new StaleCodexOperationError();
  }
}

export function setProviderLimitsCache(
  connectionId: string,
  entry: ProviderLimitsCacheEntry,
  appServerBinding?: string,
  appServerAccountKey?: string
): ProviderLimitsCacheEntry {
  const sanitized = sanitizeCacheEntryForStorage(entry);
  if (isBuildPhase || isCloud) return sanitized;
  const db = getDbInstance() as unknown as DbLike;
  const applied = withCodexConnectionWrite(connectionId, () =>
    matchesAppServerBinding(db, connectionId, appServerBinding)
      ? storeObservedCache(
          db,
          connectionId,
          sanitized,
          appServerBinding
            ? { daemonBinding: appServerBinding, accountKey: appServerAccountKey }
            : undefined
        )
      : null
  );
  if (!applied) throw new StaleCodexOperationError();
  bumpAvailabilityCacheVersion();
  return applied;
}

export function markAppServerResetCreditPending(
  connectionId: string,
  identity: AppServerCacheIdentity & { accountKey: string },
  selectionObservedAt: string,
  confirmedAt: string,
  partialReading?: ProviderLimitsCacheEntry
): ProviderLimitsCacheEntry | null {
  if (isBuildPhase || isCloud) return null;
  const db = getDbInstance() as unknown as DbLike;
  return withCodexConnectionWrite(connectionId, () => {
    if (!matchesAppServerBinding(db, connectionId, identity.daemonBinding)) return null;
    const previous = readStoredObservation(db, connectionId);
    const existing = previous?.entry;
    const existingIdentity = previous?.identity;
    const sameDaemon =
      !existingIdentity || existingIdentity.daemonBinding === identity.daemonBinding;
    const previousReading = sameDaemon && isAppServerCache(existing) ? existing : undefined;
    const pendingAt = partialReading?.fetchedAt ?? confirmedAt;
    if (
      previousReading &&
      keepBeforeMarkingPending(previousReading, existingIdentity, identity, {
        selectionObservedAt,
        confirmedAt,
        pendingAt,
      })
    ) {
      return previousReading;
    }

    const matchingReading =
      existingIdentity?.accountKey === identity.accountKey ? previousReading : undefined;
    const reading = latestPendingReading(matchingReading, partialReading, pendingAt);
    const stored = writeCacheObservation(db, connectionId, pendingBalance(reading), identity);
    bumpAvailabilityCacheVersion();
    return stored;
  });
}

function latestPendingReading(
  previous: ProviderLimitsCacheEntry | null | undefined,
  partial: ProviderLimitsCacheEntry | undefined,
  pendingAt: string
): ProviderLimitsCacheEntry {
  if (previous && Date.parse(previous.fetchedAt) > Date.parse(pendingAt)) return previous;
  return {
    quotas: null,
    plan: null,
    message: null,
    ...(partial ?? previous),
    fetchedAt: pendingAt,
  };
}

function keepBeforeMarkingPending(
  existing: ProviderLimitsCacheEntry,
  existingIdentity: JsonRecord | null | undefined,
  identity: AppServerCacheIdentity,
  times: { selectionObservedAt: string; confirmedAt: string; pendingAt: string }
): boolean {
  const observed = Date.parse(existing.fetchedAt);
  const existingAccount = existingIdentity?.accountKey;
  if (typeof existingAccount !== "string") return false;
  if (existingAccount !== identity.accountKey) {
    return observed > Date.parse(times.selectionObservedAt);
  }
  if (existing.resetCreditRedemptionPending) return observed > Date.parse(times.pendingAt);
  return (
    typeof existing.bankedResetCredits === "number" && observed > Date.parse(times.confirmedAt)
  );
}

function matchesEvrenQuotaKey(db: DbLike, connectionId: string, expected?: string): boolean {
  if (expected === undefined) return true;
  const row = db
    .prepare<{ api_key: string }>(
      "SELECT api_key FROM provider_connections WHERE id = ? AND provider = 'evren'"
    )
    .get(connectionId);
  if (!row) return false;
  const { apiKey } = decryptConnectionFields({ apiKey: row.api_key });
  return (
    typeof apiKey === "string" && createHash("sha256").update(apiKey).digest("hex") === expected
  );
}

export function setProviderLimitsCacheBatch(
  entries: Array<{
    connectionId: string;
    entry: ProviderLimitsCacheEntry;
    codexFence?: CodexConnectionFence | null;
    appServerBinding?: string;
    appServerAccountKey?: string;
    evrenQuotaKey?: string;
  }>,
  published?: Record<string, ProviderLimitsCacheEntry>
): number {
  if (isBuildPhase || isCloud || entries.length === 0) return 0;
  const db = getDbInstance() as unknown as DbLike;
  const tx = db.transaction((items: typeof entries) => {
    for (const item of items) {
      // A newer cooldown must not discard valid quota observations. Owner and
      // credential revisions still fence out a replaced connection.
      if (
        (item.codexFence && !isCodexConnectionFenceCurrent(item.codexFence)) ||
        !matchesEvrenQuotaKey(db, item.connectionId, item.evrenQuotaKey) ||
        !matchesAppServerBinding(db, item.connectionId, item.appServerBinding)
      ) {
        if (published) delete published[item.connectionId];
        continue;
      }
      const stored = storeObservedCache(
        db,
        item.connectionId,
        sanitizeCacheEntryForStorage(item.entry),
        item.appServerBinding
          ? { daemonBinding: item.appServerBinding, accountKey: item.appServerAccountKey }
          : undefined
      );
      if (published && (isAppServerCache(stored) || isAppServerCache(item.entry))) {
        published[item.connectionId] = stored;
      }
    }
  });
  tx(entries);
  bumpAvailabilityCacheVersion();
  return entries.length;
}

export function deleteProviderLimitsCache(connectionId: string): void {
  if (isBuildPhase || isCloud) return;
  const db = getDbInstance() as unknown as DbLike;
  db.prepare("DELETE FROM key_value WHERE namespace = ? AND key = ?").run(
    PROVIDER_LIMITS_CACHE_NAMESPACE,
    connectionId
  );
  bumpAvailabilityCacheVersion();
}
