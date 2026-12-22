import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { fork } from "node:child_process";

export const SCRUBBED_SYSTEM_API_KEY_MARKER = "scrubbed-system-key:";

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
 * so the route can safely delete the temporary directory, including on Windows. */
export async function scrubSystemApiKeySecretsInCopy(
  filePath: string,
  signal?: AbortSignal
): Promise<void> {
  signal?.throwIfAborted();
  const stagedCopy = path.resolve(filePath);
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
      timeout: 15 * 60_000,
      killSignal: "SIGKILL",
    });
    let scrubbed = false;
    let failed = false;
    const stop = () => {
      failed = true;
      child.kill("SIGKILL");
    };
    child.on("message", (msg) => {
      scrubbed = msg === "scrubbed";
    });
    child.once("error", () => {
      failed = true;
    });
    child.once("close", (code) => {
      signal?.removeEventListener("abort", stop);
      if (code === 0 && scrubbed && !failed) resolve();
      else reject(new Error("Database export copy preparation failed"));
    });
    signal?.addEventListener("abort", stop, { once: true });
    if (signal?.aborted) stop();
    else
      child.send({ filePath: stagedCopy, marker: SCRUBBED_SYSTEM_API_KEY_MARKER }, (error) => {
        if (error) stop();
      });
  });
}
