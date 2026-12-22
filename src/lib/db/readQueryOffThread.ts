/**
 * Runs the heavy aggregates listed in readQueries.ts off the event loop (#17944).
 *
 * better-sqlite3 is synchronous: a statement that scans a large table on the main connection
 * stops every /v1 stream and /healthz until it returns. `runReadQuery` runs it in a worker
 * thread on its own read-only connection instead, and `createSharedRead` lets concurrent
 * callers share one run.
 *
 * If the database cannot be opened from a worker (other driver, in-memory) or the worker
 * fails, the same statement runs on the main connection, as before. Slowness is never a
 * reason for that: a query too slow for the caller would hold the event loop just as long.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Worker } from "node:worker_threads";

import { getDbInstance } from "./core";
import { executeReadQuery, type ReadQueryName, type ReadQueryParams } from "./readQueries";
import type { ReadQueryReply, ReadQueryRequest } from "./readQueryWorker";

const DEFAULT_WAIT_MS = 120_000;
const WORKER_BUSY_TIMEOUT_MS = 5_000;
const WORKER_FILE = "readQueryWorker";

type ReadQueryRunner = (
  filePath: string,
  name: ReadQueryName,
  params?: ReadQueryParams
) => Promise<unknown[]>;

function fileExistsAtRuntime(candidate: string): boolean {
  // Explicit packaging copies the worker; keep the probe opaque to Next's build tracer.
  return Reflect.apply(fs.existsSync, fs, [candidate]) as boolean;
}

function resolveReadQueryWorker(): string {
  let moduleDir: string | null = null;
  try {
    moduleDir = path.dirname(fileURLToPath(import.meta.url));
  } catch {
    /* A bundled module may have no file URL; the other candidates still apply. */
  }
  const cwd = process.cwd();
  const entryFile = process.argv[1];
  const rel = path.join("src", "lib", "db");
  const candidates = [
    moduleDir ? path.join(moduleDir, `${WORKER_FILE}.js`) : null,
    entryFile ? path.join(path.dirname(path.resolve(entryFile)), rel, `${WORKER_FILE}.js`) : null,
    path.resolve(cwd, rel, `${WORKER_FILE}.js`),
    moduleDir ? path.join(moduleDir, `${WORKER_FILE}.ts`) : null,
    path.resolve(cwd, rel, `${WORKER_FILE}.ts`),
  ].filter((candidate): candidate is string => candidate !== null);
  const found = candidates.find(fileExistsAtRuntime);
  if (!found) throw new Error("Read query worker is missing");
  return found;
}

/** One query in one short-lived worker. It has no time limit: SQLite cannot be interrupted. */
export async function runReadQueryInWorker(
  filePath: string,
  name: ReadQueryName,
  params?: ReadQueryParams
): Promise<unknown[]> {
  const workerFile = resolveReadQueryWorker();
  return new Promise((resolve, reject) => {
    // Reflect.construct keeps Next/Turbopack from tracing the runtime-selected worker path.
    const worker = Reflect.construct(Worker, [pathToFileURL(workerFile)]) as Worker;
    // Only the first call settles the promise; the later "exit" event is a no-op.
    const fail = (reason: string) => {
      void worker.terminate().catch(() => {});
      reject(new Error(`Read query worker ${reason}`));
    };
    worker.once("message", (reply: ReadQueryReply) => {
      if (reply?.ok !== true) return fail(`failed: ${reply?.error ?? "no reply"}`);
      void worker.terminate().catch(() => {});
      resolve(reply.rows);
    });
    worker.once("error", (err) => fail(`failed: ${err instanceof Error ? err.name : "Error"}`));
    worker.once("exit", () => fail("exited without a result"));
    const request: ReadQueryRequest = {
      filePath,
      busyTimeoutMs: WORKER_BUSY_TIMEOUT_MS,
      name,
      params,
    };
    worker.postMessage(request);
  });
}

/** The database file a worker can open, or null when only the main connection can answer. */
export function getReadQueryWorkerTarget(): string | null {
  const db = getDbInstance();
  if (db.driver !== "better-sqlite3" || !db.open || !db.name || db.name === ":memory:") return null;
  return db.name;
}

let runner: ReadQueryRunner = runReadQueryInWorker;

/** Test seam: replace the worker runner (null restores it). */
export function __setReadQueryRunnerForTests(next: ReadQueryRunner | null): void {
  runner = next ?? runReadQueryInWorker;
}

function isOffThreadEnabled(): boolean {
  const flag = process.env.OMNIROUTE_DASHBOARD_QUERIES_OFF_THREAD?.trim().toLowerCase() ?? "";
  return flag !== "false" && flag !== "0";
}

/** Rows of a listed query, read off the event loop whenever a worker can answer. */
export async function runReadQuery<Row>(
  name: ReadQueryName,
  params?: ReadQueryParams
): Promise<Row[]> {
  const filePath = isOffThreadEnabled() ? getReadQueryWorkerTarget() : null;
  if (filePath) {
    try {
      return (await runner(filePath, name, params)) as Row[];
    } catch (err) {
      console.warn(`[DB] ${name} falls back to the event loop:`, (err as Error).message);
    }
  }
  return executeReadQuery(getDbInstance(), name, params) as Row[];
}

export interface SharedReadOptions {
  /** How long a caller waits when there is no previous result. */
  waitMs?: number;
  /**
   * Keep the last result, and return it when the next run takes longer than this
   * (0: at once). Omitted: results are not kept.
   */
  staleAfterMs?: number;
  /** Return a kept result younger than this without a new run. */
  reuseMs?: number;
}

function settleWithin<T>(work: Promise<T>, ms: number, onTimeout: () => T): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      try {
        resolve(onTimeout());
      } catch (err) {
        reject(err);
      }
    }, ms);
    work.then(resolve, reject).finally(() => clearTimeout(timer));
  });
}

/**
 * Single flight for one read. A caller that stops waiting gets an error, but the run goes on:
 * later callers join it instead of starting another scan beside it.
 */
export function createSharedRead<T>() {
  let source: unknown = null;
  let inflight: Promise<T> | null = null;
  let last: { value: T; at: number } | null = null;

  function start(run: () => Promise<T>, keep: boolean): Promise<T> {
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
    return current;
  }

  function reset(): void {
    inflight = null;
    last = null;
  }

  return {
    reset,
    async read(run: () => Promise<T>, options: SharedReadOptions = {}): Promise<T> {
      const { waitMs = DEFAULT_WAIT_MS, staleAfterMs, reuseMs = 0 } = options;
      // A reopened or restored database must not answer with the old one's rows.
      const db = getDbInstance();
      if (db !== source) {
        reset();
        source = db;
      }
      const previous = staleAfterMs === undefined ? null : last;
      if (previous && Date.now() - previous.at < reuseMs) return previous.value;
      inflight ??= start(run, staleAfterMs !== undefined);
      if (previous && staleAfterMs === 0) return previous.value;
      if (previous) return settleWithin(inflight, staleAfterMs, () => previous.value);
      return settleWithin(inflight, waitMs, () => {
        throw new Error("Read query is still running");
      });
    },
  };
}
