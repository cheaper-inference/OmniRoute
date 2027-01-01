import { readFileSync } from "node:fs";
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

/** The ports that this machine's server wrote, while it runs: src/lib/runtime/serverPortsFile.ts. */
export function runningServerPorts() {
  try {
    const file = join(resolveDataDir(), "server", ".ports");
    const { pid, ports } = JSON.parse(readFileSync(file, "utf8"));
    const running = Number.isInteger(pid) && pid > 0 && isPidRunning(pid);
    return running && Array.isArray(ports) ? ports.map(String) : [];
  } catch {
    return []; // No server wrote it, or it cannot be read.
  }
}
