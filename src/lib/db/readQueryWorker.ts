/**
 * worker_threads entry for the queries listed in readQueries.ts (see readQueryOffThread.ts).
 *
 * Opens its own read-only connection, runs one named query and replies. WAL lets this
 * reader run while the main connection keeps writing, so a long scan no longer holds the
 * main event loop. Imports stay native-loadable (node builtins, the driver package and leaf
 * modules with an explicit .ts extension) because dev and test runs start this file without
 * a TypeScript loader.
 */
import { createRequire } from "node:module";
import { parentPort } from "node:worker_threads";

import { executeReadQuery, type ReadQueryName, type ReadQueryParams } from "./readQueries.ts";

export type ReadQueryRequest = {
  filePath: string;
  busyTimeoutMs: number;
  name: ReadQueryName;
  params?: ReadQueryParams;
};
export type ReadQueryReply = { ok: true; rows: unknown[] } | { ok: false; error: string };

type ReadOnlyDatabase = {
  prepare(sql: string): { all(...params: unknown[]): unknown[] };
  close(): void;
};
type DatabaseConstructor = new (
  filePath: string,
  options: { readonly: boolean; fileMustExist: boolean; timeout: number }
) => ReadOnlyDatabase;

function runOnce(request: ReadQueryRequest): ReadQueryReply {
  let db: ReadOnlyDatabase | null = null;
  try {
    const Database = createRequire(import.meta.url)("better-sqlite3") as DatabaseConstructor;
    db = new Database(request.filePath, {
      readonly: true,
      fileMustExist: true,
      timeout: request.busyTimeoutMs,
    });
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
