import type { SqliteAdapter } from "./adapters/types";
import { trackDbFileUser, waitForDbFileUsers } from "./dbFileUsers";
import { DB_WORKER_TIMEOUT_MS, runDbVacuumInChild } from "./healthCheckRunner";
import {
  formatDbSize,
  isLargeDb,
  setAutoVacuumForDb,
  type AutoVacuumMode,
} from "./optimizationSettings";

/**
 * Full VACUUM in a child process, so the event loop keeps serving requests.
 *
 * SQLite holds the write lock for the whole rebuild: reads go on, writes on the main connection
 * fail. Each of those waits `busy_timeout` on the event loop first, one after another, so the
 * timeout is cut to almost nothing. A small rebuild usually ends within the normal timeout; there
 * the cut comes after a grace period, so that a write can still wait it out.
 */
const WRITE_GRACE_MS = 2_000;
const CONTENDED_BUSY_TIMEOUT_MS = 10;

declare global {
  // Shared by every bundle, like the swap guard in core.ts.
  var __omnirouteDbVacuum: { controller: AbortController; done: Promise<void> } | undefined;
}

/** The running VACUUM, or null. */
export function getActiveVacuum(): Promise<void> | null {
  return globalThis.__omnirouteDbVacuum?.done ?? null;
}

/** Kill a running VACUUM and wait for its process to exit. SQLite discards the partial rebuild. */
export async function cancelVacuum(): Promise<void> {
  const active = globalThis.__omnirouteDbVacuum;
  active?.controller.abort();
  await active?.done.catch(() => {});
}

async function vacuumInChild(
  db: SqliteAdapter,
  autoVacuum: AutoVacuumMode | null,
  automatic: boolean,
  signal: AbortSignal
): Promise<void> {
  // A reader that is still open at commit keeps the rebuilt pages in the WAL.
  const free = await waitForDbFileUsers(DB_WORKER_TIMEOUT_MS, signal);
  if (signal.aborted) throw new Error("VACUUM cancelled");
  if (!free) throw new Error("VACUUM not started: the database file is still in use");
  // The scheduler checked the size before this wait, and writes went on during it.
  if (automatic && isLargeDb(db)) {
    throw new Error(`VACUUM not started: ${formatDbSize(db)} is too large for a scheduled run`);
  }
  const busyTimeout = Number(db.pragma("busy_timeout", { simple: true }));
  const autoCheckpoint = Number(db.pragma("wal_autocheckpoint", { simple: true }));
  // The child folds the rebuilt file back. Without this, the next commit here could do it instead.
  db.pragma("wal_autocheckpoint = 0");
  const cutBusyTimeout = () => db.pragma(`busy_timeout = ${CONTENDED_BUSY_TIMEOUT_MS}`);
  if (isLargeDb(db)) cutBusyTimeout();
  const grace = setTimeout(cutBusyTimeout, WRITE_GRACE_MS);
  try {
    await trackDbFileUser(
      runDbVacuumInChild({ vacuum: true, filePath: db.name, autoVacuum }, { signal })
    );
  } finally {
    clearTimeout(grace);
    db.pragma(`busy_timeout = ${busyTimeout}`);
    db.pragma(`wal_autocheckpoint = ${autoCheckpoint}`);
  }
}

/**
 * Rebuild the database file, converting it to `autoVacuum` unless that is null. An `automatic` run
 * is refused on a large database.
 */
export async function runVacuum(
  db: SqliteAdapter,
  autoVacuum: AutoVacuumMode | null,
  automatic = false
): Promise<void> {
  if (globalThis.__omnirouteDbVacuum) throw new Error("VACUUM already in progress");
  const startedAt = Date.now();
  const sizeBefore = formatDbSize(db);
  console.log(`[DB] VACUUM started (${sizeBefore})`);
  try {
    if (db.driver === "sql.js" || !db.name || db.name === ":memory:") {
      // No file a second process could open.
      if (autoVacuum) setAutoVacuumForDb(db, autoVacuum);
      else db.exec("VACUUM");
    } else {
      const controller = new AbortController();
      const done = vacuumInChild(db, autoVacuum, automatic, controller.signal).finally(() => {
        globalThis.__omnirouteDbVacuum = undefined;
      });
      globalThis.__omnirouteDbVacuum = { controller, done };
      await done;
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn(
      `[DB] VACUUM failed after ${Date.now() - startedAt}ms (${sizeBefore}): ${message}`
    );
    throw error;
  }
  console.log(`[DB] VACUUM finished in ${Date.now() - startedAt}ms (${sizeBefore} before)`);
}
