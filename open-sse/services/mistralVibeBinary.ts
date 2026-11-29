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
import { DEFAULT_VIBE_ACP_BINARY, isAllowedVibeAcpBinaryName } from "../config/mistralVibe.ts";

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

/**
 * Resolve the `vibe-acp` executable, in priority order:
 *
 *   1. `providerSpecificData.acpBinary` — the operator's explicit override (must name `vibe-acp[.exe]`)
 *   2. `VIBE_ACP_BIN` environment variable (must name `vibe-acp[.exe]`)
 *   3. the install locations `pip`/`uv`/`pipx` use on each platform
 *   4. bare `vibe-acp`, letting `spawn(..., { shell: false })` resolve it through PATH
 *
 * Nothing is interpolated into a shell: the returned string is spawned with an
 * empty argv array and `shell: false` (Hard Rule #13).
 */
export function resolveVibeAcpBinary(
  credentials?: VibeAcpBinaryCredentials,
  env: NodeJS.ProcessEnv = process.env
): string {
  const psd = (credentials?.providerSpecificData || {}) as Record<string, unknown>;
  const fromConnection = typeof psd.acpBinary === "string" ? psd.acpBinary.trim() : "";
  if (fromConnection && isAllowedVibeAcpBinaryName(fromConnection)) return fromConnection;

  const fromEnv = (env.VIBE_ACP_BIN || "").trim();
  if (fromEnv && isAllowedVibeAcpBinaryName(fromEnv)) return fromEnv;

  const home = os.homedir();
  const isWindows = process.platform === "win32";
  const candidates = isWindows
    ? [
        path.join(home, ".local", "bin", "vibe-acp.exe"),
        path.join(
          env.APPDATA || path.join(home, "AppData", "Roaming"),
          "uv",
          "tools",
          "mistral-vibe",
          "Scripts",
          "vibe-acp.exe"
        ),
      ]
    : [
        path.join(home, ".local", "bin", "vibe-acp"),
        path.join(home, ".local", "share", "uv", "tools", "mistral-vibe", "bin", "vibe-acp"),
        path.join(home, ".local", "pipx", "venvs", "mistral-vibe", "bin", "vibe-acp"),
        "/usr/local/bin/vibe-acp",
        "/opt/homebrew/bin/vibe-acp",
      ];

  for (const candidate of candidates) {
    if (existsSync(candidate) && executable(candidate)) return candidate;
  }

  return DEFAULT_VIBE_ACP_BINARY;
}
