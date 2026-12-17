import type { SqliteAdapter } from "../adapters/types";
import { backupDbFile } from "../backup";
import { invalidateModelCatalogCache } from "../readCache";

let batchingWrites = false;

/** The synchronous transaction owns the backup and cache bump, including nested compat writes. */
export function commitModelCatalogWrites(db: SqliteAdapter, write: () => undefined): void {
  const outer = batchingWrites;
  batchingWrites = true;
  try {
    db.immediate(write);
  } finally {
    batchingWrites = outer;
  }
  finishModelCatalogWriteWithBackup();
}

export function finishModelCatalogWriteWithBackup(): void {
  if (batchingWrites) return;
  backupDbFile("pre-write");
  invalidateModelCatalogCache();
}

export function finishModelCatalogWriteWithoutBackup(): void {
  invalidateModelCatalogCache();
}
