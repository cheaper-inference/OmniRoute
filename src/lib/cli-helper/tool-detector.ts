import { constants } from "node:fs";
import { access, stat } from "node:fs/promises";
import os from "node:os";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { getCurrentHermesAgentRoles } from "./config-generator/hermes-agent";
import { getHermesConfigPath } from "./config-generator/hermesHome";
import { getCliTool, listCliTools } from "../../shared/constants/cliTools";
import {
  CLI_TOOL_IDS,
  getLookupEnv,
  getCliPrimaryConfigPath,
  getCliToolCommandCandidates,
  locateCommand,
  normalizeCliToolId,
  shouldUseShellForCommand,
} from "../../shared/services/cliRuntime";
import { ensureNpmGlobalPrefix } from "../../shared/services/cliRuntimeNpmPrefix";
import { ensureLoginShellPath } from "../../shared/services/loginShellPath";
import { resolveOpencodeConfigPath } from "../../shared/services/opencodeConfigPath";

const execFileAsync = promisify(execFile);
let execFileImpl = execFileAsync;
let locateCommandImpl = locateCommand;

export function __setExecFileImpl(fn: typeof execFileAsync): void {
  execFileImpl = fn;
}

export function __setLocateCommandImpl(fn: typeof locateCommand): void {
  locateCommandImpl = fn;
}

export interface DetectedTool {
  id: string;
  name: string;
  installed: boolean;
  version?: string;
  configPath: string;
  configured: boolean;
  configContents?: string;

  // Rich per-role status for Hermes Agent
  hermesAgentRoles?: Record<
    string,
    {
      model: string;
      provider?: string;
      usingOmniRoute: boolean;
    }
  >;
}

type ToolDescriptor = { id: string; name: string; configPath: string };

// Keep the long-standing CLI status labels stable while the UI catalog uses
// marketing names (for example, "Open Claw").
const DETECTOR_NAME_OVERRIDES: Readonly<Record<string, string>> = {
  claude: "Claude Code",
  codex: "Codex CLI",
  openclaw: "OpenClaw",
};

/**
 * The detector is a read-only view over the shared runtime/UI catalogs.
 * Runtime-only entries (for example qoder) are retained, while guide-only UI
 * entries still appear with an empty config path and `installed: false`.
 */
const TOOLS: ToolDescriptor[] = Array.from(
  new Set([...listCliTools().map((tool) => tool.id), ...CLI_TOOL_IDS])
).map((id) => ({
  id,
  name: DETECTOR_NAME_OVERRIDES[id] || getCliTool(id)?.name || id,
  configPath: "",
}));

function expandHome(p: string): string {
  const home = os.homedir();
  return p.replace(/^~\//, home + "/");
}

function isConfigured(content: string, baseUrl: string): boolean {
  const normalized = baseUrl.replace(/\/+$/, "");
  const port = process.env.PORT || process.env.DASHBOARD_PORT;
  return (
    content.includes(normalized) ||
    content.includes("localhost:20128") ||
    (!!port && content.includes(`localhost:${port}`)) ||
    content.includes("OMNIROUTE_BASE_URL")
  );
}

// #968/#7279: on native Windows, npm installs CLI wrappers (claude/codex/opencode/…)
// as .cmd/.bat shims. Node's CVE-2024-27980 hardening makes execFile()/spawn() reject
// those without `shell: true`, and the `which` fallback below doesn't exist natively
// on Windows (no WSL/git-bash) — so both probes threw, both were swallowed, and an
// installed CLI was reported as absent. Reuse cliRuntime.ts's `locateCommand`
// (already win32-aware since #968: `where.exe` + `.cmd`/`.exe`/`.bat`/`.com`
// preference) for existence/path, then probe `--version` with `shell: true` when the
// resolved binary needs it. If this drifts again, check cliRuntime.ts first.
async function detectBinaryWindows(
  binary: string,
  env: NodeJS.ProcessEnv
): Promise<{ installed: boolean; version?: string }> {
  const located = await locateCommandImpl(binary, env);
  if (!located.installed || !located.commandPath) return { installed: false };

  try {
    // A .cmd/.bat shim needs cmd.exe, but `shell: true` with an argument array is what
    // Node 24 deprecates (DEP0190): it concatenates the argv onto the command line
    // instead of escaping it. Run cmd.exe ourselves with an argv array instead, so each
    // element (the path included) is quoted by Node and nothing is interpolated into a
    // shell string (Hard Rule #13).
    const useShell = shouldUseShellForCommand(located.commandPath);
    const [file, args] = useShell
      ? [
          env.ComSpec || process.env.ComSpec || "cmd.exe",
          ["/d", "/c", located.commandPath, "--version"],
        ]
      : [located.commandPath, ["--version"]];
    const { stdout } = await execFileImpl(file, args, {
      timeout: 5000,
      env,
      windowsHide: true,
    });
    return { installed: true, version: stdout.trim().replace(/^v/, "") };
  } catch {
    // Binary exists on PATH but the --version probe failed (unusual flag, slow
    // startup, etc.) — still report it as installed since locateCommand confirmed it.
    return { installed: true };
  }
}

async function getDetectorLookupEnv(): Promise<NodeJS.ProcessEnv> {
  if (os.platform() === "win32") await ensureNpmGlobalPrefix();
  else await ensureLoginShellPath();
  return getLookupEnv();
}

async function detectBinaryPosix(
  binary: string,
  env: NodeJS.ProcessEnv
): Promise<{ installed: boolean; version?: string }> {
  try {
    // SIGKILL, because a tool that handles SIGTERM (Gemini CLI) would outlive the timeout.
    const { stdout } = await execFileImpl(binary, ["--version"], {
      timeout: 5000,
      killSignal: "SIGKILL",
      env,
    });
    return { installed: true, version: stdout.trim().replace(/^v/, "") };
  } catch {
    try {
      // Try `which` as fallback (routed through execFileImpl so it stays mockable)
      const { stdout } = await execFileImpl("which", [binary], { timeout: 5000, env });
      return { installed: Boolean(stdout.trim()) };
    } catch {
      return { installed: false };
    }
  }
}

async function isBinaryPresent(binary: string, env: NodeJS.ProcessEnv): Promise<boolean> {
  // A path set by hand (CLI_*_BIN) may be relative, and must be a file that can run.
  if (process.platform !== "win32" && binary.includes("/")) {
    try {
      await access(binary, constants.X_OK);
      return (await stat(binary)).isFile();
    } catch {
      return false;
    }
  }
  return (await locateCommandImpl(binary, env)).installed;
}

interface DetectOptions {
  /** Run each tool with `--version`. `false` only looks it up on PATH. */
  version?: boolean;
}

async function detectBinary(
  name: string,
  { version: withVersion = true }: DetectOptions = {}
): Promise<{ installed: boolean; version?: string }> {
  const binaries = getCliToolCommandCandidates(name);
  if (binaries.length === 0) return { installed: false };
  const env = await getDetectorLookupEnv();

  for (const binary of binaries) {
    if (!withVersion) {
      if (await isBinaryPresent(binary, env)) return { installed: true };
      continue;
    }

    const result =
      process.platform === "win32"
        ? await detectBinaryWindows(binary, env)
        : await detectBinaryPosix(binary, env);
    if (result.installed) return result;
  }

  return { installed: false };
}

async function readConfigFile(configPath: string): Promise<string | null> {
  try {
    const { readFileSync } = await import("node:fs");
    const expanded = expandHome(configPath);
    if (!expanded) return null;
    return readFileSync(expanded, "utf-8");
  } catch {
    return null;
  }
}

export async function detectTool(
  id: string,
  options?: DetectOptions
): Promise<DetectedTool | null> {
  const canonicalId = normalizeCliToolId(id);
  const tool = TOOLS.find((t) => t.id === canonicalId);
  if (!tool) return null;

  const { installed, version } = await detectBinary(tool.id, options);
  const configPath =
    tool.id === "hermes" || tool.id === "hermes-agent"
      ? getHermesConfigPath()
      : getCliPrimaryConfigPath(tool.id) ||
        (tool.id === "opencode" ? resolveOpencodeConfigPath() : "");
  const configContents = await readConfigFile(configPath);
  const defaultPort = process.env.PORT || process.env.DASHBOARD_PORT || 20128;
  const configured =
    !!configContents && isConfigured(configContents, `http://localhost:${defaultPort}`);

  const result: DetectedTool = {
    id: canonicalId,
    name: tool.name,
    installed,
    version,
    configPath,
    configured,
    configContents: configContents ?? undefined,
  };

  // Rich per-role status only for Hermes Agent
  if (tool.id === "hermes-agent") {
    try {
      const roles = await getCurrentHermesAgentRoles();
      const richRoles: Record<string, any> = {};
      const currentPort = String(process.env.PORT || process.env.DASHBOARD_PORT || 20128);

      Object.entries(roles).forEach(([role, info]) => {
        const usingOmni =
          info?.provider === "omniroute" ||
          (info?.base_url || "").includes("20128") ||
          (info?.base_url || "").includes(currentPort) ||
          (info?.base_url || "").includes("localhost");

        richRoles[role] = {
          model: info.model,
          provider: info.provider,
          usingOmniRoute: usingOmni,
        };
      });

      result.hermesAgentRoles = richRoles;
    } catch {
      // ignore – rich status is optional
    }
  }

  return result;
}

export async function detectAllTools(options?: DetectOptions): Promise<DetectedTool[]> {
  const results = await Promise.allSettled(TOOLS.map((t) => detectTool(t.id, options)));

  return results
    .filter((r) => r.status === "fulfilled" && r.value !== null)
    .map((r) => (r as PromiseFulfilledResult<DetectedTool>).value);
}
