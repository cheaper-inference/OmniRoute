import BetterSqlite from "better-sqlite3";
import { DatabaseSync } from "node:sqlite";
import { literal, object, union } from "zod";
import type { SqliteAdapter } from "../../../src/lib/db/adapters/types.ts";

const SQLITE_BUSY_RESULT_CODE = 5;
const BUSY_TIMEOUT_MILLISECONDS = 0;
const sqliteBusyErrorSchema = union([
  object({ code: literal("SQLITE_BUSY") }),
  object({ errcode: literal(SQLITE_BUSY_RESULT_CODE) }),
]);

export interface LockConnection {
  exec(sql: string): void;
  close(): void;
}

export function isSqliteBusyError(error: Error): boolean {
  return sqliteBusyErrorSchema.safeParse(error).success;
}

function isWriteLockAvailableOn(connection: LockConnection): boolean {
  try {
    connection.exec("BEGIN IMMEDIATE");
    connection.exec("COMMIT");
    return true;
  } catch (error) {
    if (isSqliteBusyError(error)) {
      return false;
    }
    throw error;
  } finally {
    connection.close();
  }
}

export function isWriteLockAvailableWithBetterSqlite(filePath: string): boolean {
  return isWriteLockAvailableOn(new BetterSqlite(filePath, { timeout: BUSY_TIMEOUT_MILLISECONDS }));
}

export function isWriteLockAvailableWithNodeSqlite(filePath: string): boolean {
  return isWriteLockAvailableOn(new DatabaseSync(filePath, { timeout: BUSY_TIMEOUT_MILLISECONDS }));
}

export function hasWriteLockDuringImmediate(
  adapter: SqliteAdapter,
  isWriteLockAvailable: (filePath: string) => boolean,
  filePath: string
): boolean {
  let isAvailable = true;
  adapter.immediate(() => {
    isAvailable = isWriteLockAvailable(filePath);
  });
  return !isAvailable;
}
