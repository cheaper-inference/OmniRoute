import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { fork } from "node:child_process";

export const SCRUBBED_SYSTEM_API_KEY_MARKER = "scrubbed-system-key:";

const EXPORT_COPY_TIMEOUT_MS = 15 * 60_000;

/** The message the export copy worker receives. */
export type ExportCopyJob = { filePath: string; marker: string; dropHistory: boolean };

/**
 * One export copy worker per server process. The worker can hold a full staged
 * copy for up to 15 minutes and runs VACUUM, so overlapping exports would double
 * the disk and CPU cost. Routes acquire a slot before staging the copy and
 * release it once the scrub finishes; the slot covers staging + scrub, not the
 * client download, so a second export can start while the first response
 * streams but only one worker/VACUUM runs at a time. Stored on `globalThis`
 * because Next can evaluate a module once per route chunk in the same process.
 */
type ExportCopyGate = { active: boolean };

function exportCopyGate(): ExportCopyGate {
  const globals = globalThis as typeof globalThis & {
    __omnirouteExportCopyGate?: ExportCopyGate;
  };
  return (globals.__omnirouteExportCopyGate ??= { active: false });
}

/** Returns a release function, or null when another export copy is active. */
export function tryAcquireExportCopySlot(): (() => void) | null {
  const gate = exportCopyGate();
  if (gate.active) return null;
  gate.active = true;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    gate.active = false;
  };
}

function safeModuleDir(moduleUrl: string): string | null {
  try {
    return path.dirname(fileURLToPath(moduleUrl));
  } catch {
    return null;
  }
}

function resolveExportCopyWorker(): { workerFile: string; execArgv: string[] } {
  const moduleDir = safeModuleDir(import.meta.url);
  const entryDir = process.argv[1] ? path.dirname(path.resolve(process.argv[1])) : process.cwd();
  const candidates = [
    moduleDir ? path.join(moduleDir, "exportCopyWorker.js") : null,
    path.join(entryDir, "src/lib/db/exportCopyWorker.js"),
    path.resolve("src/lib/db/exportCopyWorker.js"),
    moduleDir ? path.join(moduleDir, "exportCopyWorker.ts") : null,
    path.resolve("src/lib/db/exportCopyWorker.ts"),
  ];
  for (const workerFile of candidates) {
    // Explicit packaging owns these files; keep the dynamic probe opaque to Next tracing.
    if (workerFile && Reflect.apply(fs.existsSync, fs, [workerFile])) {
      return { workerFile, execArgv: workerFile.endsWith(".ts") ? ["--import", "tsx/esm"] : [] };
    }
  }
  throw new Error("Database export worker is missing");
}

/** Never stream or fall back to the unsanitized copy on worker failure. Wait for close
 * so the route can safely delete the temporary directory, including on Windows.
 * `dropHistory` also empties `usage_history` and `call_logs` in the copy (#20418). */
export async function scrubSystemApiKeySecretsInCopy(
  filePath: string,
  signal?: AbortSignal,
  options?: { dropHistory?: boolean }
): Promise<void> {
  signal?.throwIfAborted();
  const job: ExportCopyJob = {
    filePath: path.resolve(filePath),
    marker: SCRUBBED_SYSTEM_API_KEY_MARKER,
    dropHistory: options?.dropHistory === true,
  };
  const { workerFile, execArgv } = resolveExportCopyWorker();
  // The child changes cwd to load tsx, but relative WASM overrides belong to the server cwd.
  const wasm = process.env.OMNIROUTE_SQLJS_WASM_PATH?.trim();
  const env =
    wasm && !path.isAbsolute(wasm)
      ? { ...process.env, OMNIROUTE_SQLJS_WASM_PATH: path.resolve(wasm) }
      : process.env;
  await new Promise<void>((resolve, reject) => {
    const child = fork(workerFile, [], {
      cwd: path.dirname(workerFile),
      env,
      execArgv,
      stdio: ["ignore", "ignore", "ignore", "ipc"],
    });
    let scrubbed = false;
    let failed = false;
    let failureReason: string | null = null;
    let sqliteCode: string | number | null = null;
    const stop = (reason: string) => {
      // The first reason wins. A failed kill also emits "error", which must not kill again.
      if (failed) return;
      failed = true;
      failureReason = reason;
      child.kill("SIGKILL");
    };
    const timer = setTimeout(() => stop("timed out"), EXPORT_COPY_TIMEOUT_MS);
    timer.unref?.();
    const clearTimer = () => clearTimeout(timer);
    const onAbort = () => stop("aborted");
    child.on("message", (msg) => {
      scrubbed = msg === "scrubbed";
      sqliteCode = (msg as { sqliteCode?: string | number } | null)?.sqliteCode ?? null;
    });
    // Not once(): a second "error" with no listener would throw in the server process.
    child.on("error", () => {
      // Never settle early: close is the point at which the route may drop the
      // staged file and admit the next export, even after a child/IPC error.
      stop("worker error");
    });
    child.once("close", (code, exitSignal) => {
      clearTimer();
      signal?.removeEventListener("abort", onAbort);
      if (code === 0 && scrubbed && !failed) {
        resolve();
        return;
      }
      const reason =
        failureReason ??
        (exitSignal === "SIGKILL"
          ? "killed by signal"
          : scrubbed
            ? "worker exited after confirming scrub"
            : "worker exited without confirming scrub");
      // Sanitized parent-side diagnostic: the worker's stdio is ignored, so without
      // this an operator only sees a generic 500 and has no cause in the server log.
      const log = reason === "aborted" ? console.warn : console.error;
      log("[db-export] export copy worker failed", {
        reason,
        code,
        signal: exitSignal,
        sqliteCode,
      });
      reject(new Error("Database export copy preparation failed"));
    });
    signal?.addEventListener("abort", onAbort, { once: true });
    if (signal?.aborted) onAbort();
    else
      child.send(job, (error) => {
        if (error) stop("worker channel closed");
      });
  });
}
