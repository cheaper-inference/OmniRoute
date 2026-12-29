declare global {
  // Shared by every bundle, like the swap guard in core.ts.
  var __omnirouteDbVacuum: { controller: AbortController; done: Promise<void> } | undefined;
}

/** The running VACUUM, or null. */
export function getActiveVacuum(): Promise<void> | null {
  return globalThis.__omnirouteDbVacuum?.done ?? null;
}

export function isBusyError(err: unknown): boolean {
  const details = err as { code?: unknown; errcode?: unknown; message?: unknown } | null;
  const code = details?.code ?? details?.errcode;
  // better-sqlite3 / bun:sqlite expose the symbolic code; node:sqlite exposes the numeric one.
  if (typeof code === "string" && /^SQLITE_(BUSY|LOCKED)/.test(code)) return true;
  if (code === 5 || code === 6) return true; // SQLITE_BUSY / SQLITE_LOCKED
  const message = err instanceof Error ? err.message : String(details?.message ?? err);
  return /database is locked|SQLITE_BUSY|SQLITE_LOCKED/i.test(message);
}

/**
 * Run a write that must not be lost. If it fails because a VACUUM holds the write lock, wait for the
 * VACUUM to end and run it again.
 */
export async function retryAfterVacuum<T>(write: () => T | Promise<T>): Promise<T> {
  for (;;) {
    const vacuum = getActiveVacuum();
    try {
      return await write();
    } catch (error) {
      if (!vacuum || !isBusyError(error)) throw error;
      await vacuum.catch(() => {});
    }
  }
}

/**
 * Run a small write that the request can do without. While a VACUUM holds the write lock it is
 * skipped and the result is undefined.
 */
export function skipDuringVacuum<T>(write: () => T): T | undefined {
  try {
    return write();
  } catch (error) {
    if (!getActiveVacuum() || !isBusyError(error)) throw error;
    return undefined;
  }
}

/**
 * Wait for a running VACUUM, at most `maxMs`. False when it is still running, or when shutdown
 * cancelled it: the database is about to close.
 */
export async function waitForVacuum(maxMs: number): Promise<boolean> {
  const vacuum = globalThis.__omnirouteDbVacuum;
  if (!vacuum) return true;
  let timer: NodeJS.Timeout | undefined;
  const timeout = new Promise<boolean>((resolve) => {
    timer = setTimeout(() => resolve(false), maxMs);
  });
  const ended = vacuum.done.catch(() => {}).then(() => !vacuum.controller.signal.aborted);
  return Promise.race([ended, timeout]).finally(() => clearTimeout(timer));
}
