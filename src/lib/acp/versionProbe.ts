/**
 * Pure ACP version-probe validation and safe version extraction.
 *
 * Kept separate from `registry.ts` (which imports `child_process.execFileSync`)
 * so validation-only callers like `PATCH /api/settings` do not pull a
 * spawn-capable module into their import graph.
 */
import path from "path";
import { CLI_INTEGRATION_MANIFEST } from "@/shared/constants/cliIntegrationManifest";

const DISALLOWED_VERSION_COMMAND_CHARS = /[;&|<>`$\r\n]/;

// A version probe only ever needs a version flag. For untrusted (client-registered)
// custom agents the binary-match check alone is not enough: the caller controls both
// `binary` and `versionCommand`, so a matching interpreter with an eval-style argument
// (`node -e …`, `python -c …`, `ruby -e …`) reaches execFileSync as arbitrary code
// execution without any shell metacharacter, and a path-specified utility (`binary=/usr/bin/env`
// with 0 args) dumps the server environment into `agent.version` (#21010). Restricting custom
// probes to bare binary names on a static allowlist with a single recognized version flag
// closes both paths — see GHSA-jphr-2gw7-xrwp / GHSA-hf57-cqmx-p4gr / #21010.
const SAFE_VERSION_PROBE_ARG = /^(-v|-V|--version|-version|version|--ver)$/;

const BARE_BINARY_NAME_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

export const ALLOWED_CUSTOM_PROBE_BINARIES: ReadonlySet<string> = new Set(
  Object.values(CLI_INTEGRATION_MANIFEST)
    .flatMap((entry) => [
      ...(entry.binaries ?? []),
      ...(entry.agentBackend?.binary ? [entry.agentBackend.binary] : []),
    ])
    .map((name) => name.trim().toLowerCase())
    .filter((name) => BARE_BINARY_NAME_PATTERN.test(name))
);

/**
 * True when `binary` is a bare executable name (no path separators or drive prefixes)
 * present in the static CLI-agent probe allowlist.
 */
export function isAllowedCustomProbeBinary(binary: string): boolean {
  const trimmed = binary.trim();
  if (!trimmed || /[/\\:]|\.\./.test(trimmed)) {
    return false;
  }
  if (!BARE_BINARY_NAME_PATTERN.test(trimmed)) {
    return false;
  }
  return ALLOWED_CUSTOM_PROBE_BINARIES.has(trimmed.toLowerCase());
}

/**
 * Extract only a structured semantic version from probe stdout.
 * Never returns raw stdout lines so an unexpected binary banner or error message
 * cannot leak process state through `agent.version` (#21010).
 */
export function extractSafeProbeVersion(output: string): string | null {
  if (!output) return null;
  const versionMatch = output.match(
    /(?:^|[^0-9A-Za-z._-])v?(\d+\.\d+\.\d+(?:-[A-Za-z0-9.-]+)?)(?=$|[^0-9A-Za-z.-])/i
  );
  return versionMatch ? versionMatch[1] : null;
}

function tokenizeVersionCommand(command: string): string[] | null {
  if (!command || DISALLOWED_VERSION_COMMAND_CHARS.test(command)) {
    return null;
  }

  const tokens: string[] = [];
  let current = "";
  let quote: '"' | "'" | null = null;

  for (let index = 0; index < command.length; index += 1) {
    const char = command[index];

    if (quote) {
      if (char === quote) {
        quote = null;
      } else {
        current += char;
      }
      continue;
    }

    if (char === '"' || char === "'") {
      quote = char;
      continue;
    }

    if (/\s/.test(char)) {
      if (current) {
        tokens.push(current);
        current = "";
      }
      continue;
    }

    if (char === "\\") {
      const next = command[index + 1];
      if (next) {
        current += next;
        index += 1;
        continue;
      }
    }

    current += char;
  }

  if (quote) {
    return null;
  }

  if (current) {
    tokens.push(current);
  }

  return tokens.length > 0 ? tokens : null;
}

function normalizeCommandToken(command: string): string {
  return path.normalize(command).replace(/\\/g, "/").toLowerCase();
}

export function resolveVersionProbe(
  binary: string,
  versionCommand: string,
  requireBinaryMatch = false
): { command: string; args: string[] } | null {
  const tokens = tokenizeVersionCommand(versionCommand);
  if (!tokens) {
    return null;
  }

  const [command, ...args] = tokens;
  if (!command) {
    return null;
  }

  if (requireBinaryMatch) {
    // An escaped space/quote inside an untrusted probe is never a real binary path.
    if (/\\[\s"']/.test(versionCommand)) {
      return null;
    }
    // #21010: Untrusted custom agents must name a bare allowlisted CLI agent binary
    // with no surrounding whitespace, path separators, drive prefixes, or basename aliasing.
    if (binary !== binary.trim()) {
      return null;
    }
    if (!isAllowedCustomProbeBinary(binary) || !isAllowedCustomProbeBinary(command)) {
      return null;
    }
    if (normalizeCommandToken(command) !== normalizeCommandToken(binary)) {
      return null;
    }

    // Untrusted probe: require exactly one recognized version flag so neither an
    // eval/exec argument nor a 0-arg execution (e.g. interactive launch / env dump)
    // can reach execFileSync.
    if (args.length !== 1 || !SAFE_VERSION_PROBE_ARG.test(args[0])) {
      return null;
    }
  }

  return { command, args };
}

/**
 * A command that may be handed to a shell: no whitespace and none of the characters cmd.exe
 * or sh treat specially. The tokenizer lets a backslash escape whitespace, so
 * `node\\ -e\\ <code>` folds into ONE token that passes the argument allowlist; once that
 * token reaches `shell: true` it runs as a command line (GHSA-jw7m-33xr-hmhj).
 */
export function isShellSafeCommand(command: string): boolean {
  return /^[A-Za-z0-9._+@:/\\-]+$/.test(command);
}

export function shouldUseShellForVersionProbe(
  command: string,
  platform = process.platform
): boolean {
  if (platform !== "win32") return false;

  const normalized = command.trim().toLowerCase();
  if (!normalized) return false;

  return (
    normalized.endsWith(".cmd") || normalized.endsWith(".bat") || path.extname(normalized) === ""
  );
}
