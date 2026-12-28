/**
 * worker_threads entry for allowlisted queries in readQueries.ts.
 * Loaded natively without tsx: import only builtins, better-sqlite3, and leaf .ts modules.
 */
import { createRequire } from "node:module";
import { parentPort } from "node:worker_threads";

import { executeReadQuery, type ReadQueryName, type ReadQueryParams } from "./readQueries.ts";

export type ReadQueryRequest = {
  filePath: string;
  name: ReadQueryName;
  params?: ReadQueryParams;
};
export type ReadQueryReply = { ok: true; rows: unknown[] } | { ok: false; error: string };

type ReadOnlyDatabase = {
  prepare(sql: string): { all(...params: unknown[]): unknown[] };
  close(): void;
};

function runOnce(request: ReadQueryRequest): ReadQueryReply {
  let db: ReadOnlyDatabase | null = null;
  try {
    const Database = createRequire(import.meta.url)("better-sqlite3") as new (
      filePath: string,
      options: { readonly: boolean; fileMustExist: boolean; timeout: number }
    ) => ReadOnlyDatabase;
    db = new Database(request.filePath, { readonly: true, fileMustExist: true, timeout: 5_000 });
    return { ok: true, rows: executeReadQuery(db, request.name, request.params) };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.name : "Error" };
  } finally {
    try {
      db?.close();
    } catch {
      /* The reply already carries the result or the original failure. */
    }
  }
}

parentPort?.once("message", (request: ReadQueryRequest) => {
  parentPort?.postMessage(runOnce(request));
});
