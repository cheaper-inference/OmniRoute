/**
 * worker_threads entry for allowlisted queries in readQueries.ts.
 * Loaded natively without tsx: import only builtins, better-sqlite3, and leaf .ts modules.
 */
import { createRequire } from "node:module";
import { parentPort } from "node:worker_threads";

import { executeReadQuery, type ReadQueryName, type ReadQueryParams } from "./readQueries.ts";

export type ReadQueryItem = {
  name: ReadQueryName;
  params?: ReadQueryParams;
};

export type ReadQueryRequest =
  | {
      filePath: string;
      name: ReadQueryName;
      params?: ReadQueryParams;
    }
  | {
      filePath: string;
      queries: ReadQueryItem[];
    };

export type ReadQueryReply =
  { ok: true; rows: unknown[] } | { ok: true; results: unknown[][] } | { ok: false; error: string };

type ReadOnlyDatabase = {
  prepare(sql: string): { all(...params: unknown[]): unknown[] };
  exec(sql: string): unknown;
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
    if ("queries" in request) {
      // One moment for the whole batch. Closing the connection ends the transaction.
      db.exec("BEGIN");
      return {
        ok: true,
        results: request.queries.map((q) => executeReadQuery(db!, q.name, q.params)),
      };
    }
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
