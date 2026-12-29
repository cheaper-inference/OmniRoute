// Login-shell PATH resolution (#3321).
//
// macOS GUI / Electron apps do NOT inherit the user's interactive shell PATH: a packaged
// app launched from Finder/Dock gets the truncated GUI PATH (/usr/bin:/bin:/usr/sbin:/sbin),
// missing Homebrew (/opt/homebrew/bin), nvm/volta shims, ~/.local/bin, etc. So any CLI
// detection (`which`, `command -v`) or CLI spawn run from that process can't find tools
// that ARE on the user's shell PATH — every CLI shows up as "not installed". We recover
// the real PATH by asking the user's login shell for it, then merge it into the lookup env.
//
// The pure helpers below are unit-tested with an injected shell runner; only the actual
// `$SHELL -ilc` spawn is platform-dependent.

import { execFile } from "node:child_process";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

/** Merge an extra PATH string into a base PATH: de-duped, base entries kept first. */
export function mergeShellPath(
  basePath: string,
  extraPath: string,
  delimiter: string = path.delimiter
): string {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const entry of [...basePath.split(delimiter), ...extraPath.split(delimiter)]) {
    const trimmed = entry.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    out.push(trimmed);
  }
  return out.join(delimiter);
}

/** Extract the value of the `PATH=` line from `env`-style shell output. */
export function parseShellPathOutput(output: string): string | null {
  if (!output) return null;
  for (const line of output.split("\n")) {
    if (line.startsWith("PATH=")) {
      return line.slice("PATH=".length).trim() || null;
    }
  }
  return null;
}

export interface LoginShellPathOptions {
  platform?: NodeJS.Platform;
  shell?: string;
  /** Injectable shell runner returning the raw stdout. */
  runShell?: (shell: string) => string | Promise<string>;
}

async function runLoginShell(shell: string): Promise<string> {
  const probe = execFileAsync(shell, ["-ilc", "command -p env"], {
    encoding: "utf8",
    timeout: 3000,
  });
  probe.child.stdin?.end();
  const { stdout } = await probe;
  return stdout;
}

/**
 * Query the user's login shell for its PATH on macOS or Linux. Returns null on other
 * platforms, on failure, or when no PATH can be parsed.
 *
 * Hard Rule #13-safe: the shell binary comes from `$SHELL` (OS-provided, not untrusted
 * input) and is validated against a strict charset; the command is a literal argv array
 * (`["-ilc", "command -p env"]`) with NO string interpolation.
 */
export async function getLoginShellPath(opts: LoginShellPathOptions = {}): Promise<string | null> {
  const platform = opts.platform ?? process.platform;
  if (platform !== "darwin" && platform !== "linux") return null;
  const shell =
    opts.shell || process.env.SHELL || (platform === "darwin" ? "/bin/zsh" : "/bin/bash");
  if (!/^[\w./-]+$/.test(shell)) return null;
  try {
    return parseShellPathOutput(await (opts.runShell ?? runLoginShell)(shell));
  } catch {
    return null;
  }
}

let cached: string | null = null;
let probe: Promise<string | null> | undefined;

/** Run the login-shell probe once per process, including when it returns null. */
export function ensureLoginShellPath(): Promise<string | null> {
  probe ??= getLoginShellPath().then((shellPath) => {
    cached = shellPath;
    return shellPath;
  });
  return probe;
}

/** Return the cached PATH immediately and start the background probe if needed. */
export function getCachedLoginShellPath(): string | null {
  void ensureLoginShellPath();
  return cached;
}
