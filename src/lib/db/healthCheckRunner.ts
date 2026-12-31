import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { fork } from "node:child_process";
import type { DbHealthCheckResult, PagerCorruptionNote } from "./healthCheck";
import type { AutoVacuumMode } from "./optimizationSettings";

/** Both jobs read the whole file: minutes on a large database or a slow disk. */
export const DB_WORKER_TIMEOUT_MS = 30 * 60_000;
/** Stopping a VACUUM throws its work away after writes have failed for all that time. */
const VACUUM_TIMEOUT_MS = 24 * 60 * 60_000;

export interface DbHealthJob {
  filePath: string;
  autoRepair: boolean;
  skipIntegrityCheck: boolean;
  backupDir: string;
  pagerCorruption: PagerCorruptionNote | null;
}

export interface DbVacuumJob {
  vacuum: true;
  filePath: string;
  /** Mode to convert the file to, or null to keep the current one. */
  autoVacuum: AutoVacuumMode | null;
}

/** `error` is a SQLite code only: messages can carry paths. */
export type DbVacuumReply = { vacuumed: true } | { vacuumed: false; error: string };

/**
 * `skipIntegrityCheck` (#13149): a caller may waive the integrity scan — the dashboard
 * poll does. It is part of the job identity, so a waived scan is never replayed from the
 * cache to a caller that asked for a full one (the reverse direction is safe).
 */
export function createDbHealthCoordinator(
  execute: (autoRepair: boolean, skipIntegrityCheck: boolean) => Promise<DbHealthCheckResult>,
  options: { now?: () => number; cacheMs?: number } = {}
) {
  const now = options.now ?? Date.now;
  const cacheMs = options.cacheMs ?? 60_000;
  let stopping = false;
  let active: {
    autoRepair: boolean;
    skipIntegrityCheck: boolean;
    promise: Promise<DbHealthCheckResult>;
  } | null = null;
  const cached = new Map<boolean, { result: DbHealthCheckResult; expires: number }>();
  let generation = 0;
  return {
    get busy(): boolean {
      return active !== null;
    },
    invalidate(): void {
      cached.clear();
      generation++;
    },
    async stop(cancel: () => void): Promise<void> {
      stopping = true;
      cached.clear();
      generation++;
      cancel();
      await active?.promise.catch(() => {});
    },
    run(autoRepair: boolean, skipIntegrityCheck = false): Promise<DbHealthCheckResult> {
      if (stopping) return Promise.reject(new Error("Database health checks are stopping"));
      if (active) {
        // A run that DID scan integrity satisfies a caller that was willing to skip it,
        // never the reverse (#13149) — so only widen, never narrow, the in-flight job.
        return active.autoRepair === autoRepair &&
          (active.skipIntegrityCheck === skipIntegrityCheck || !active.skipIntegrityCheck)
          ? active.promise
          : Promise.reject(new Error("Database health check already in progress"));
      }
      if (!autoRepair) {
        const hit = [cached.get(false), skipIntegrityCheck ? cached.get(true) : undefined].find(
          (entry) => entry && now() < entry.expires
        );
        if (hit) return Promise.resolve(hit.result);
      }
      if (autoRepair) cached.clear();
      else cached.delete(skipIntegrityCheck);
      const startedGeneration = generation;
      let resolve!: (result: DbHealthCheckResult) => void;
      let reject!: (error: unknown) => void;
      const promise = new Promise<DbHealthCheckResult>((yes, no) => {
        resolve = yes;
        reject = no;
      });
      active = { autoRepair, skipIntegrityCheck, promise };
      const succeed = (result: DbHealthCheckResult) => {
        // Keep light/full diagnoses separate: waived scans never satisfy full requests.
        if (!autoRepair && generation === startedGeneration && !stopping) {
          cached.set(skipIntegrityCheck, { result, expires: now() + cacheMs });
        }
        active = null;
        resolve(result);
      };
      const fail = (error: unknown) => {
        active = null;
        reject(error);
      };
      try {
        execute(autoRepair, skipIntegrityCheck).then(succeed, fail);
      } catch (error) {
        fail(error);
      }
      return promise;
    },
  };
}

function safeModuleDir(moduleUrl: string): string | null {
  try {
    return path.dirname(fileURLToPath(moduleUrl));
  } catch {
    return null;
  }
}

export function resolveDbHealthWorker(): { workerFile: string; execArgv: string[] } {
  const moduleDir = safeModuleDir(import.meta.url);
  const entryDir = process.argv[1] ? path.dirname(path.resolve(process.argv[1])) : process.cwd();
  const candidates = [
    moduleDir ? path.join(moduleDir, "healthCheckWorker.js") : null,
    path.join(entryDir, "src/lib/db/healthCheckWorker.js"),
    path.resolve("src/lib/db/healthCheckWorker.js"),
    moduleDir ? path.join(moduleDir, "healthCheckWorker.ts") : null,
    path.resolve("src/lib/db/healthCheckWorker.ts"),
  ];
  for (const workerFile of candidates) {
    // Explicit packaging owns these files; keep the dynamic probe opaque to Next tracing.
    if (workerFile && Reflect.apply(fs.existsSync, fs, [workerFile])) {
      return { workerFile, execArgv: workerFile.endsWith(".ts") ? ["--import", "tsx/esm"] : [] };
    }
  }
  throw new Error("Database health worker is missing");
}

function isHealthResult(value: unknown): value is DbHealthCheckResult {
  if (!value || typeof value !== "object") return false;
  const result = value as Partial<DbHealthCheckResult>;
  return (
    typeof result.isHealthy === "boolean" &&
    Array.isArray(result.issues) &&
    typeof result.checkedAt === "string" &&
    typeof result.repairedCount === "number" &&
    typeof result.backupCreated === "boolean" &&
    typeof result.autoRepair === "boolean" &&
    typeof result.driver?.name === "string" &&
    typeof result.driver?.degraded === "boolean"
  );
}

interface DbWorkerOptions {
  workerFile?: string;
  execArgv?: string[];
  timeoutMs?: number;
  signal?: AbortSignal;
}

/** Fork the worker for one job. `accept` returns the result, or throws to fail the job. */
async function runDbWorker<T>(
  label: string,
  job: DbHealthJob | DbVacuumJob,
  accept: (message: unknown) => T,
  options: DbWorkerOptions
): Promise<T> {
  if (options.signal?.aborted) throw new Error(`${label} cancelled`);
  const resolved = options.workerFile
    ? { workerFile: options.workerFile, execArgv: options.execArgv ?? [] }
    : resolveDbHealthWorker();
  return new Promise((resolve, reject) => {
    const child = fork(resolved.workerFile, [], {
      execArgv: resolved.execArgv,
      stdio: ["ignore", "ignore", "ignore", "ipc"],
    });
    let result: { value: T } | null = null;
    let failure: Error | null = null;
    const cancel = () => {
      failure = new Error(`${label} cancelled`);
      child.kill("SIGKILL");
    };
    options.signal?.addEventListener("abort", cancel, { once: true });
    if (options.signal?.aborted) cancel();
    const timer = setTimeout(() => {
      failure = new Error(`${label} worker timed out`);
      child.kill("SIGKILL");
    }, options.timeoutMs ?? DB_WORKER_TIMEOUT_MS);
    child.on("message", (message: unknown) => {
      try {
        result = { value: accept(message) };
      } catch (error) {
        failure = error as Error;
      }
    });
    child.on("error", () => {
      failure = new Error(`${label} worker failed to start`);
    });
    child.once("close", (code) => {
      clearTimeout(timer);
      options.signal?.removeEventListener("abort", cancel);
      if (!failure && code === 0 && result) resolve(result.value);
      else reject(failure ?? new Error(`${label} worker exited without a result`));
    });
    child.send(job, (error) => {
      if (error) {
        failure = new Error(`${label} worker communication failed`);
        child.kill("SIGKILL");
      }
    });
  });
}

export function runDbHealthInChild(
  job: DbHealthJob,
  options: DbWorkerOptions = {}
): Promise<DbHealthCheckResult> {
  const accept = (message: unknown) => {
    if (isHealthResult(message) && message.autoRepair === job.autoRepair) return message;
    throw new Error("Database health worker failed");
  };
  return runDbWorker("Database health check", job, accept, options);
}

export async function runDbVacuumInChild(
  job: DbVacuumJob,
  options: DbWorkerOptions = {}
): Promise<void> {
  const accept = (message: unknown) => {
    const reply = message as DbVacuumReply;
    if (reply.vacuumed === false) throw new Error(`VACUUM failed: ${reply.error}`);
  };
  await runDbWorker("VACUUM", job, accept, { timeoutMs: VACUUM_TIMEOUT_MS, ...options });
}
