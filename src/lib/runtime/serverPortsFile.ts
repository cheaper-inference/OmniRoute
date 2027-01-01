import fs from "node:fs";
import path from "node:path";

import { resolveDataDir } from "@/lib/dataPaths";

import { getRuntimePorts } from "./ports";

/**
 * Writes the ports this server is on, for the CLI: it signs in with the machine token only to a
 * server that it knows is this one. `runningServerPorts` in bin/cli/utils/serverPorts.mjs reads the file.
 */
export function recordServerPorts(): void {
  const { apiPort, dashboardPort } = getRuntimePorts();
  // PORT is the one that Next.js listens on, in every way of starting the server.
  const ports = [...new Set([Number(process.env.PORT) || dashboardPort, apiPort])];
  const record = JSON.stringify({ pid: process.pid, ports });
  const file = path.join(resolveDataDir(), "server", ".ports");
  const before = readRecord(file);
  if (!writeRecord(file, record)) {
    console.warn(
      "[STARTUP] Could not write the server ports in DATA_DIR. On a port other than 20128, the CLI needs PORT or an API key."
    );
    return;
  }
  // Another server can use the same DATA_DIR: one that started later keeps its record, and one that
  // was already on gets its own back, for example when this one finds the port taken.
  process.once("exit", () => {
    if (readRecord(file) === record) writeRecord(file, before);
  });
}

function writeRecord(file: string, record: string): boolean {
  try {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, record);
    return true;
  } catch {
    return false;
  }
}

function readRecord(file: string): string {
  try {
    return fs.readFileSync(file, "utf8");
  } catch {
    return "";
  }
}
