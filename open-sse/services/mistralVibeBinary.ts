/**
 * Resolve the `vibe-acp` executable for Mistral Vibe CLI.
 *
 * Kept in `open-sse/services/` so both the executor (`open-sse/executors/mistral-vibe/`)
 * and server diagnostics (`src/app/api/...`) can resolve the binary without
 * crossing the executor import boundary or pulling `node:fs` into client bundles.
 */

import { accessSync, constants as fsConstants, existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  DEFAULT_VIBE_ACP_BINARY,
  isAllowedVibeAcpBinaryName,
  VIBE_ACP_FIXED_LOCATIONS,
} from "../config/mistralVibe.ts";

function executable(candidate: string): boolean {
  try {
    accessSync(candidate, fsConstants.X_OK);
    return true;
  } catch {
    return false;
  }
}

export interface VibeAcpBinaryCredentials {
  providerSpecificData?: Record<string, unknown> | null;
}

/** Expand the `~` / `%APPDATA%` prefix of a fixed install location on this server. */
function expandLocation(location: string, home: string, env: NodeJS.ProcessEnv): string {
  const split = (rest: string) => rest.split(/[\\/]/).filter(Boolean);
  if (location.startsWith("%APPDATA%")) {
    const appData = env.APPDATA || path.join(home, "AppData", "Roaming");
    return path.join(appData, ...split(location.slice("%APPDATA%".length)));
  }
  if (location.startsWith("~")) return path.join(home, ...split(location.slice(1)));
  return location;
}

/** The fixed install locations, as absolute paths for this platform and home. */
export function vibeAcpFixedLocations(env: NodeJS.ProcessEnv = process.env): string[] {
  const home = os.homedir();
  const locations =
    process.platform === "win32" ? VIBE_ACP_FIXED_LOCATIONS.win32 : VIBE_ACP_FIXED_LOCATIONS.posix;
  return locations.map((location) => expandLocation(location, home, env));
}

function sameLocation(left: string, right: string): boolean {
  const a = path.resolve(left);
  const b = path.resolve(right);
  return process.platform === "win32" ? a.toLowerCase() === b.toLowerCase() : a === b;
}

/**
 * Resolve the `vibe-acp` executable, in priority order:
 *
 *   1. `providerSpecificData.acpBinary`, only when it resolves to one of the
 *      fixed install locations (any other value is ignored)
 *   2. `VIBE_ACP_BIN`, set by the operator in the server env (must name `vibe-acp[.exe]`)
 *   3. the first fixed install location that exists and is executable
 *   4. bare `vibe-acp`, letting `spawn(..., { shell: false })` resolve it through PATH
 *
 * Nothing is interpolated into a shell: the returned string is spawned with an
 * empty argv array and `shell: false` (Hard Rule #13).
 */
export function resolveVibeAcpBinary(
  credentials?: VibeAcpBinaryCredentials,
  env: NodeJS.ProcessEnv = process.env
): string {
  const locations = vibeAcpFixedLocations(env);
  const psd = (credentials?.providerSpecificData || {}) as Record<string, unknown>;
  const fromConnection = typeof psd.acpBinary === "string" ? psd.acpBinary.trim() : "";
  if (fromConnection) {
    const wanted = expandLocation(fromConnection, os.homedir(), env);
    const fixed = locations.find((location) => sameLocation(location, wanted));
    if (fixed) return fixed;
  }

  const fromEnv = (env.VIBE_ACP_BIN || "").trim();
  if (fromEnv && isAllowedVibeAcpBinaryName(fromEnv)) return fromEnv;

  for (const candidate of locations) {
    if (existsSync(candidate) && executable(candidate)) return candidate;
  }

  return DEFAULT_VIBE_ACP_BINARY;
}
