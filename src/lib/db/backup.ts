/**
 * db/backup.js — Database backup/restore operations.
 */

import path from "path";
import fs from "fs";
import { createHash, randomUUID } from "crypto";
import {
  getDbInstance,
  DbRestoreInProgressError,
  swapDbFileForRestore,
  isBuildPhase,
  isCloud,
  SQLITE_FILE,
  DB_BACKUPS_DIR,
  DATA_DIR,
} from "./core";
import { openDatabaseAsync } from "./adapters/driverFactory";
import { listBackupIds, resolveBackupFile, verifyContentAddressedSnapshot } from "./backupPaths";
import { waitForDbFileUsers } from "./dbFileUsers";
import { chmodQuiet, DB_SECRET_DIR_MODE, DB_SECRET_FILE_MODE } from "./filePermissions";
import { resetAllDbModuleState } from "./stateReset";
import {
  DB_BACKUP_SETTINGS_NAMESPACE,
  DB_BACKUP_MAX_FILES_KEY,
  DB_BACKUP_RETENTION_DAYS_KEY,
  pruneBackupDirectory,
  resolveDbBackupRetention,
} from "./backupRetention";
import { isAutomatedTestProcess } from "@/shared/utils/testProcess";
import { SYSTEM_API_KEY_SOURCE } from "./apiKeys/systemKey";
import { isEncryptionEnabled } from "./encryption";
import { DASHBOARD_SESSION_NAMESPACE } from "./dashboardSessions";

type CountRow = { cnt?: number };

/**
 * Issue #20418: empty the high-volume history tables (`usage_history`, `call_logs`) of a
 * COPIED SQLite database and VACUUM it, so the encrypted remote-sync bundle stays small and
 * carries no usage/call-log data. Only the remote-sync export opts into this; the default
 * `GET /api/db-backups/export` download stays a complete copy. Refuses the live database.
 *
 * Opens the copy through the resilient driver factory instead of a direct `better-sqlite3`
 * import (#3025: the native module can be absent from a packaged standalone tree). Lives in
 * the db layer because routes must not execute raw SQL (Hard Rule #5).
 */
export async function stripPortableHistory(dbPath: string): Promise<void> {
  if (SQLITE_FILE && path.resolve(dbPath) === path.resolve(SQLITE_FILE)) {
    throw new Error("stripPortableHistory only runs on an exported copy, never the live database");
  }
  const db = await openDatabaseAsync(dbPath);
  try {
    db.exec("DELETE FROM usage_history; DELETE FROM call_logs;");
    db.exec("VACUUM");
  } finally {
    db.close();
  }
}

// ──────────────── Backup Config ────────────────

let _lastBackupAt = 0;
const BACKUP_THROTTLE_MS = 60 * 60 * 1000; // 60 minutes — high-churn pre-write (models.dev pricing) must not copy the whole SQLite file every call (#10351)
const BACKUP_RETRY_MS = 60 * 1000; // a FAILED copy waits this long, not the full throttle, before the next try
const TRUE_ENV_VALUES = new Set(["1", "true", "yes", "on"]);

/**
 * Copy to `<file>.tmp`, then publish by rename, so a name `listDbBackups()` returns is always a
 * whole file. `db.backup()` creates its destination when the copy STARTS: a failed or killed copy
 * would otherwise leave a partial `.sqlite` that restore and pruning treat as a good backup.
 */
async function writeBackupFile(backupFile: string) {
  const tempFile = `${backupFile}.tmp`;
  try {
    await getDbInstance().backup(tempFile);
    await renameFileWithRetry(tempFile, backupFile);
  } catch (err) {
    try {
      fs.rmSync(tempFile, { force: true });
    } catch {
      // Best effort (EBUSY/EPERM while a handle is still open): report the copy error.
    }
    throw err;
  }
}

/**
 * A failed copy must not hold off the next routine backup for the whole throttle window:
 * pull the stamp back so the next try is due BACKUP_RETRY_MS after the failure (not after the
 * copy started: a slow copy would otherwise leave no wait at all), unless a newer backup has
 * stamped the throttle since this copy started.
 */
function retryThrottleAfterFailure(throttleStamp: number) {
  if (_lastBackupAt === throttleStamp)
    _lastBackupAt = Date.now() - BACKUP_THROTTLE_MS + BACKUP_RETRY_MS;
}

function setStoredDbBackupInteger(key: string, value: number, options: { min: number }): void {
  if (!Number.isInteger(value) || value < options.min) return;
  const db = getDbInstance();
  db.prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)").run(
    DB_BACKUP_SETTINGS_NAMESPACE,
    key,
    JSON.stringify(value)
  );
}

/** Persist the operator-chosen "keep latest backups" retention count (#3834). */
export function setDbBackupMaxFiles(value: number): void {
  setStoredDbBackupInteger(DB_BACKUP_MAX_FILES_KEY, value, { min: 1 });
}

export function getDbBackupMaxFiles() {
  return resolveDbBackupRetention(getDbInstance()).maxFiles;
}

/** Persist the operator-chosen age-based backup retention window. */
export function setDbBackupRetentionDays(value: number): void {
  setStoredDbBackupInteger(DB_BACKUP_RETENTION_DAYS_KEY, value, { min: 0 });
}

export function getDbBackupRetentionDays() {
  return resolveDbBackupRetention(getDbInstance()).retentionDays;
}

const KEY_FINGERPRINT_KEY = "keyFingerprint";

/**
 * `sha256:` plus the first 16 hex of SHA-256 of the storage key, or null when encryption is off.
 * A truncated hash is safe to print; it cannot be turned back into the key.
 */
function currentKeyFingerprint(): string | null {
  if (!isEncryptionEnabled()) return null;
  const key = process.env.STORAGE_ENCRYPTION_KEY;
  return key ? `sha256:${createHash("sha256").update(key).digest("hex").slice(0, 16)}` : null;
}

/** Record which storage key is running, so the snapshot taken next carries it (restore checks it). */
function stampKeyFingerprint(): void {
  try {
    const db = getDbInstance();
    const fingerprint = currentKeyFingerprint();
    if (fingerprint) {
      db.prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)").run(
        DB_BACKUP_SETTINGS_NAMESPACE,
        KEY_FINGERPRINT_KEY,
        JSON.stringify(fingerprint)
      );
    } else {
      db.prepare("DELETE FROM key_value WHERE namespace = ? AND key = ?").run(
        DB_BACKUP_SETTINGS_NAMESPACE,
        KEY_FINGERPRINT_KEY
      );
    }
  } catch (err) {
    // The backup is still worth taking: it then has no fingerprint and restores unchecked.
    console.warn(
      "[DB] Could not record the storage-key fingerprint in the backup:",
      err instanceof Error ? err.message : String(err)
    );
  }
}

function readBackupKeyFingerprint(backupDb: {
  prepare: (sql: string) => { get: (...params: unknown[]) => unknown };
}): string | null {
  try {
    const row = backupDb
      .prepare("SELECT value FROM key_value WHERE namespace = ? AND key = ?")
      .get(DB_BACKUP_SETTINGS_NAMESPACE, KEY_FINGERPRINT_KEY) as { value?: string } | undefined;
    const parsed = row?.value ? JSON.parse(row.value) : null;
    return typeof parsed === "string" ? parsed : null;
  } catch {
    return null;
  }
}

function getBackupDir() {
  return DB_BACKUPS_DIR || path.join(DATA_DIR, "db_backups");
}

function listBackupFilesNewestFirst(backupDir: string) {
  return listBackupIds(backupDir)
    .flatMap((filename) => {
      try {
        return [{ filename, stat: fs.statSync(resolveBackupFile(backupDir, filename)) }];
      } catch {
        // A concurrent retention pass may remove an entry after readdir.
        return [];
      }
    })
    .sort(
      (left, right) =>
        right.stat.mtimeMs - left.stat.mtimeMs || right.filename.localeCompare(left.filename)
    );
}

export function cleanupDbBackups(options?: {
  maxFiles?: number;
  retentionDays?: number;
  backupDir?: string;
}) {
  const backupDir = options?.backupDir ?? getBackupDir();
  const maxFiles = options?.maxFiles ?? getDbBackupMaxFiles();
  const retentionDays = options?.retentionDays ?? getDbBackupRetentionDays();

  return pruneBackupDirectory({ backupDir, maxFiles, retentionDays });
}

function coerceBoolean(value: unknown): boolean | null {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    const v = value.trim().toLowerCase();
    if (v === "true" || v === "1") return true;
    if (v === "false" || v === "0") return false;
  }
  return null;
}

function parseStoredJson(value: string | undefined): unknown {
  if (value === undefined) return undefined;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

/**
 * #5871: resolve the persisted `backup.autoBackupEnabled` dashboard setting.
 *
 * This mirrors the precedence used by `databaseSettings.getUserDatabaseSettings()`
 * (default `false` → `settings.databaseSettings.backup` → `settings.backup` →
 * `databaseSettings` namespace, last wins) but reads `key_value` rows directly so
 * `backup.ts` does not create a static import cycle with `databaseSettings.ts`
 * (which imports `backupDbFile` at module load). Returns `true` when auto backups
 * are explicitly disabled by the operator, so callers can skip non-manual backups.
 */
export function isAutoBackupDisabledBySetting(): boolean {
  try {
    const db = getDbInstance();
    const rows = db
      .prepare("SELECT namespace, key, value FROM key_value WHERE namespace IN (?, ?)")
      .all("settings", "databaseSettings") as Array<{
      namespace: string;
      key: string;
      value: string;
    }>;

    // Candidate values by source, resolved regardless of DB row iteration order.
    // Precedence (lowest → highest, last wins), mirroring getUserDatabaseSettings():
    //   settings.databaseSettings.backup → settings.backup → databaseSettings namespace.
    let fromSettingsNested: boolean | null = null; // settings.databaseSettings.backup.autoBackupEnabled
    let fromSettingsBackup: boolean | null = null; // settings.backup.autoBackupEnabled
    let fromDbFlat: boolean | null = null; // databaseSettings namespace flat alias "autoBackupEnabled"
    let fromDbNested: boolean | null = null; // databaseSettings namespace nested "backup.autoBackupEnabled"

    for (const row of rows) {
      const parsed = parseStoredJson(row.value);

      if (row.namespace === "settings") {
        if (row.key === "databaseSettings" && isPlainObject(parsed)) {
          const backup = (parsed as Record<string, unknown>).backup;
          if (isPlainObject(backup)) {
            const b = coerceBoolean((backup as Record<string, unknown>).autoBackupEnabled);
            if (b !== null) fromSettingsNested = b;
          }
        } else if (row.key === "backup" && isPlainObject(parsed)) {
          const b = coerceBoolean((parsed as Record<string, unknown>).autoBackupEnabled);
          if (b !== null) fromSettingsBackup = b;
        }
      } else if (row.namespace === "databaseSettings") {
        if (row.key === "autoBackupEnabled") {
          const b = coerceBoolean(parsed);
          if (b !== null) fromDbFlat = b;
        } else if (row.key === "backup.autoBackupEnabled") {
          const b = coerceBoolean(parsed);
          if (b !== null) fromDbNested = b;
        }
      }
    }

    // Apply precedence: last non-null wins (mirrors getUserDatabaseSettings — flat alias
    // first, then nested key). Default (no persisted value) → not disabled.
    let enabled: boolean | null = null;
    for (const candidate of [fromSettingsNested, fromSettingsBackup, fromDbFlat, fromDbNested]) {
      if (candidate !== null) enabled = candidate;
    }

    return enabled === false;
  } catch {
    // If the setting cannot be read (e.g. DB not ready), do not block backups.
    return false;
  }
}

export type AutoBackupFrequency = "never" | "daily" | "weekly" | "monthly";

function coerceFrequency(value: unknown): AutoBackupFrequency | null {
  if (typeof value === "string") {
    const v = value.trim().toLowerCase();
    if (v === "never" || v === "daily" || v === "weekly" || v === "monthly") {
      return v;
    }
  }
  return null;
}

/**
 * #15550: resolve the persisted `backup.autoBackupFrequency` dashboard setting.
 * Mirrors the precedence used by `databaseSettings.getUserDatabaseSettings()`
 * while reading `key_value` rows directly to avoid a circular dependency with
 * `databaseSettings.ts`.
 */
export function getAutoBackupFrequencySetting(): AutoBackupFrequency | null {
  try {
    const db = getDbInstance();
    const rows = db
      .prepare("SELECT namespace, key, value FROM key_value WHERE namespace IN (?, ?)")
      .all("settings", "databaseSettings") as Array<{
      namespace: string;
      key: string;
      value: string;
    }>;

    let fromSettingsNested: AutoBackupFrequency | null = null;
    let fromSettingsBackup: AutoBackupFrequency | null = null;
    let fromDbFlat: AutoBackupFrequency | null = null;
    let fromDbNested: AutoBackupFrequency | null = null;

    for (const row of rows) {
      const parsed = parseStoredJson(row.value);

      if (row.namespace === "settings") {
        if (row.key === "databaseSettings" && isPlainObject(parsed)) {
          const backup = (parsed as Record<string, unknown>).backup;
          if (isPlainObject(backup)) {
            const f = coerceFrequency((backup as Record<string, unknown>).autoBackupFrequency);
            if (f !== null) fromSettingsNested = f;
          }
        } else if (row.key === "backup" && isPlainObject(parsed)) {
          const f = coerceFrequency((parsed as Record<string, unknown>).autoBackupFrequency);
          if (f !== null) fromSettingsBackup = f;
        }
      } else if (row.namespace === "databaseSettings") {
        if (row.key === "autoBackupFrequency") {
          const f = coerceFrequency(parsed);
          if (f !== null) fromDbFlat = f;
        } else if (row.key === "backup.autoBackupFrequency") {
          const f = coerceFrequency(parsed);
          if (f !== null) fromDbNested = f;
        }
      }
    }

    let frequency: AutoBackupFrequency | null = null;
    for (const candidate of [fromSettingsNested, fromSettingsBackup, fromDbFlat, fromDbNested]) {
      if (candidate !== null) frequency = candidate;
    }

    return frequency;
  } catch {
    return null;
  }
}

export function getAutoBackupFrequencyIntervalMs(
  frequency: AutoBackupFrequency | null
): number | null {
  // Explicit "never" is the only value that disables automatic backups.
  // An absent setting keeps the pre-#15550 hourly throttle instead of
  // treating unset as off.
  if (frequency === "never") return null;
  if (!frequency) return BACKUP_THROTTLE_MS;
  switch (frequency) {
    case "daily":
      return 24 * 60 * 60 * 1000;
    case "weekly":
      return 7 * 24 * 60 * 60 * 1000;
    case "monthly":
      return 30 * 24 * 60 * 60 * 1000;
    default:
      return BACKUP_THROTTLE_MS;
  }
}

/**
 * #15550: determine whether an automatic backup is due based on configured frequency
 * and the persistent timestamp (mtime) of the newest valid backup on disk.
 */
export function isAutoBackupDueByFrequency(options?: {
  backupDir?: string;
  now?: number;
}): boolean {
  const frequency = getAutoBackupFrequencySetting();
  const intervalMs = getAutoBackupFrequencyIntervalMs(frequency);
  if (intervalMs === null) return false;

  const backupDir = options?.backupDir ?? getBackupDir();
  if (!fs.existsSync(backupDir)) return true;

  const now = options?.now ?? Date.now();
  const entries = listBackupFilesNewestFirst(backupDir);

  for (const { stat } of entries) {
    if (stat.size >= 4096) {
      return now - stat.mtimeMs >= intervalMs;
    }
  }

  return true;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isSqliteAutoBackupDisabled() {
  if (isAutomatedTestProcess()) return true;

  const value = process.env.DISABLE_SQLITE_AUTO_BACKUP;
  if (!value) return false;
  return TRUE_ENV_VALUES.has(value.trim().toLowerCase());
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function retryOnBusy(
  op: () => void,
  options?: { maxAttempts?: number; retryableCodes?: string[]; baseDelayMs?: number },
  ignoreMissing = true
) {
  const maxAttempts = Math.max(1, options?.maxAttempts ?? 10);
  const retryableCodes = new Set(options?.retryableCodes ?? ["EBUSY", "EPERM"]);
  const baseDelayMs = Math.max(0, options?.baseDelayMs ?? 100);

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      op();
      return;
    } catch (err: unknown) {
      const code =
        err && typeof err === "object" && "code" in err ? (err as NodeJS.ErrnoException).code : "";
      if (ignoreMissing && code === "ENOENT") return;
      if (retryableCodes.has(String(code)) && attempt < maxAttempts - 1) {
        await sleep(baseDelayMs * (attempt + 1));
      } else {
        throw err;
      }
    }
  }
}

export async function unlinkFileWithRetry(
  filePath: string,
  options?: { maxAttempts?: number; retryableCodes?: string[]; baseDelayMs?: number }
) {
  await retryOnBusy(() => {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }, options);
}

async function renameFileWithRetry(from: string, to: string) {
  // A missing source is a real failure here, unlike a missing file to delete.
  await retryOnBusy(() => fs.renameSync(from, to), undefined, false);
}

// ──────────────── Backup ────────────────

type BackupPlan = { backupFile: string; size: number; throttleStamp: number };

/**
 * Run the gates for `reason`; return where to write the snapshot, or null to skip it.
 * A `mandatory` snapshot (manual, pre-restore, or an awaited safety copy before a
 * destructive operation) skips the routine gates: auto-backup toggle, env switch, hourly
 * throttle, frequency and shrink guard.
 */
function planBackup(reason: string, mandatory: boolean): BackupPlan | null {
  if (isBuildPhase || isCloud) return null;
  if (!SQLITE_FILE || !fs.existsSync(SQLITE_FILE)) return null;
  if (!mandatory && isSqliteAutoBackupDisabled()) return null;
  // #5871: honor the persisted `backup.autoBackupEnabled` dashboard toggle. Only
  // mandatory backups bypass this gate; automatic + pre-write safety
  // snapshots must stop firing once the operator disables auto-backup in the UI.
  if (!mandatory && isAutoBackupDisabledBySetting()) return null;

  const stat = fs.statSync(SQLITE_FILE);
  if (stat.size < 4096) {
    console.warn(`[DB] Backup SKIPPED — DB too small (${stat.size}B)`);
    return null;
  }

  // Throttle
  const now = Date.now();
  if (!mandatory && now - _lastBackupAt < BACKUP_THROTTLE_MS) return null;

  // #15550: honor the persisted `backup.autoBackupFrequency` setting against the
  // newest valid backup on disk.
  if (!mandatory && !isAutoBackupDueByFrequency({ backupDir: getBackupDir(), now })) return null;

  _lastBackupAt = now;

  const backupDir = getBackupDir();
  if (!fs.existsSync(backupDir))
    fs.mkdirSync(backupDir, { recursive: true, mode: DB_SECRET_DIR_MODE });

  if (!mandatory) {
    // Shrink detection is useful for automatic safety backups, but it should
    // never block an explicit operator action like manual backup or pre-restore.
    // Only timestamp-named automatic/manual backups are shrink baselines. The
    // content-addressed migration snapshots are restore points, not periodic size
    // samples; excluding them also keeps this lookup to names only with a single stat
    // even in legacy directories containing tens of thousands of timestamp backups.
    const existingBackups = fs
      .readdirSync(backupDir)
      .filter((filename) => /^db_\d{4}-.*\.sqlite$/.test(filename))
      .sort();
    if (existingBackups.length > 0) {
      const latestBackup = existingBackups.at(-1)!;
      try {
        const latestStat = fs.statSync(path.join(backupDir, latestBackup));
        if (latestStat.size > 4096 && stat.size < latestStat.size * 0.5) {
          console.warn(`[DB] Backup SKIPPED — DB shrank from ${latestStat.size}B to ${stat.size}B`);
          return null;
        }
      } catch (error: unknown) {
        if ((error as NodeJS.ErrnoException | null)?.code !== "ENOENT") throw error;
      }
    }
  }

  stampKeyFingerprint(); // the copy the caller starts carries the running key's fingerprint

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  return {
    backupFile: path.join(backupDir, `db_${timestamp}_${reason}.sqlite`),
    size: stat.size,
    throttleStamp: now,
  };
}

function finishBackup({ backupFile, size }: BackupPlan) {
  chmodQuiet(backupFile, DB_SECRET_FILE_MODE);
  console.log(`[DB] Backup created: ${backupFile} (${size} bytes)`);
  cleanupDbBackups();
}

export function backupDbFile(reason = "auto") {
  try {
    const plan = planBackup(reason, reason === "manual" || reason === "pre-restore");
    if (!plan) return null;

    // Use native SQLite backup API for consistency; publish by rename so a failed or
    // killed copy never leaves a partial file in the backup list.
    writeBackupFile(plan.backupFile)
      .then(() => finishBackup(plan))
      .catch((err: unknown) => {
        const message = err instanceof Error ? err.message : String(err);
        console.error("[DB] Backup failed:", message);
        retryThrottleAfterFailure(plan.throttleStamp);
      });

    return { filename: path.basename(plan.backupFile), size: plan.size };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[DB] Backup failed:", message);
    return null;
  }
}

/**
 * Like `backupDbFile`, but resolves only after the snapshot is complete and REJECTS if
 * it fails. Await it before a destructive write (database import, a settings or combo
 * change that promises rollback): the fire-and-forget form returns before the copy is
 * done, so a following `resetDbInstance()` or write races it and a failure is only
 * logged. `mandatory: true` skips the routine gates, so a destructive import keeps its
 * safety copy even when routine backups are off. Resolves null when a gate skips the
 * snapshot (nothing was written).
 */
export async function backupDbFileAwaited(
  reason = "pre-write",
  options?: { mandatory?: boolean }
): Promise<{ filename: string; size: number } | null> {
  const plan = planBackup(reason, options?.mandatory === true);
  if (!plan) return null;
  try {
    await writeBackupFile(plan.backupFile);
  } catch (err) {
    retryThrottleAfterFailure(plan.throttleStamp);
    throw err;
  }
  finishBackup(plan);
  return { filename: path.basename(plan.backupFile), size: plan.size };
}

// ──────────────── List Backups ────────────────

export async function listDbBackups() {
  const backupDir = getBackupDir();
  try {
    if (!fs.existsSync(backupDir)) return [];

    const entries = listBackupFilesNewestFirst(backupDir);

    const { tryOpenSync } = await import("@/lib/db/adapters/driverFactory");
    return entries.map(({ filename, stat }) => {
      const filePath = resolveBackupFile(backupDir, filename);
      const match = filename.match(/^db_(.+?)_([^.]+)\.sqlite$/);
      const reason = match ? match[2] : "unknown";

      let connectionCount = 0;
      try {
        const backupDb = tryOpenSync(filePath, { readonly: true });
        if (backupDb) {
          try {
            const row = backupDb
              .prepare("SELECT COUNT(*) as cnt FROM provider_connections")
              .get() as CountRow | undefined;
            connectionCount = Number(row?.cnt ?? 0);
          } finally {
            backupDb.close();
          }
        }
      } catch {
        /* ignore */
      }

      return {
        id: filename,
        filename,
        createdAt: stat.mtime.toISOString(),
        size: stat.size,
        reason,
        connectionCount,
      };
    });
  } catch {
    return [];
  }
}

// ──────────────── Restore Backup ────────────────

let dbRestoreInProgress = false;
type RestoreDbBackupOptions = { allowKeyMismatch?: boolean };

/**
 * Replace the live database file with a copy of `sourcePath` (restore and import). The live
 * file is only touched by the final rename, so a failed copy leaves it as it was.
 */
export async function replaceDbFile(sourcePath: string, sqliteFile: string) {
  // Stage the copy next to the live file while its connection is still usable. The name is
  // unique so that an overlapping restore and import cannot touch each other's copy.
  const stagedFile = `${sqliteFile}.restore-${process.pid}-${randomUUID()}.tmp`;
  try {
    fs.copyFileSync(sourcePath, stagedFile);
    const stagedSize = fs.statSync(stagedFile).size;
    const sourceSize = fs.statSync(sourcePath).size;
    if (stagedSize !== sourceSize) {
      throw new Error(
        `Database copy is incomplete: expected ${sourceSize} bytes, got ${stagedSize}`
      );
    }
    const fd = fs.openSync(stagedFile, "r+");
    try {
      fs.fsyncSync(fd);
    } finally {
      fs.closeSync(fd);
    }

    return await swapDbFileForRestore(async () => {
      resetAllDbModuleState();

      // On Windows, the file handle may be released asynchronously after close.
      await sleep(500);

      // Remove sidecars to avoid stale frame replay. The atomic rename leaves either the
      // old database or the new one on disk. Retry on EBUSY/EPERM for Windows handles.
      for (const filePath of [`${sqliteFile}-wal`, `${sqliteFile}-shm`, `${sqliteFile}-journal`]) {
        await unlinkFileWithRetry(filePath);
      }
      await renameFileWithRetry(stagedFile, sqliteFile);
    });
  } catch (error) {
    fs.rmSync(stagedFile, { force: true });
    throw error;
  }
}

export async function restoreDbBackup(backupId: string, options: RestoreDbBackupOptions = {}) {
  if (dbRestoreInProgress) throw new DbRestoreInProgressError();
  dbRestoreInProgress = true;
  try {
    return await restoreDbBackupFromDisk(backupId, options);
  } finally {
    dbRestoreInProgress = false;
  }
}

async function restoreDbBackupFromDisk(backupId: string, options: RestoreDbBackupOptions) {
  const backupDir = getBackupDir();

  // Validate format: must be db_<timestamp>_<reason>.sqlite, no path separators
  if (
    !backupId.startsWith("db_") ||
    !backupId.endsWith(".sqlite") ||
    backupId.includes(path.sep) ||
    backupId.includes("/")
  ) {
    throw new Error("Invalid backup ID");
  }

  const backupPath = path.resolve(resolveBackupFile(backupDir, backupId));
  // Prevent path traversal: resolved path must stay within backupDir
  if (
    !backupPath.startsWith(path.resolve(backupDir) + path.sep) &&
    backupPath !== path.resolve(backupDir)
  ) {
    throw new Error("Invalid backup ID: path traversal detected");
  }

  if (!fs.existsSync(backupPath)) {
    throw new Error(`Backup not found: ${backupId}`);
  }

  // A content-addressed snapshot must still hash to the SHA-256 in its id.
  verifyContentAddressedSnapshot(backupId, backupPath);

  // Validate backup integrity
  let backupKeyFingerprint: string | null = null;
  try {
    const { tryOpenSync } = await import("@/lib/db/adapters/driverFactory");
    const testDb = tryOpenSync(backupPath, { readonly: true });
    if (!testDb) {
      throw new Error("Backup file is corrupt: could not open");
    }
    let result: Array<{ integrity_check?: string }>;
    try {
      result = testDb.pragma("integrity_check") as Array<{ integrity_check?: string }>;
      backupKeyFingerprint = readBackupKeyFingerprint(testDb);
    } finally {
      testDb.close();
    }
    if (result[0]?.integrity_check !== "ok") {
      throw new Error("Backup integrity check failed");
    }
  } catch (e: unknown) {
    if (e instanceof Error && e.message === "Backup integrity check failed") throw e;
    const message = e instanceof Error ? e.message : String(e);
    throw new Error(`Backup file is corrupt: ${message}`);
  }

  // Credentials in the backup are encrypted under the key it was made with. Under another key they
  // load but cannot be read, so refuse before anything is touched. A key rotation passes
  // `allowKeyMismatch`. A backup with no fingerprint (older, or made with encryption off) restores.
  const runningKeyFingerprint = currentKeyFingerprint();
  if (
    backupKeyFingerprint &&
    backupKeyFingerprint !== runningKeyFingerprint &&
    !options.allowKeyMismatch
  ) {
    throw new Error(
      `Backup was made under storage key ${backupKeyFingerprint}, but the running key is ` +
        `${runningKeyFingerprint ?? "not set"}. Its stored credentials would be unreadable. ` +
        `Run with the matching STORAGE_ENCRYPTION_KEY, or restore with allowKeyMismatch for a key rotation.`
    );
  }

  // The swap waits for other readers too. Wait here first: requests are still served meanwhile, and
  // what they write must be in the safety copy.
  await waitForDbFileUsers();

  // Force pre-restore backup (bypass throttle) and await so the DB is not closed while backup runs.
  // This copy is mandatory, not routine: DISABLE_SQLITE_AUTO_BACKUP and the dashboard toggle
  // switch off routine backups only, and must not remove the restore safety net.
  _lastBackupAt = 0;
  const backupDirForPre = getBackupDir();
  if (SQLITE_FILE && fs.existsSync(SQLITE_FILE)) {
    const stat = fs.statSync(SQLITE_FILE);
    if (stat.size >= 4096) {
      if (!fs.existsSync(backupDirForPre))
        fs.mkdirSync(backupDirForPre, { recursive: true, mode: DB_SECRET_DIR_MODE });
      const preBackupPath = path.join(
        backupDirForPre,
        `db_${new Date().toISOString().replace(/[:.]/g, "-")}_pre-restore.sqlite`
      );
      try {
        stampKeyFingerprint(); // the copy below carries the running key's fingerprint
        // Copy to a temp name and publish by rename: a failed or killed copy must not leave a
        // partial `db_*_pre-restore.sqlite` that the backup list and the restore treat as whole.
        await writeBackupFile(preBackupPath);
      } catch (e: unknown) {
        // The restore stops here, before any live data is touched. Say which step failed.
        const message = e instanceof Error ? e.message : String(e);
        throw new Error(`Pre-restore safety backup failed: ${message}`, { cause: e });
      }
      chmodQuiet(preBackupPath, DB_SECRET_FILE_MODE);
      _lastBackupAt = Date.now();
    }
  }

  const sqliteFile = SQLITE_FILE;
  if (!sqliteFile) {
    throw new Error("SQLITE_FILE is unavailable in local backup restore");
  }

  const db = await replaceDbFile(backupPath, sqliteFile);

  const connCount =
    (db.prepare("SELECT COUNT(*) as cnt FROM provider_connections").get() as CountRow | undefined)
      ?.cnt || 0;
  const nodeCount =
    (db.prepare("SELECT COUNT(*) as cnt FROM provider_nodes").get() as CountRow | undefined)?.cnt ||
    0;
  const comboCount =
    (db.prepare("SELECT COUNT(*) as cnt FROM combos").get() as CountRow | undefined)?.cnt || 0;
  const keyCount =
    (db.prepare("SELECT COUNT(*) as cnt FROM api_keys").get() as CountRow | undefined)?.cnt || 0;

  console.log(`[DB] Restored backup: ${backupId} (${connCount} connections)`);

  return {
    restored: true,
    backupId,
    connectionCount: connCount,
    nodeCount,
    comboCount,
    apiKeyCount: keyCount,
  };
}

// ──────────────── Export-All helpers (for /api/db-backups/exportAll) ────────────────

export interface ExportAllRows {
  settings: Record<string, string>;
  combos: unknown[];
  providers: unknown[];
  apiKeys: unknown[];
  reasoningRoutingRules: unknown[];
}

/**
 * Reads summary rows used by the exportAll backup route.
 *
 * - settings:  key_value table excluding dashboard session records (key → value map)
 * - combos:    full combos table
 * - providers: provider_connections rows, **excluding sensitive credentials**
 *              (id, provider, name, auth_type, is_active, email, created_at only)
 * - apiKeys:   api_keys metadata (id, name, prefix, machine_id, created_at).
 *              System keys have a blank prefix. Other keys retain their first 8 stored chars.
 *
 * Each category is wrapped in a try/catch so a missing table never aborts the
 * entire export — consistent with the original inline behaviour.
 */
export function exportAllSummaryRows(): ExportAllRows {
  const db = getDbInstance();

  const settings: Record<string, string> = {};
  try {
    // Session records are not settings, and an OIDC one holds an encrypted refresh token.
    const rows = db
      .prepare("SELECT key, value FROM key_value WHERE namespace <> ?")
      .all(DASHBOARD_SESSION_NAMESPACE) as { key: string; value: string }[];
    for (const row of rows) {
      settings[row.key] = row.value;
    }
  } catch {
    // key_value table might not exist
  }

  const combos: unknown[] = [];
  try {
    combos.push(...db.prepare("SELECT * FROM combos").all());
  } catch {
    // combos table might not exist
  }

  const providers: unknown[] = [];
  try {
    providers.push(
      ...db
        .prepare(
          "SELECT id, provider, name, auth_type, is_active, email, created_at FROM provider_connections"
        )
        .all()
    );
  } catch {
    // provider_connections table might not exist
  }

  const apiKeys: unknown[] = [];
  try {
    apiKeys.push(
      ...db
        .prepare(
          `SELECT id, name, CASE WHEN source = ? THEN '' ELSE substr(key, 1, 8) END AS prefix,
                  machine_id, created_at FROM api_keys`
        )
        .all(SYSTEM_API_KEY_SOURCE)
    );
  } catch {
    // api_keys table might not exist
  }

  const reasoningRoutingRules: unknown[] = [];
  try {
    reasoningRoutingRules.push(...db.prepare("SELECT * FROM reasoning_routing_rules").all());
  } catch {
    // reasoning_routing_rules table might not exist in an older backup
  }

  return { settings, combos, providers, apiKeys, reasoningRoutingRules };
}

// ──────────────── Import validation helpers (for /api/db-backups/import) ────────────────

/**
 * Queries an **already-opened** SQLite adapter for the list of table names.
 *
 * Used by the import route to validate that a candidate database contains the
 * required OmniRoute tables before replacing the live database.
 *
 * Accepting an adapter as a parameter (rather than calling getDbInstance()) is
 * intentional: the import route opens a *temporary* database for validation,
 * not the live one.
 */
export function getTableNamesFromAdapter(adapter: {
  prepare: (sql: string) => { all: () => unknown[] };
}): string[] {
  const rows = adapter.prepare("SELECT name FROM sqlite_master WHERE type='table'").all() as Array<{
    name: string;
  }>;
  return rows.map((r) => r.name);
}

/**
 * Counts rows in a set of tables from the **live** database (post-import).
 * Returns an object keyed by table name with the row count as value.
 */
export function countImportedRows(): {
  connCount: number;
  nodeCount: number;
  comboCount: number;
  keyCount: number;
} {
  const db = getDbInstance();
  const connCount =
    (db.prepare("SELECT COUNT(*) as cnt FROM provider_connections").get() as any)?.cnt || 0;
  const nodeCount =
    (db.prepare("SELECT COUNT(*) as cnt FROM provider_nodes").get() as any)?.cnt || 0;
  const comboCount = (db.prepare("SELECT COUNT(*) as cnt FROM combos").get() as any)?.cnt || 0;
  const keyCount = (db.prepare("SELECT COUNT(*) as cnt FROM api_keys").get() as any)?.cnt || 0;
  return { connCount, nodeCount, comboCount, keyCount };
}

type ReadonlyAdapterLike = {
  prepare: (sql: string) => { get: () => unknown };
};

function countTableFromAdapter(adapter: ReadonlyAdapterLike, table: string): number {
  return (adapter.prepare(`SELECT COUNT(*) as cnt FROM ${table}`).get() as CountRow)?.cnt || 0;
}

/**
 * Summarizes an **already-opened** candidate database (not the live one) for the import
 * dry run: the row counts a real import would load, plus the newest applied migration
 * version (`null` when the backup predates migration tracking). Callers must have
 * validated that the four required tables exist first.
 */
export function summarizeImportCandidate(
  adapter: ReadonlyAdapterLike,
  tableNames: string[]
): {
  connCount: number;
  nodeCount: number;
  comboCount: number;
  keyCount: number;
  schemaVersion: string | null;
} {
  let schemaVersion: string | null = null;
  if (tableNames.includes("_omniroute_migrations")) {
    const row = adapter
      .prepare(
        "SELECT version FROM _omniroute_migrations ORDER BY CAST(version AS INTEGER) DESC, version DESC LIMIT 1"
      )
      .get() as { version?: string } | undefined;
    schemaVersion = row?.version ?? null;
  }
  return {
    connCount: countTableFromAdapter(adapter, "provider_connections"),
    nodeCount: countTableFromAdapter(adapter, "provider_nodes"),
    comboCount: countTableFromAdapter(adapter, "combos"),
    keyCount: countTableFromAdapter(adapter, "api_keys"),
    schemaVersion,
  };
}
