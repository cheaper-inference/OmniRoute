/**
 * agyCliPlatform.ts — where the `agy` binary is, and how an agy child is
 * started for one account.
 *
 * Ported from magpie-community/plugins packages/agy-cli platform.mjs and
 * account.mjs. Three things here are not incidental:
 *
 *   - Discovery order. A user-installed agy always wins over the copy the
 *     bridge installs itself, so the bridge never shadows a working install.
 *   - Home isolation. agy keeps ONE sign-in where it looks for it — the system
 *     keyring, or `.gemini/antigravity-cli/antigravity-oauth-token` under its
 *     home. Every account after the first therefore gets a home of its own, and
 *     `SSH_CONNECTION` is set so agy reads "a session over SSH" and keeps the
 *     sign-in in that file instead of the keyring every account would share.
 *   - Windows spawning. `agy` is a `.cmd`/`.bat` wrapper there, so it needs the
 *     Node cross-spawn escaping to reach cmd.exe intact, and a console-less `nc`
 *     so the --ide-mcp-port dial does not flash a window per call.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { AsyncLocalStorage } from "node:async_hooks";
import { randomBytes } from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

import { getRegisteredDataDir } from "../utils/registeredDataDir.ts";
import { isAgyAccountHomeId } from "./agyTransport.ts";

const run = promisify(execFile);
/** The official CLI installer; it places `agy` in the per-user dir discovery already reads. */
export const AGY_INSTALL_URL = "https://antigravity.google/cli/install";
/** Explicit opt-in required to invoke the host CLI installer from an admin request. */
export const AGY_ALLOW_INSTALL_ENV = "OMNIROUTE_AGY_ALLOW_INSTALL";
let installing: Promise<unknown> | null = null;

// ── Account homes (account.mjs) ─────────────────────────────────────────────

type AccountScope = { home: string | null };

const accountScope = new AsyncLocalStorage<AccountScope>();

/**
 * The data directory the rest of the install uses.
 *
 * `DATA_DIR` when it is set (the documented setup, Docker, the test runners),
 * otherwise the directory `src/lib/db/core.ts` resolved and published through
 * `registeredDataDir.ts` — the platform folder, the legacy-folder rule and the
 * unwritable-path fallback are decided there, never re-derived here. The last
 * fallback covers a process that never loaded the database.
 */
function dataDir(env: NodeJS.ProcessEnv): string {
  const configured = String(env.DATA_DIR || process.env.DATA_DIR || "").trim();
  if (configured) return path.resolve(configured);
  return getRegisteredDataDir() ?? path.join(os.homedir(), ".omniroute");
}

/**
 * Where the extra accounts' homes live: one folder per account under the
 * OmniRoute data directory, so they sit beside the rest of this install's
 * state instead of in the operator's `~/.local/state`.
 */
export function accountsDir(env: NodeJS.ProcessEnv = process.env): string {
  const configured =
    typeof env.AGY_CLI_ACCOUNTS_DIR === "string" ? env.AGY_CLI_ACCOUNTS_DIR.trim() : "";
  if (configured) return configured;
  return path.join(dataDir(env), "agy-homes");
}

/** The folder of the account home `id` names, or null when `id` is not one. */
export function homeOf(id: unknown, env: NodeJS.ProcessEnv = process.env): string | null {
  return isAgyAccountHomeId(id) ? path.join(accountsDir(env), id) : null;
}

/** The home a saved sign-in names, "" for agy's own (the first account). */
export function homeIdOfAuth(auth: unknown): string {
  const source = auth as
    | { metadata?: { agyHome?: unknown }; providerSpecificData?: { agyHome?: unknown } }
    | null
    | undefined;
  // The connection row keeps it in `providerSpecificData`; `metadata` is what a
  // sign-in record carries. Both are read so the caller does not have to know
  // which shape it holds — an id that is not one of ours is "" either way.
  const id = source?.providerSpecificData?.agyHome ?? source?.metadata?.agyHome;
  return isAgyAccountHomeId(id) ? id : "";
}

/**
 * The home folder of the account a connection is signed into, or null for
 * agy's own (the first account). Null is the retro-compatible answer: a
 * connection created before account homes existed keeps using the home agy
 * itself resolves, so its history is not orphaned by an upgrade.
 */
export function agyHomeOf(
  connection: { providerSpecificData?: unknown; metadata?: unknown } | null | undefined,
  env: NodeJS.ProcessEnv = process.env
): string | null {
  return homeOf(homeIdOfAuth(connection), env);
}

/** The home of the account the current work is for, null for agy's own. */
export function currentHome(): string | null {
  return accountScope.getStore()?.home ?? null;
}

/** Run `fn` for the account at `home` (null: agy's own). */
export function inAccount<T>(home: string | null | undefined, fn: () => T): T {
  return accountScope.run({ home: home || null }, fn);
}

/** Where agy keeps the sign-in for the account at `home`. */
export function tokenFile(home: string): string {
  return path.join(home, ".gemini", "antigravity-cli", "antigravity-oauth-token");
}

function fileIdentity(file: string): string {
  const stat = fs.statSync(file, { throwIfNoEntry: false });
  return stat ? `${stat.dev}:${stat.ino}:${stat.size}:${stat.mtimeMs}` : "";
}

/** Cache and pool scope for the executable and the account that supplies its sign-in. */
export function agyRuntimeIdentity(binary: string, home: string | null, authContext = ""): string {
  try {
    const signIn = tokenFile(home ?? os.homedir());
    return JSON.stringify([binary, fileIdentity(binary), home, fileIdentity(signIn), authContext]);
  } catch {
    // Managed or inaccessible homes still have a distinct account and executable path.
    return JSON.stringify([binary, home, authContext]);
  }
}

/** What an agy for the account at `home` is started with. */
export function accountEnv(
  home: string,
  platform: NodeJS.Platform = process.platform
): Record<string, string> {
  return {
    HOME: home,
    ...(platform === "win32" ? { USERPROFILE: home } : {}),
    // HOME and USERPROFILE alone still select the shared Windows keyring.
    SSH_CONNECTION: "127.0.0.1 0 127.0.0.1 0",
  };
}

export const AGY_SIGN_IN_REQUIRED =
  "This ACP profile needs a fresh sign-in. Use Import auth and sign in to the same account again without deleting the connection.";

export function requiresAgySignIn(
  connection: { authType?: unknown; providerSpecificData?: unknown } | null | undefined,
  platform: NodeJS.Platform = process.platform
): boolean {
  const data = connection?.providerSpecificData as
    { agyHome?: unknown; agyStorage?: unknown } | null | undefined;
  // Legacy OAuth rows can provision a home on first use. CLI-owned rows have no other sign-in.
  if (data?.agyHome == null || data.agyHome === "") return connection?.authType === "none";
  return !isAgyAccountHomeId(data.agyHome) || (platform === "win32" && data.agyStorage !== "file");
}

/** Make a home for an account being added: `{ id, home }`. */
export function newHome(env: NodeJS.ProcessEnv = process.env): { id: string; home: string } {
  const id = randomBytes(8).toString("hex");
  const home = homeOf(id, env);
  if (!home) throw new Error("cannot allocate an agy account home");
  fs.mkdirSync(home, { recursive: true, mode: 0o700 });
  return { id, home };
}

/** Remove an account home, ignoring a folder that is already gone. */
export function dropHome(home: string | null | undefined): void {
  if (!home) return;
  try {
    fs.rmSync(home, { recursive: true, force: true });
  } catch {
    /* already gone, or held open by a running agy */
  }
}

/**
 * Remove the home of a sign-in whose connection was never saved.
 *
 * The CLI already stored a renewable token there, and without a row nothing can
 * reach it again: it would sit on disk as a live credential the dashboard can
 * neither use nor revoke. Only an id this module would hand out is accepted, so
 * a failed sign-in cannot become a recursive delete of an arbitrary path.
 *
 * Retries are deliberate: on Windows the folder outlives the child by a moment,
 * and a killed agy recreates `.gemini` as it exits.
 */
export function discardAccountHome(homeId: unknown, env: NodeJS.ProcessEnv = process.env): boolean {
  const home = homeOf(homeId, env);
  if (!home) return false;
  try {
    fs.rmSync(home, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
    return true;
  } catch {
    setTimeout(() => dropHome(home), 5_000).unref?.();
    return false;
  }
}

/**
 * Write the OAuth token for the account at `home`, creating the folder chain.
 * The file is created 0o600: it is a live credential, and agy writes its own
 * copy the same way.
 */
export function writeAccountToken(home: string, token: unknown): string {
  const file = tokenFile(home);
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  const body = typeof token === "string" ? token : JSON.stringify(token);
  fs.writeFileSync(file, body, { encoding: "utf8", mode: 0o600 });
  // `mode` is ignored for an existing file, so make it explicit every time.
  try {
    fs.chmodSync(file, 0o600);
  } catch {
    /* Windows has no POSIX mode to set */
  }
  return file;
}

/** Read the token for the account at `home`, or null when there is none. */
export function readAccountToken(home: string): string | null {
  try {
    return fs.readFileSync(tokenFile(home), "utf8");
  } catch {
    return null;
  }
}

// ── Binary discovery (platform.mjs) ─────────────────────────────────────────

/** Every path an agy binary is looked for at, in priority order. */
export function agyCandidates(
  env: NodeJS.ProcessEnv,
  home: string,
  platform: NodeJS.Platform = process.platform
): string[] {
  const windows = platform === "win32";
  const paths = windows ? path.win32 : path.posix;
  const names = windows ? ["agy.exe", "agy.cmd", "agy.bat"] : ["agy"];
  const searchPath = env.PATH || (windows ? env.Path : "") || "";
  const candidates: string[] = env.AGY_PATH ? [env.AGY_PATH] : [];
  for (const directory of searchPath.split(windows ? ";" : ":")) {
    if (directory) {
      const clean = directory.replace(/^"|"$/g, "");
      candidates.push(...names.map((name) => paths.join(clean, name)));
    }
  }
  const localAppData = env.LOCALAPPDATA || paths.join(home, "AppData", "Local");
  const directories = windows
    ? [
        paths.join(localAppData, "agy", "bin"),
        paths.join(localAppData, "Programs", "Antigravity", "bin"),
        paths.join(home, ".local", "bin"),
        paths.join(home, ".gemini", "bin"),
      ]
    : [
        paths.join(home, ".local", "bin"),
        paths.join(home, ".gemini", "bin"),
        "/usr/local/bin",
        "/opt/homebrew/bin",
      ];
  for (const directory of directories) {
    candidates.push(...names.map((name) => paths.join(directory, name)));
  }
  // The copy the bridge installed itself goes last: an agy the user installed wins.
  candidates.push(ownAgyPath(env, home, platform));
  return candidates;
}

/**
 * Returns true only when the host administrator explicitly opts in to invoking
 * the official `agy` installer via the admin API (`OMNIROUTE_AGY_ALLOW_INSTALL=true|1`).
 */
export function isAgyAdminInstallEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  const raw = String(env[AGY_ALLOW_INSTALL_ENV] || "")
    .trim()
    .toLowerCase();
  return raw === "1" || raw === "true";
}

/**
 * The official download-then-execute install command an operator runs manually on the host.
 */
export function getOfficialAgyInstallCommand(platform: NodeJS.Platform = process.platform): string {
  if (platform === "win32") {
    return `powershell -NoProfile -NonInteractive -Command "$ErrorActionPreference = 'Stop'; Invoke-WebRequest -UseBasicParsing ${AGY_INSTALL_URL}.ps1 -OutFile \\"$env:TEMP\\\\agy-install.ps1\\"; & \\"$env:TEMP\\\\agy-install.ps1\\""`;
  }
  return `curl -fsSL ${AGY_INSTALL_URL}.sh -o /tmp/agy-install.sh && sh /tmp/agy-install.sh`;
}

/**
 * Minimal environment passed to an explicit opt-in installer child: carries only
 * `PATH` and `HOME` so ambient process secrets never leak to the installer.
 */
export function minimalAgyInstallEnv(
  env: NodeJS.ProcessEnv = process.env,
  home: string = os.homedir()
): Record<string, string> {
  const pathValue = env.PATH ?? env.Path ?? "";
  const homeValue = env.HOME || env.USERPROFILE || home;
  return {
    PATH: String(pathValue),
    HOME: String(homeValue),
  };
}

/**
 * Discovery-only lookup for the host `agy` binary.
 *
 * Request paths never trigger remote installer execution (remote installer scripts);
 * operators install `agy` themselves or explicitly invoke the opt-in admin installer.
 */
export async function ensureAgyBinary(
  env: NodeJS.ProcessEnv = process.env,
  home: string = os.homedir()
): Promise<string | null> {
  return findAgyBinary(env, home);
}

/**
 * Explicitly invoke the official `agy` installer on the host with a minimal `{ PATH, HOME }`
 * environment. Refuses unless `OMNIROUTE_AGY_ALLOW_INSTALL` is explicitly enabled.
 */
export async function installAgyBinaryExplicit(
  env: NodeJS.ProcessEnv = process.env,
  home: string = os.homedir(),
  installRunner: (installEnv: NodeJS.ProcessEnv) => Promise<void> = installHostAgy
): Promise<string> {
  if (!isAgyAdminInstallEnabled(env)) {
    throw new Error(
      `Automatic agy CLI installation is disabled. Install it manually (${getOfficialAgyInstallCommand()}) or set ${AGY_ALLOW_INSTALL_ENV}=true.`
    );
  }
  const cleanEnv = minimalAgyInstallEnv(env, home);
  if (!installing) {
    installing = installRunner(cleanEnv as NodeJS.ProcessEnv).finally(() => {
      installing = null;
    });
  }
  await installing;
  const binary = findAgyBinary(env, home);
  if (!binary) throw new Error("agy: the installer completed but no host binary was found.");
  return binary;
}

async function installHostAgy(env: NodeJS.ProcessEnv): Promise<void> {
  const options = { env, timeout: 240_000, windowsHide: true };
  const isWin = process.platform === "win32";
  const url = `${AGY_INSTALL_URL}.${isWin ? "ps1" : "sh"}`;
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-install-"));
  const scriptPath = path.join(tempDir, isWin ? "install.ps1" : "install.sh");
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(60_000) });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} downloading ${url}`);
    }
    const scriptText = await response.text();
    fs.writeFileSync(scriptPath, scriptText, { encoding: "utf8", mode: 0o700 });
    if (isWin) {
      await run(
        "powershell",
        ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-File", scriptPath],
        options
      );
    } else {
      await run("sh", [scriptPath], options);
    }
  } catch (error) {
    const stderr =
      error instanceof Error && "stderr" in error ? String(error.stderr ?? "").trim() : "";
    const detail = stderr || (error instanceof Error ? error.message : String(error));
    throw new Error(`agy installation failed: ${detail}`, { cause: error });
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

/** Where the bridge installs agy when the machine has none of its own. */
export function ownAgyPath(
  env: NodeJS.ProcessEnv,
  home: string,
  platform: NodeJS.Platform = process.platform
): string {
  if (platform === "win32") {
    const local = env.LOCALAPPDATA || path.win32.join(home, "AppData", "Local");
    return path.win32.join(local, "omniroute-agy-cli", "agy.exe");
  }
  const data =
    env.XDG_DATA_HOME && path.posix.isAbsolute(env.XDG_DATA_HOME)
      ? env.XDG_DATA_HOME
      : path.posix.join(home, ".local", "share");
  return path.posix.join(data, "omniroute-agy-cli", "agy");
}

/** The first candidate that exists and is executable, or null. */
export function findAgyBinary(
  env: NodeJS.ProcessEnv = process.env,
  home: string = os.homedir(),
  platform: NodeJS.Platform = process.platform
): string | null {
  for (const candidate of agyCandidates(env, home, platform)) {
    try {
      const stat = fs.statSync(candidate);
      if (stat.isFile()) return candidate;
    } catch {
      /* not there; keep looking */
    }
  }
  return null;
}

// ── Windows spawning (platform.mjs) ─────────────────────────────────────────

const CMD_META = /([()\][%!^"`<>&|;, *?])/g;

/**
 * Quote one argument for cmd.exe, adapted from node-cross-spawn (MIT, Copyright
 * (c) 2018 Made With MOXY Lda). A caller that interpolates a value into this
 * string instead of passing it as an argument would defeat the escaping
 * entirely — Hard Rule #13.
 */
function cmdArgument(value: unknown, doubleEscape: boolean): string {
  let argument = String(value);
  if (/[\0\r\n]/.test(argument)) {
    throw new Error("a Windows command argument contains a line break or NUL");
  }
  argument = argument.replace(/(?=(\\+?)?)\1"/g, '$1$1\\"');
  argument = argument.replace(/(?=(\\+?)?)\1$/, "$1$1");
  argument = `"${argument}"`.replace(CMD_META, "^$1");
  // npm's cmd-shim adds a second cmd expansion pass when forwarding %*.
  return doubleEscape ? argument.replace(CMD_META, "^$1") : argument;
}

export type SpawnSpec = {
  file: string;
  args: string[];
  options: { windowsVerbatimArguments?: boolean; windowsHide?: boolean };
};

/**
 * How to spawn `file` with `args`. A `.cmd`/`.bat` on Windows is not an
 * executable image, so it goes through cmd.exe with every argument escaped;
 * anything else is spawned directly.
 */
export function agySpawnSpec(
  file: string,
  args: string[],
  platform: NodeJS.Platform = process.platform,
  env: NodeJS.ProcessEnv = process.env
): SpawnSpec {
  if (platform !== "win32" || !/\.(?:cmd|bat)$/i.test(file)) return { file, args, options: {} };
  if (/[\0\r\n]/.test(file)) {
    throw new Error("a Windows command path contains a line break or NUL");
  }
  const doubleEscape = /node_modules[\\/]\.bin[\\/][^\\/]+\.cmd$/i.test(file);
  const command = [
    path.win32.normalize(file).replace(CMD_META, "^$1"),
    ...args.map((arg) => cmdArgument(arg, doubleEscape)),
  ].join(" ");
  return {
    file: env.ComSpec || env.COMSPEC || env.comspec || "cmd.exe",
    args: ["/d", "/v:off", "/s", "/c", `"${command}"`],
    options: { windowsVerbatimArguments: true, windowsHide: true },
  };
}

const AUTO_UPDATE_VAR = "AGY_CLI_DISABLE_AUTO_UPDATE";

/**
 * A child's environment. `NodeJS.ProcessEnv` is not usable here: Next augments it
 * with a required `NODE_ENV`, so a plain `{ PATH }` literal is not assignable.
 */
type EnvRecord = Record<string, string | undefined>;

/**
 * The environment an agy child runs with. A value the operator set for
 * AGY_CLI_DISABLE_AUTO_UPDATE is kept as written; only when nobody set it do
 * the bridge's children run with auto-update off, so a pool of ACP processes
 * does not update the binary under each other while the operator's own `agy`
 * runs keep updating. Work for an account with a home of its own runs agy in
 * that home.
 */
export function childEnv(
  parent: EnvRecord = process.env,
  extra: EnvRecord = {},
  platform: NodeJS.Platform = process.platform
): EnvRecord {
  const env: EnvRecord = {};
  const names = new Map<string, string>();
  const home = currentHome();
  const sources: Array<EnvRecord | null> = [
    parent,
    extra,
    home ? accountEnv(home, platform) : null,
  ];
  for (const source of sources) {
    for (const [key, value] of Object.entries(source || {})) {
      if (value === undefined) continue;
      // Windows treats env names case-insensitively; keep the caller's PATH.
      const name = platform === "win32" ? key.toUpperCase() : key;
      const previous = names.get(name);
      if (previous !== undefined) delete env[previous];
      names.set(name, key);
      env[key] = value;
    }
  }
  const alreadySet = [...names.keys()].some((name) => name.toUpperCase() === AUTO_UPDATE_VAR);
  if (!alreadySet) env[AUTO_UPDATE_VAR] = "true";
  return env;
}

/** The `nc` shim agy dials --ide-mcp-port through, as a .cmd file. */
export function windowsMcpShim(executable: string, server: string): string {
  const quote = (value: string): string => {
    if (/["\0\r\n]/.test(value)) throw new Error("invalid Windows MCP shim path");
    return `"${value.replace(/%/g, "%%")}"`;
  };
  return `@echo off\r\nsetlocal DisableDelayedExpansion\r\n${quote(executable)} ${quote(server)}\r\n`;
}

/**
 * A build spec for a GUI-subsystem `nc.exe`, or null when `runtime` is not Bun.
 * agy dials --ide-mcp-port by running `nc` from PATH, and on Windows a console
 * program started that way can be handed a console of its own: each dial then
 * flashes a window and leaves a conhost.exe behind. A GUI-subsystem binary never
 * gets a console, whatever creation flags agy uses, and still talks over the
 * stdio pipes agy hands it.
 */
export function windowsNcBuild(
  runtime: string | null | undefined,
  server: string,
  outfile: string,
  versions: { bun?: string } | NodeJS.ProcessVersions = process.versions
): { file: string; args: string[] } | null {
  const bun = (versions as { bun?: string } | undefined)?.bun;
  if (!bun || !/^(?:magpie-)?bun(?:\.exe)?$/i.test(path.win32.basename(String(runtime || "")))) {
    return null;
  }
  return {
    file: runtime as string,
    args: ["build", "--compile", "--windows-hide-console", server, "--outfile", outfile],
  };
}

/**
 * One taskkill run that ends each pid and everything it started; null when empty
 * or on a host without `taskkill` — spawning it elsewhere is an ENOENT, so the
 * caller falls back to a plain `kill()` instead.
 */
export function windowsTreeKill(
  pids: Array<number | null | undefined>,
  platform: NodeJS.Platform = process.platform
): { file: string; args: string[] } | null {
  if (platform !== "win32") return null;
  const live = [
    ...new Set(pids.filter((pid): pid is number => Number.isInteger(pid) && (pid as number) > 0)),
  ];
  if (!live.length) return null;
  return {
    file: "taskkill",
    args: ["/T", "/F", ...live.flatMap((pid) => ["/PID", String(pid)])],
  };
}
