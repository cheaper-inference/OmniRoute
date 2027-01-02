/**
 * Runs allowlisted readQueries.ts statements off the event loop in a worker thread (#17944).
 * Falls back to the main connection when a worker cannot open the DB or fails, never on slowness.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Worker } from "node:worker_threads";

import { DbRestoreInProgressError, getDbInstance } from "./core";
import { trackDbFileUser } from "./dbFileUsers";
import { executeReadQuery, type ReadQueryName, type ReadQueryParams } from "./readQueries";
import type { ReadQueryItem, ReadQueryReply, ReadQueryRequest } from "./readQueryWorker";

const WORKER_FILE = "readQueryWorker";

function resolveReadQueryWorker(): string {
  let moduleDir: string | null = null;
  try {
    moduleDir = path.dirname(fileURLToPath(import.meta.url));
  } catch {
    /* A bundled module may have no file URL; entry/cwd candidates still apply. */
  }
  const entryDir = process.argv[1] ? path.dirname(path.resolve(process.argv[1])) : null;
  const rel = path.join("src", "lib", "db");
  const found = [
    moduleDir && path.join(moduleDir, `${WORKER_FILE}.js`),
    entryDir && path.join(entryDir, rel, `${WORKER_FILE}.js`),
    path.resolve(rel, `${WORKER_FILE}.js`),
    moduleDir && path.join(moduleDir, `${WORKER_FILE}.ts`),
    path.resolve(rel, `${WORKER_FILE}.ts`),
  ].find(
    // Explicit packaging copies the worker; keep the probe opaque to Next's build tracer.
    (candidate): candidate is string =>
      Boolean(candidate && Reflect.apply(fs.existsSync, fs, [candidate]))
  );
  if (!found) throw new Error("Read query worker is missing");
  return found;
}

function runWorkerRequest<T>(
  request: ReadQueryRequest,
  extract: (reply: ReadQueryReply) => T | undefined
): Promise<T> {
  if (globalThis.__omnirouteDbSwapInProgress) throw new DbRestoreInProgressError();
  // Reflect.construct keeps Next/Turbopack from tracing the runtime-selected worker path.
  const worker = Reflect.construct(Worker, [pathToFileURL(resolveReadQueryWorker())]) as Worker;
  void trackDbFileUser(new Promise<void>((resolve) => worker.once("exit", () => resolve())));
  return new Promise<T>((resolve, reject) => {
    const fail = (reason: string) => reject(new Error(`Read query worker ${reason}`));
    worker.once("message", (reply: ReadQueryReply) => {
      const result = reply?.ok === true ? extract(reply) : undefined;
      if (result !== undefined) resolve(result);
      else fail(`failed: ${reply?.ok === false ? reply.error : "no reply"}`);
    });
    worker.once("error", (err) => fail(`failed: ${err instanceof Error ? err.name : "Error"}`));
    worker.once("exit", () => fail("exited without a result"));
    worker.postMessage(request);
  }).finally(() => {
    void worker.terminate().catch(() => {});
  });
}

/** One query in one short-lived worker. No time limit: SQLite cannot be interrupted. */
export async function runReadQueryInWorker(
  filePath: string,
  name: ReadQueryName,
  params?: ReadQueryParams
): Promise<unknown[]> {
  return runWorkerRequest({ filePath, name, params }, (reply) =>
    reply.ok && "rows" in reply ? reply.rows : undefined
  );
}

/** Multiple allowlisted queries in a single worker connection. */
export async function runReadQueriesInWorker(
  filePath: string,
  queries: ReadQueryItem[]
): Promise<unknown[][]> {
  return runWorkerRequest({ filePath, queries }, (reply) =>
    reply.ok && "results" in reply ? reply.results : undefined
  );
}

/** The database file a worker can open, or null when only the main connection can answer. */
export function getReadQueryWorkerTarget(): string | null {
  const db = getDbInstance();
  if (db.driver !== "better-sqlite3" || !db.open || !db.name || db.name === ":memory:") return null;
  return db.name;
}

let runner: typeof runReadQueryInWorker = runReadQueryInWorker;

/** Test seam: replace the worker runner (null restores it). */
export function __setReadQueryRunnerForTests(next: typeof runReadQueryInWorker | null): void {
  runner = next ?? runReadQueryInWorker;
}

/** Rows of a listed query, read off the event loop whenever a worker can answer. */
export async function runReadQuery<Row>(
  name: ReadQueryName,
  params?: ReadQueryParams
): Promise<Row[]> {
  const flag = process.env.OMNIROUTE_DASHBOARD_QUERIES_OFF_THREAD?.trim().toLowerCase() ?? "";
  const filePath = flag !== "false" && flag !== "0" ? getReadQueryWorkerTarget() : null;
  if (filePath) {
    try {
      return (await runner(filePath, name, params)) as Row[];
    } catch (err) {
      console.warn(`[DB] ${name} falls back to the event loop:`, (err as Error).message);
    }
  }
  return executeReadQuery(getDbInstance(), name, params) as Row[];
}

/** Rows of multiple listed queries, read sequentially in one worker whenever possible. */
export async function runReadQueries(queries: ReadQueryItem[]): Promise<unknown[][]> {
  const flag = process.env.OMNIROUTE_DASHBOARD_QUERIES_OFF_THREAD?.trim().toLowerCase() ?? "";
  const filePath = flag !== "false" && flag !== "0" ? getReadQueryWorkerTarget() : null;
  if (filePath) {
    try {
      if (runner === runReadQueryInWorker) {
        return await runReadQueriesInWorker(filePath, queries);
      }
      const results: unknown[][] = [];
      for (const query of queries) {
        results.push(await runner(filePath, query.name, query.params));
      }
      return results;
    } catch (err) {
      console.warn(
        `[DB] ${queries.map((q) => q.name).join(",")} falls back to the event loop:`,
        (err as Error).message
      );
    }
  }
  const db = getDbInstance();
  return queries.map((query) => executeReadQuery(db, query.name, query.params));
}

/**
 * Single flight for one read. A caller that stops waiting gets an error while the run goes on,
 * so later callers join it instead of starting a second scan.
 *
 * - `waitMs`: how long a caller waits when there is no previous result.
 * - `staleAfterMs`: keep the last result, and return it when the next run takes longer than this
 *   (0: at once). Omitted: results are not kept.
 * - `reuseMs`: return a kept result younger than this without a new run.
 * - `maxAgeMs`: never return a kept result older than this; wait for the run instead. Omitted: no limit.
 */
export function createSharedRead<T>() {
  let source: unknown = null;
  let inflight: Promise<T> | null = null;
  let last: { value: T; at: number } | null = null;

  const reset = () => {
    inflight = null;
    last = null;
  };

  // Judged at the moment a slow run would hand it out, not when the caller arrives.
  const keptResult = (staleAfterMs?: number, maxAgeMs = Infinity) =>
    last && staleAfterMs !== undefined && Date.now() + staleAfterMs - last.at <= maxAgeMs
      ? last
      : null;

  return {
    reset,
    async read(
      run: () => Promise<T>,
      options: {
        waitMs?: number;
        staleAfterMs?: number;
        reuseMs?: number;
        maxAgeMs?: number;
      } = {}
    ): Promise<T> {
      const { waitMs = 120_000, staleAfterMs, reuseMs = 0 } = options;
      // A reopened or restored database must not answer with the old one's rows.
      const db = getDbInstance();
      if (db !== source) {
        reset();
        source = db;
      }
      const keep = staleAfterMs !== undefined;
      const previous = keptResult(staleAfterMs, options.maxAgeMs);
      if (previous && Date.now() - previous.at < reuseMs) return previous.value;
      if (!inflight) {
        const current: Promise<T> = Promise.resolve()
          .then(run)
          .then(
            (value) => {
              if (inflight === current) last = keep ? { value, at: Date.now() } : null;
              return value;
            },
            (err: unknown) => {
              if (inflight === current) last = null;
              throw err;
            }
          )
          .finally(() => {
            if (inflight === current) inflight = null;
          });
        current.catch(() => {});
        inflight = current;
      }
      if (previous && staleAfterMs === 0) return previous.value;
      const timeoutMs = previous && staleAfterMs !== undefined ? staleAfterMs : waitMs;
      let timer: ReturnType<typeof setTimeout> | undefined;
      return Promise.race([
        inflight,
        new Promise<T>((resolve, reject) => {
          timer = setTimeout(
            () =>
              previous ? resolve(previous.value) : reject(new Error("Read query is still running")),
            timeoutMs
          );
        }),
      ]).finally(() => clearTimeout(timer));
    },
  };
}
