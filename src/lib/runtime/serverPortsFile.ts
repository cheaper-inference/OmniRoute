import fs from "node:fs";
import path from "node:path";

import { resolveDataDir } from "@/lib/dataPaths";

import { getRuntimePorts } from "./ports";

// The CLI signs in with the machine token only to a server that it knows is this one. Each port of
// a running server is an empty file, `<DATA_DIR>/server/.ports/<pid>-<port>`, so servers that share
// DATA_DIR keep their own. `runningServerPorts` in bin/cli/utils/serverPorts.mjs reads the names.
const recordsDir = () => path.join(resolveDataDir(), "server", ".ports");

/** Records the port that this server starts on. Call it once, before any recordServerPort. */
export function recordServerStart(): void {
  for (const name of readNames()) {
    if (!isAnotherServer(Number(name.split("-")[0]))) remove(path.join(recordsDir(), name));
  }
  // PORT is the one that Next.js listens on, in every way of starting the server.
  recordServerPort(Number(process.env.PORT) || getRuntimePorts().dashboardPort);
}

/** Records one more port that this server listens on. */
export function recordServerPort(port: number): void {
  const file = path.join(recordsDir(), `${process.pid}-${port}`);
  try {
    fs.mkdirSync(recordsDir(), { recursive: true });
    fs.writeFileSync(file, "");
  } catch {
    console.warn(
      "[STARTUP] Could not write the server ports in DATA_DIR. On a port other than 20128, the CLI needs PORT or an API key."
    );
    return;
  }
  process.once("exit", () => remove(file));
}

function readNames(): string[] {
  try {
    return fs.readdirSync(recordsDir());
  } catch {
    return [];
  }
}

/** False for a server that is gone, and for an earlier one that had the pid of this process. */
function isAnotherServer(pid: number): boolean {
  if (!pid || pid === process.pid) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

function remove(file: string): void {
  try {
    fs.rmSync(file, { force: true });
  } catch {
    // It stays there; the CLI checks that the pid runs.
  }
}
