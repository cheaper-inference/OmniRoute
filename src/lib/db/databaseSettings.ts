import fs from "node:fs";

import { DEFAULT_DATABASE_SETTINGS, type DatabaseSettings } from "@/types/databaseSettings";

import { setDbBackupMaxFiles } from "./backup";
import { toBooleanSetting, toStrictBooleanSetting } from "./booleanSetting";
import { DATA_DIR, SQLITE_FILE, applyDatabaseOptimizationSettings, getDbInstance } from "./core";
import { invalidateDbCache } from "./cacheInvalidation";
import { getCallLogRetentionDays } from "../logEnv";
import { registerDbStateResetter } from "./stateReset";
import { SETTINGS_REVISION_KEY, readSettingsRevision } from "./settings/revision";
import {
  CACHE_SECRET_MASK,
  decryptCacheSecrets,
  encryptCacheValue,
  isCacheSecret,
  assertCacheCredentialEndpoint,
  encryptLegacyCacheSecretCopies,
} from "./cacheSecrets";
import { getState as getVacuumSchedulerState, refreshVacuumScheduler } from "./vacuumScheduler";

const DATABASE_SETTINGS_NAMESPACE = "databaseSettings";

export type UserDatabaseSettings = Omit<DatabaseSettings, "location" | "stats">;
type DatabaseSettingsSection = keyof UserDatabaseSettings;

const DATABASE_SETTINGS_SECTIONS = Object.keys(
  DEFAULT_DATABASE_SETTINGS
) as DatabaseSettingsSection[];

const LEGACY_FLAT_KEYS: {
  [TSection in DatabaseSettingsSection]: Partial<
    Record<keyof UserDatabaseSettings[TSection] & string, string[]>
  >;
} = {
  logs: {
    detailedLogsEnabled: ["detailedLogsEnabled"],
    callLogPipelineEnabled: ["callLogPipelineEnabled"],
    maxDetailSizeKb: ["maxDetailSizeKb"],
    ringBufferSize: ["ringBufferSize"],
  },
  backup: {
    autoBackupEnabled: ["autoBackupEnabled"],
    autoBackupFrequency: ["autoBackupFrequency"],
    keepLastNBackups: ["keepLastNBackups"],
  },
  cache: {
    semanticCacheEnabled: ["semanticCacheEnabled"],
    semanticCacheMaxSize: ["semanticCacheMaxSize"],
    semanticCacheTTL: ["semanticCacheTTL"],
    semanticCacheVectorEnabled: ["semanticCacheVectorEnabled"],
    semanticCacheBackend: ["semanticCacheBackend"],
    semanticCacheThreshold: ["semanticCacheThreshold"],
    semanticCacheEmbeddingProvider: ["semanticCacheEmbeddingProvider"],
    semanticCacheEmbeddingModel: ["semanticCacheEmbeddingModel"],
    semanticCacheEmbeddingDimension: ["semanticCacheEmbeddingDimension"],
    semanticCacheEmbeddingBaseUrl: ["semanticCacheEmbeddingBaseUrl"],
    semanticCacheEmbeddingApiKey: ["semanticCacheEmbeddingApiKey"],
    semanticCacheRedisUrl: ["semanticCacheRedisUrl"],
    semanticCacheRedisPrefix: ["semanticCacheRedisPrefix"],
    semanticCacheRequireZeroTemp: ["semanticCacheRequireZeroTemp"],
    promptCacheEnabled: ["promptCacheEnabled"],
    promptCacheStrategy: ["promptCacheStrategy"],
    alwaysPreserveClientCache: ["alwaysPreserveClientCache"],
    modelCatalogCacheTtlMs: ["modelCatalogCacheTtlMs"],
  },
  retention: {
    quotaSnapshots: ["quotaSnapshots"],
    compressionAnalytics: ["compressionAnalytics"],
    mcpAudit: ["mcpAudit"],
    configAudit: ["configAudit"],
    a2aEvents: ["a2aEvents"],
    callLogs: ["callLogs"],
    conversationTurnNodes: ["conversationTurnNodes"],
    usageHistory: ["usageHistory"],
    memoryEntries: ["memoryEntries"],
    domainCostHistory: ["domainCostHistory"],
    compressionCacheStats: ["compressionCacheStats"],
    xpAuditLog: ["xpAuditLog"],
    compressionRunTelemetry: ["compressionRunTelemetry"],
    autoCleanupEnabled: ["autoCleanupEnabled"],
  },
  aggregation: {
    enabled: ["aggregationEnabled", "enabled"],
    rawDataRetentionDays: ["rawDataRetentionDays"],
    granularity: ["granularity"],
  },
  optimization: {
    autoVacuumMode: ["autoVacuumMode"],
    scheduledVacuum: ["scheduledVacuum"],
    vacuumHour: ["vacuumHour"],
    pageSize: ["pageSize"],
    cacheSize: ["cacheSize"],
    optimizeOnStartup: ["optimizeOnStartup"],
  },
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function cloneDefaultSettings(): UserDatabaseSettings {
  return structuredClone(DEFAULT_DATABASE_SETTINGS) as UserDatabaseSettings;
}

function parseStoredValue(rawValue: unknown): unknown {
  if (typeof rawValue !== "string") return rawValue;

  try {
    return JSON.parse(rawValue);
  } catch {
    return rawValue;
  }
}

function normalizeOptimizationSettings(settings: UserDatabaseSettings) {
  const fallback = DEFAULT_DATABASE_SETTINGS.optimization.cacheSize;
  const numericCacheSize = Number(settings.optimization.cacheSize);
  settings.optimization.cacheSize =
    Number.isFinite(numericCacheSize) && numericCacheSize > 0
      ? Math.min(1000000, Math.floor(numericCacheSize))
      : fallback;
}

function readNamespace(namespace: string): Record<string, unknown> {
  const db = getDbInstance();
  const rows = db
    .prepare("SELECT key, value FROM key_value WHERE namespace = ?")
    .all(namespace) as Array<{ key: string; value: string }>;

  const values: Record<string, unknown> = {};
  for (const row of rows) {
    values[row.key] = parseStoredValue(row.value);
  }
  return values;
}

function mergeSectionObject(
  target: UserDatabaseSettings,
  section: DatabaseSettingsSection,
  value: unknown
) {
  if (!isRecord(value)) return;

  const sectionTarget = target[section] as Record<string, unknown>;
  const defaultSection = DEFAULT_DATABASE_SETTINGS[section] as Record<string, unknown>;

  for (const key of Object.keys(defaultSection)) {
    if (value[key] !== undefined) {
      sectionTarget[key] = value[key];
    }
  }
}

function mergeTopLevelSections(target: UserDatabaseSettings, values: Record<string, unknown>) {
  for (const section of DATABASE_SETTINGS_SECTIONS) {
    mergeSectionObject(target, section, values[section]);
  }
}

function mergeRuntimeLogSettings(target: UserDatabaseSettings, values: Record<string, unknown>) {
  // The panel reads the toggle through the same strict parser as the request
  // path. A stored value the parser rejects therefore shows as off, instead of
  // displaying a truthy string as on while requests capture nothing.
  if (values.call_log_pipeline_enabled !== undefined) {
    target.logs.callLogPipelineEnabled =
      toStrictBooleanSetting(values.call_log_pipeline_enabled) === true;
  }

  const legacyDetailedEnabled = toBooleanSetting(values.detailed_logs_enabled);
  if (legacyDetailedEnabled !== null) {
    target.logs.detailedLogsEnabled = legacyDetailedEnabled;
  }
}

function mergeDatabaseSettingsNamespace(
  target: UserDatabaseSettings,
  values: Record<string, unknown>
) {
  for (const section of DATABASE_SETTINGS_SECTIONS) {
    const defaultSection = DEFAULT_DATABASE_SETTINGS[section] as Record<string, unknown>;
    const sectionTarget = target[section] as Record<string, unknown>;
    const flatAliases = LEGACY_FLAT_KEYS[section] as Partial<Record<string, string[]>>;

    for (const key of Object.keys(defaultSection)) {
      for (const alias of flatAliases[key] ?? []) {
        if (values[alias] !== undefined) {
          sectionTarget[key] = values[alias];
        }
      }

      const nestedKey = `${section}.${key}`;
      if (values[nestedKey] !== undefined) {
        sectionTarget[key] = values[nestedKey];
      }
    }
  }
}

/** The clean-up switch. A backup import can store `null` or `0`: both mean off. */
export function isAutoCleanupEnabled(retention: { autoCleanupEnabled: unknown }): boolean {
  return Boolean(retention.autoCleanupEnabled);
}

function getWalSizeBytes(): number {
  if (!SQLITE_FILE) return 0;

  try {
    const walPath = `${SQLITE_FILE}-wal`;
    return fs.existsSync(walPath) ? fs.statSync(walPath).size : 0;
  } catch {
    return 0;
  }
}

function getSchemaVersion(): number {
  const db = getDbInstance();

  try {
    const row = db
      .prepare("SELECT MAX(CAST(version AS INTEGER)) AS version FROM _omniroute_migrations")
      .get() as { version: number | null } | undefined;
    return row?.version ?? 0;
  } catch {
    return 0;
  }
}

function getFreelistCount(): number {
  try {
    return getDbInstance().pragma("freelist_count", { simple: true }) as number;
  } catch {
    return 0;
  }
}

const INTEGRITY_CHECK_KEY = "integrity.lastCheck";

export type StoredIntegrityCheck = {
  integrityCheck: "ok" | "error" | null;
  lastIntegrityCheckAt: string | null;
};

function isStoredIntegrityStatus(value: unknown): value is "ok" | "error" {
  return value === "ok" || value === "error";
}

export function readLastIntegrityCheck(): StoredIntegrityCheck {
  const fallback: StoredIntegrityCheck = { integrityCheck: null, lastIntegrityCheckAt: null };
  let raw: string | null = null;
  try {
    const row = getDbInstance()
      .prepare("SELECT value FROM key_value WHERE namespace = ? AND key = ? LIMIT 1")
      .get(DATABASE_SETTINGS_NAMESPACE, INTEGRITY_CHECK_KEY) as { value: string } | undefined;
    raw = row?.value ?? null;
  } catch {
    return fallback;
  }
  if (raw === null) return fallback;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    console.warn("[DB] Ignoring malformed stored integrity result.");
    return fallback;
  }
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) return fallback;
  const record = parsed as Record<string, unknown>;
  if (!isStoredIntegrityStatus(record.status)) return fallback;
  if (typeof record.checkedAt !== "string" || !Number.isFinite(Date.parse(record.checkedAt))) {
    return fallback;
  }
  return { integrityCheck: record.status, lastIntegrityCheckAt: record.checkedAt };
}

export function runIntegrityCheck(): StoredIntegrityCheck {
  let status: "ok" | "error";
  try {
    const result = getDbInstance().pragma("quick_check", { simple: true }) as string;
    status = result === "ok" ? "ok" : "error";
  } catch {
    status = "error";
  }
  const checkedAt = new Date().toISOString();
  // Concurrent explicit checks resolve last-writer-wins: the scan is
  // idempotent and short, so no lock or 409 is needed.
  try {
    getDbInstance()
      .prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)")
      .run(DATABASE_SETTINGS_NAMESPACE, INTEGRITY_CHECK_KEY, JSON.stringify({ status, checkedAt }));
  } catch (error) {
    console.warn("[DB] Failed to persist integrity result:", (error as Error)?.message ?? error);
    throw error;
  }
  return { integrityCheck: status, lastIntegrityCheckAt: checkedAt };
}

function toPersistedRetentionDays(value: unknown): number | null {
  if (typeof value !== "number") return null;
  return Number.isInteger(value) && value > 0 ? value : null;
}

type PersistedRetentionRow = { namespace: string; key: string; value: string | null };

function parseRetentionRowValue(row: PersistedRetentionRow): unknown | null {
  if (row.value === null || row.value === undefined) return null;
  try {
    return JSON.parse(row.value);
  } catch {
    return null;
  }
}

function readNestedSettingsRetention(parsed: unknown): number | null {
  if (!isRecord(parsed)) return null;
  const retention = parsed.retention;
  if (!isRecord(retention)) return null;
  return toPersistedRetentionDays(retention.callLogs);
}

function updatePersistedRetention(
  found: { nested: number | null; settings: number | null; flat: number | null },
  row: PersistedRetentionRow,
  parsed: unknown
): void {
  if (row.namespace === "databaseSettings" && row.key === "retention.callLogs") {
    const days = toPersistedRetentionDays(parsed);
    if (days !== null) found.nested = days;
  } else if (row.namespace === "databaseSettings" && row.key === "callLogs") {
    const days = toPersistedRetentionDays(parsed);
    if (days !== null) found.flat = days;
  } else if (row.namespace === "settings" && row.key === "databaseSettings") {
    const days = readNestedSettingsRetention(parsed);
    if (days !== null) found.settings = days;
  }
}

function collectPersistedRetention(rows: PersistedRetentionRow[]): {
  nested: number | null;
  settings: number | null;
  flat: number | null;
} {
  const found = {
    nested: null as number | null,
    settings: null as number | null,
    flat: null as number | null,
  };

  for (const row of rows) {
    const parsed = parseRetentionRowValue(row);
    if (parsed === null) continue;
    updatePersistedRetention(found, row, parsed);
  }

  return found;
}
/** Migration 046 seeds the flat `callLogs` key with this value. It is not an operator choice. */
const CALL_LOG_RETENTION_SEED_DAYS = 90;

/**
 * Reads the dashboard-persisted request log retention without applying defaults.
 *
 * Unlike getUserDatabaseSettings() (which always merges DEFAULT_DATABASE_SETTINGS),
 * this returns null when the operator never saved a value, so the rotation's
 * fallback stays the explicit variable or 7 days (#4363 precedence, dashboard
 * level restricted to persisted keys). Migration 046 seeds the legacy flat
 * `callLogs` key (90) on fresh installs, so the flat form only counts when it
 * differs from that seed — same guard as backupRetention (#13308).
 *
 * The rotation reads this on every pass, so the value is cached in memory for a
 * short window: a dashboard edit takes effect within the TTL, while repeated
 * passes cost at most one settings read per window instead of one per call.
 * Writes through updateDatabaseSettings() and any DB reset clear the entry, so
 * the cache holds a single entry and cannot grow.
 */
const PERSISTED_CALL_LOG_RETENTION_TTL_MS = 60_000;

type PersistedCallLogRetentionCache =
  { expiresAt: number; hasValue: false } | { expiresAt: number; hasValue: true; value: number };

let persistedCallLogRetentionCache: PersistedCallLogRetentionCache | null = null;

function getCachedPersistedCallLogRetentionDays(): number | null | undefined {
  const cached = persistedCallLogRetentionCache;
  if (!cached) return undefined;
  if (Date.now() > cached.expiresAt) {
    persistedCallLogRetentionCache = null;
    return undefined;
  }
  return cached.hasValue ? cached.value : null;
}

function setCachedPersistedCallLogRetentionDays(value: number | null): void {
  persistedCallLogRetentionCache =
    value === null
      ? { expiresAt: Date.now() + PERSISTED_CALL_LOG_RETENTION_TTL_MS, hasValue: false }
      : { expiresAt: Date.now() + PERSISTED_CALL_LOG_RETENTION_TTL_MS, hasValue: true, value };
}

function clearPersistedCallLogRetentionCache(): void {
  persistedCallLogRetentionCache = null;
}

registerDbStateResetter(clearPersistedCallLogRetentionCache);

export function getPersistedCallLogRetentionDays(): number | null {
  const cached = getCachedPersistedCallLogRetentionDays();
  if (cached !== undefined) return cached;

  const db = getDbInstance();
  const rows = db
    .prepare(
      "SELECT namespace, key, value FROM key_value WHERE (namespace = 'databaseSettings' AND key IN ('retention.callLogs', 'callLogs')) OR (namespace = 'settings' AND key = 'databaseSettings')"
    )
    .all() as PersistedRetentionRow[];

  const found = collectPersistedRetention(rows);
  let resolved: number | null = null;
  if (found.nested !== null) resolved = found.nested;
  else if (found.settings !== null) resolved = found.settings;
  else if (found.flat !== null && found.flat !== CALL_LOG_RETENTION_SEED_DAYS)
    resolved = found.flat;
  setCachedPersistedCallLogRetentionDays(resolved);
  return resolved;
}

function readQuotaSnapshotDays(retention: unknown): number | null {
  return isRecord(retention) ? toPersistedRetentionDays(retention.quotaSnapshots) : null;
}

export function getPersistedQuotaSnapshotRetentionDays(): number | null {
  const rows = getDbInstance()
    .prepare(
      "SELECT key, value FROM key_value WHERE (namespace = 'databaseSettings' AND key IN ('retention.quotaSnapshots', 'quotaSnapshots')) OR (namespace = 'settings' AND key IN ('retention', 'databaseSettings'))"
    )
    .all() as Array<{ key: string; value: string }>;
  const values = Object.fromEntries(rows.map(({ key, value }) => [key, parseStoredValue(value)]));
  const flatDays = toPersistedRetentionDays(values.quotaSnapshots);
  const nested = values.databaseSettings;
  return (
    toPersistedRetentionDays(values["retention.quotaSnapshots"]) ??
    // Migration 046 seeds the flat key at 90 days without an operator save.
    (flatDays === 90 ? null : flatDays) ??
    readQuotaSnapshotDays(values.retention) ??
    (isRecord(nested) ? readQuotaSnapshotDays(nested.retention) : null)
  );
}

export function getUserDatabaseSettings(): UserDatabaseSettings {
  const settings = cloneDefaultSettings();
  // Until the operator saves an age, request-log rotation uses CALL_LOG_RETENTION_DAYS or 7 days
  // (resolveCallLogRetentionDays). Show and clean up with that same age.
  settings.retention.callLogs = getCallLogRetentionDays();
  const mainSettings = readNamespace("settings");
  const databaseSettingsValue = mainSettings[DATABASE_SETTINGS_NAMESPACE];

  if (isRecord(databaseSettingsValue)) {
    mergeTopLevelSections(settings, databaseSettingsValue);
  }

  mergeTopLevelSections(settings, mainSettings);
  const databaseSettingsRows = readNamespace(DATABASE_SETTINGS_NAMESPACE);
  // The migration seed is not a saved value; rotation ignores it too (#13308 guard).
  if (databaseSettingsRows.callLogs === CALL_LOG_RETENTION_SEED_DAYS) {
    delete databaseSettingsRows.callLogs;
  }
  mergeDatabaseSettingsNamespace(settings, databaseSettingsRows);
  mergeRuntimeLogSettings(settings, mainSettings);
  normalizeOptimizationSettings(settings);
  decryptCacheSecrets(settings.cache as unknown as Record<string, unknown>);

  return settings;
}

/**
 * Every chat request asks whether the semantic cache is on. Answering through
 * getUserDatabaseSettings() clones all defaults, runs two namespace SELECTs and decrypts the
 * cache secrets just to read one boolean, so the answer is kept in memory. The window matches
 * the settings read cache (5 s). updateDatabaseSettings() and any DB reset clear it at once,
 * so a disabled cache takes effect on the next request. A miss uses the full resolver, so the
 * precedence between the settings namespaces is unchanged.
 */
const SEMANTIC_CACHE_FLAG_TTL_MS = 5_000;

let semanticCacheFlagCache: { value: boolean; expiresAt: number } | null = null;

export function clearSemanticCacheFlagCache(): void {
  semanticCacheFlagCache = null;
}

registerDbStateResetter(clearSemanticCacheFlagCache);

/**
 * Reads a cache setting only from what was persisted, with no defaults merged in.
 * `getUserDatabaseSettings()` deliberately fills every missing key from
 * `DEFAULT_DATABASE_SETTINGS`, so the merged value alone cannot tell a saved 1024 from the
 * model's 1024 fallback — the difference the settings UI needs to say "default" vs "stored".
 *
 * Precedence mirrors `getUserDatabaseSettings()`: the `databaseSettings` namespace (nested
 * `cache.<key>` and legacy flat aliases) wins over the flat `cache` section, which wins over
 * the nested object inside the `settings` namespace.
 */
export function getPersistedCacheSetting<K extends keyof UserDatabaseSettings["cache"]>(
  key: K
): UserDatabaseSettings["cache"][K] | undefined {
  const mainSettings = readNamespace("settings");
  const nestedSettings = isRecord(mainSettings[DATABASE_SETTINGS_NAMESPACE])
    ? mainSettings[DATABASE_SETTINGS_NAMESPACE]
    : undefined;
  const rows = readNamespace(DATABASE_SETTINGS_NAMESPACE);
  const aliases = (LEGACY_FLAT_KEYS.cache as Partial<Record<string, string[]>>)[String(key)] ?? [];

  for (const name of [`cache.${String(key)}`, ...aliases]) {
    if (rows[name] !== undefined && rows[name] !== null) {
      return rows[name] as UserDatabaseSettings["cache"][K];
    }
  }

  const flatCache = mainSettings.cache;
  if (
    isRecord(flatCache) &&
    flatCache[String(key)] !== undefined &&
    flatCache[String(key)] !== null
  ) {
    return flatCache[String(key)] as UserDatabaseSettings["cache"][K];
  }

  const nestedCache = nestedSettings?.cache;
  if (
    isRecord(nestedCache) &&
    nestedCache[String(key)] !== undefined &&
    nestedCache[String(key)] !== null
  ) {
    return nestedCache[String(key)] as UserDatabaseSettings["cache"][K];
  }

  return undefined;
}

/**
 * Deletes a persisted cache setting (and any legacy flat aliases) so the runtime falls back to
 * defaults instead of retaining a previously saved number.
 */
export function clearPersistedCacheSetting<K extends keyof UserDatabaseSettings["cache"]>(
  key: K
): void {
  const db = getDbInstance();
  const aliases = (LEGACY_FLAT_KEYS.cache as Partial<Record<string, string[]>>)[String(key)] ?? [];
  const del = db.prepare("DELETE FROM key_value WHERE namespace = ? AND key = ?");
  const tx = db.transaction(() => {
    for (const name of [`cache.${String(key)}`, ...aliases]) {
      del.run(DATABASE_SETTINGS_NAMESPACE, name);
    }
  });
  tx();
  clearSemanticCacheFlagCache();
  invalidateDbCache("settings");
}

export function isSemanticCacheDbEnabled(): boolean {
  const cached = semanticCacheFlagCache;
  if (cached && Date.now() <= cached.expiresAt) return cached.value;
  const value = getUserDatabaseSettings().cache.semanticCacheEnabled !== false;
  semanticCacheFlagCache = { value, expiresAt: Date.now() + SEMANTIC_CACHE_FLAG_TTL_MS };
  return value;
}

export function getDatabaseSettings(): DatabaseSettings {
  // Size and page count come from two pragmas. The per-table COUNT(*) and dbstat scans of
  // getDatabaseStats() belong to the explicit refresh-stats endpoint only.
  const db = getDbInstance();
  const pageSize = db.pragma("page_size", { simple: true }) as number;
  const pageCount = db.pragma("page_count", { simple: true }) as number;
  const vacuumState = getVacuumSchedulerState();
  const lastCheck = readLastIntegrityCheck();

  return {
    ...getUserDatabaseSettings(),
    location: {
      databasePath: SQLITE_FILE ?? ":memory:",
      dataDir: DATA_DIR,
      walSizeBytes: getWalSizeBytes(),
      schemaVersion: getSchemaVersion(),
    },
    stats: {
      databaseSizeBytes: pageSize * pageCount,
      pageCount,
      freelistCount: getFreelistCount(),
      lastVacuumAt:
        vacuumState.lastRunAt !== null ? new Date(vacuumState.lastRunAt).toISOString() : null,
      lastOptimizationAt: null,
      integrityCheck: lastCheck.integrityCheck,
      lastIntegrityCheckAt: lastCheck.lastIntegrityCheckAt,
      autoVacuumDrift: vacuumState.autoVacuumDrift,
      lastReclaimedPages: vacuumState.lastReclaimedPages,
    },
  };
}

// Mirrors the master flag into the flat settings the runtime reads (#20399). A Storage tab save
// resends the unchanged flag, so the flat copy and the settings revision change only when the
// flat value actually differs.
function mirrorSemanticCacheEnabled(
  db: ReturnType<typeof getDbInstance>,
  settingsInsert: { run: (key: string, value: string) => unknown },
  requested: boolean | undefined
): void {
  if (requested === undefined) return;
  const nextEnabled = Boolean(requested);
  if ((readNamespace("settings").semanticCacheEnabled !== false) === nextEnabled) return;
  settingsInsert.run("semanticCacheEnabled", JSON.stringify(nextEnabled));
  settingsInsert.run(SETTINGS_REVISION_KEY, JSON.stringify(readSettingsRevision(db) + 1));
}

export function updateDatabaseSettings(updates: {
  [K in keyof UserDatabaseSettings]?: Partial<UserDatabaseSettings[K]>;
}): UserDatabaseSettings {
  const nextSettings = getUserDatabaseSettings();
  assertCacheCredentialEndpoint(nextSettings.cache, updates.cache);
  const optimizationUpdated = updates.optimization !== undefined;

  for (const section of DATABASE_SETTINGS_SECTIONS) {
    if (updates[section] !== undefined) {
      const sectionUpdate: Record<string, unknown> = { ...updates[section] };
      if (section === "cache") {
        for (const key of Object.keys(sectionUpdate)) {
          if (isCacheSecret(key) && sectionUpdate[key] === CACHE_SECRET_MASK)
            delete sectionUpdate[key];
        }
      }
      mergeSectionObject(nextSettings, section, sectionUpdate);
    }
  }
  normalizeOptimizationSettings(nextSettings);

  const db = getDbInstance();
  const insert = db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)"
  );
  const settingsInsert = db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', ?, ?)"
  );

  const requestedLogs = updates.logs as Partial<UserDatabaseSettings["logs"]> | undefined;
  const pipelineEnabled = requestedLogs?.callLogPipelineEnabled;
  const detailedEnabled = requestedLogs?.detailedLogsEnabled;
  const requestedCache = updates.cache as Partial<UserDatabaseSettings["cache"]> | undefined;
  const semanticCacheEnabled = requestedCache?.semanticCacheEnabled;

  const requestedBackup = updates.backup as Partial<UserDatabaseSettings["backup"]> | undefined;
  if (requestedBackup?.keepLastNBackups !== undefined) {
    setDbBackupMaxFiles(nextSettings.backup.keepLastNBackups);
  }

  // The inherited call-log age (CALL_LOG_RETENTION_DAYS or 7) is not a saved choice. Persist it
  // only when this update sends it or one is already saved, so a later env override still applies.
  const persistCallLogAge =
    updates.retention?.callLogs !== undefined || getPersistedCallLogRetentionDays() !== null;

  const tx = db.transaction(() => {
    for (const section of DATABASE_SETTINGS_SECTIONS) {
      const sectionValues = nextSettings[section] as Record<string, unknown>;

      for (const [key, value] of Object.entries(sectionValues)) {
        if (section === "retention" && key === "callLogs" && !persistCallLogAge) continue;
        // An unrelated save must not turn an inherited age into a sweep override.
        if (
          section === "retention" &&
          key === "quotaSnapshots" &&
          updates.retention?.quotaSnapshots === undefined
        )
          continue;
        const stored = section === "cache" ? encryptCacheValue(key, value) : value;
        insert.run(
          DATABASE_SETTINGS_NAMESPACE,
          `${section}.${key}`,
          JSON.stringify(stored ?? null)
        );
      }
    }

    if (pipelineEnabled !== undefined) {
      settingsInsert.run("call_log_pipeline_enabled", JSON.stringify(Boolean(pipelineEnabled)));
    }
    mirrorSemanticCacheEnabled(db, settingsInsert, semanticCacheEnabled);
    encryptLegacyCacheSecretCopies(db);
  });
  tx();

  clearPersistedCallLogRetentionCache();
  clearSemanticCacheFlagCache();
  invalidateDbCache("settings");
  if (optimizationUpdated) {
    applyDatabaseOptimizationSettings(nextSettings.optimization);
    refreshVacuumScheduler();
  }

  return nextSettings;
}
