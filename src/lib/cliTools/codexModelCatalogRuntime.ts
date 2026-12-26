import { execFile } from "child_process";
import { promisify } from "util";
import {
  ensureCliLookupPaths,
  getCliToolCommandCandidates,
  getLookupEnv,
  locateCommandCandidate,
  shouldUseShellForCommand,
} from "@/shared/services/cliRuntime";

import type { CodexModelCatalog } from "./codexModelCatalog";

const execFileAsync = promisify(execFile);

// Codex validates `model_catalog_json` entries strictly, and every bundled entry
// carries a version-specific system prompt (base_instructions / model_messages).
// OmniRoute entries are therefore cloned from the installed Codex's own bundled
// catalog, never synthesized.
const BUNDLED_CATALOG_ARGS = ["debug", "models", "--bundled"];
const BUNDLED_CATALOG_TIMEOUT_MS = 15_000;
// The bundled dump is ~450 KB and grows with every Codex release.
const BUNDLED_CATALOG_MAX_BUFFER = 16 * 1024 * 1024;

async function runCodex(codexHome: string, args: string[], timeout: number): Promise<string> {
  await ensureCliLookupPaths();
  const env = getLookupEnv();
  const commands = getCliToolCommandCandidates("codex");
  const hasEnvOverride = !!String(process.env.CLI_CODEX_BIN || "").trim();
  const located = await locateCommandCandidate(commands, env, hasEnvOverride ? undefined : "codex");
  if (!located.installed || !located.commandPath || located.reason === "not_executable") {
    throw new Error(`Codex CLI not available (${located.reason || "not_found"})`);
  }

  // Windows .cmd/.bat wrappers require cmd.exe; arguments are fixed by the caller.
  const { stdout } = await execFileAsync(located.commandPath, args, {
    windowsHide: true,
    env: { ...env, CODEX_HOME: codexHome },
    timeout,
    maxBuffer: BUNDLED_CATALOG_MAX_BUFFER,
    ...(shouldUseShellForCommand(located.commandPath) ? { shell: true } : {}),
  });
  return String(stdout);
}

/**
 * Load Codex's bundled model catalog by running the installed CLI
 * (`codex debug models --bundled`). Throws when Codex is not runnable, is too old to
 * have the subcommand, or prints something that is not a catalog.
 *
 * `codexHome` pins `CODEX_HOME` for the child so it reads the same directory OmniRoute
 * writes the config into.
 */
export async function loadBundledCodexCatalog(codexHome: string): Promise<CodexModelCatalog> {
  const stdout = await runCodex(codexHome, BUNDLED_CATALOG_ARGS, BUNDLED_CATALOG_TIMEOUT_MS);
  const parsed = JSON.parse(stdout);
  if (!Array.isArray(parsed?.models) || parsed.models.length === 0) {
    throw new Error("Codex bundled catalog has no models");
  }
  return parsed as CodexModelCatalog;
}

/** Reload the catalog in an existing daemon without starting a new one. */
export async function restartRunningCodexDaemon(codexHome: string): Promise<boolean> {
  try {
    const version = await runCodex(codexHome, ["app-server", "daemon", "version"], 15_000);
    const state = JSON.parse(version) as { status?: string; appServer?: { status?: string } };
    if ((state?.appServer?.status ?? state?.status) !== "running") return false;
    await runCodex(codexHome, ["app-server", "daemon", "restart"], 30_000);
    return true;
  } catch {
    return false;
  }
}
