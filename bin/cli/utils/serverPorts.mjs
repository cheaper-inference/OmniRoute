import { readdirSync } from "node:fs";
import { join } from "node:path";
import { resolveDataDir } from "../data-dir.mjs";

// The server imports this file through bin/cli/api.mjs, so nothing here may start a process.

export function isPidRunning(pid) {
  if (!pid) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

/** The ports of the servers of this machine that run now: src/lib/runtime/serverPortsFile.ts. */
export function runningServerPorts() {
  try {
    const names = readdirSync(join(resolveDataDir(), "server", ".ports"));
    const records = names.map((name) => name.split("-"));
    return records.filter(([pid]) => isPidRunning(Number(pid))).map(([, port]) => port);
  } catch {
    return []; // No server wrote it, or it cannot be read.
  }
}
