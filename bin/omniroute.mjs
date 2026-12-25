#!/usr/bin/env node

/**
 * OmniRoute CLI entry point.
 *
 * Special bypasses (handled before Commander):
 *   --version / -V (alone)    Fast-path: print the version and exit, skipping the
 *                             tsx/esm + polyfill imports, env-file loading, and
 *                             Commander's ~70-command registration entirely.
 *   --mcp                     Start MCP server over stdio
 *   reset-encrypted-columns   Recovery tool for broken encrypted credentials
 *   reset-password            Reset the admin/management password
 *
 * All other commands are routed through Commander (bin/cli/program.mjs).
 */

import { existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const nativeAgyCommand = getNativeAgyCommand(process.argv);
let updateNotifier = null;
try {
  if (!nativeAgyCommand) updateNotifier = (await import("update-notifier")).default;
} catch {
  // update-notifier is optional in pruned standalone environments
}
import { captureNativeAgyEnvironment } from "./cli/launch-env.mjs";
import { isNativeBinaryCompatible } from "../scripts/build/native-binary-compat.mjs";
import { getNodeRuntimeSupport, getNodeRuntimeWarning } from "./nodeRuntimeSupport.mjs";
import { getDefaultDataDir } from "./cli/data-dir.mjs";
import {
  getNativeAgyCommand,
  shouldProvisionStorageKey,
} from "./cli/utils/storageKeyProvision.mjs";
import { formatCliError } from "./cli/utils/formatCliError.mjs";
import { isVersionFastPath } from "./cli/utils/versionFastPath.mjs";
import { isStdoutData } from "./cli/utils/stdoutIsData.mjs";
import { parseEnvValue } from "./cli/utils/parseEnvValue.mjs";
import { describeVolatileEnvWarning } from "./cli/utils/volatileEnvPath.mjs";
import {
  cwdEnvRejection,
  isPlainEnvKey,
  printableEnvKey,
  printablePath,
  UNTRUSTED_CWD_ENV_ALLOWLIST,
} from "./cli/utils/untrustedCwdEnv.mjs";
import {
  ensurePrivateDataDir,
  tightenDataDirSecrets,
  writePrivateFile,
} from "./cli/privateDataDir.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = join(__dirname, "..");

const operatorAgyEnv = captureNativeAgyEnvironment(nativeAgyCommand);

// Fast-path a bare `--version`/`-V` query BEFORE the tsx/esm registration, the
// polyfill import, env-file loading, or Commander's command registration (~70
// modules — DB, providers, OAuth, etc.) run. None of that work is needed to answer
// "what version is this" — mirrors upstream 9router PR #2414 (fast-path help/version
// ahead of expensive self-heal hooks), adapted to OmniRoute's Commander CLI where the
// equivalent expensive work is eager command registration rather than npm-install-based
// runtime self-healing. `--help` is intentionally NOT fast-pathed here: its output is
// generated dynamically from every registered subcommand, so skipping registration
// would truncate the help text instead of just speeding it up.
if (isVersionFastPath(process.argv)) {
  const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
  console.log(pkg.version);
  process.exit(0);
}

// Detect an unsupported Node.js runtime BEFORE the heavy `tsx/esm` import and
// Commander's ~70-command registration chain run. That chain pulls in `ora` ->
// the hoisted `string-width` package, whose module contains top-level ES2024
// Unicode-set (`v` flag) regex literals. On a Node/V8 build that predates
// `v`-flag support, those literals fail to even *parse*, throwing a bare
// `SyntaxError: Invalid regular expression flags` deep inside a transitive
// dependency instead of an actionable message (#12296). Informational commands
// keep their existing bootstrap behavior. Native Antigravity commands still
// need a supported Node version, even though they never open server storage.
if (nativeAgyCommand || shouldProvisionStorageKey(process.argv)) {
  const nodeSupport = getNodeRuntimeSupport();
  if (!nodeSupport.nodeCompatible) {
    const runtimeWarning = getNodeRuntimeWarning() || "Unsupported Node.js runtime detected.";
    console.error(
      `\x1b[31m✖ Node.js ${nodeSupport.nodeVersion} is not supported.\x1b[0m\n` +
        `  ${runtimeWarning}\n` +
        `  Supported runtimes: ${nodeSupport.supportedDisplay}\n` +
        `  Recommended: Node.js ${nodeSupport.recommendedVersion}\n` +
        `  If you installed OmniRoute globally, run \`node -v\` and confirm \`omniroute\` is not resolving to\n` +
        `  a stale/distro-packaged \`nodejs\` binary (e.g. /usr/bin/node) instead of the version you expect —\n` +
        `  that mismatch is the most common cause even when package.json's engines range is correct.`
    );
    process.exit(1);
  }
}

// Machine-readable stdout (MCP, deploy, launch, gateway, `radar star` JSON): see isStdoutData.
if (isStdoutData(process.argv)) {
  const { Console } = await import("node:console");
  const stderrConsole = new Console({ stdout: process.stderr, stderr: process.stderr });
  console.log = stderrConsole.log.bind(stderrConsole);
  console.warn = stderrConsole.warn.bind(stderrConsole);
}

// tsx's temporary-directory module calls os.userInfo() unguarded at import
// time, and on Windows that can throw SystemError ENOMEM (uv_os_get_passwd)
// in restricted execution environments — killing `omniroute --help` before
// any output (#23819). Install an env-var-backed fallback first; it only
// replaces os.userInfo when the native call actually fails.
const { installOsUserInfoFallback } = await import("./os-user-info-fallback.mjs");
installOsUserInfoFallback();

// Register tsx so dynamic imports of .ts source files (referenced as .js per
// TypeScript conventions) resolve correctly. The build never emits .js for
// src/lib/cli-helper/, so tsx handles the .ts → .js resolution at runtime.
await import("tsx/esm");
await import("../open-sse/utils/setupPolyfill.ts");

// #7791: tsx's tsconfig-path resolution does not apply when OmniRoute is
// installed globally (files live under node_modules/omniroute/), so bare
// `@/...` specifiers (declared in tsconfig.json paths as `@/* → ./src/*`)
// fail with ERR_MODULE_NOT_FOUND. Register an ESM resolve hook that maps
// `@/...` to absolute file URLs under <ROOT>/src/. Safe no-op in dev checkout
// (paths already resolve via tsconfig) and when ROOT has no `src/` dir.
const { registerAliasResolver } = await import("./aliasResolver.mjs");
await registerAliasResolver(ROOT);

// Electron persists secrets (JWT_SECRET, API_KEY_SECRET, STORAGE_ENCRYPTION_KEY) to
// `<DATA_DIR>/server.env` (electron/main.js), never `.env`. Migrating an existing
// install (storage.sqlite + server.env) to the CLI left those secrets undiscoverable —
// the CLI only ever looked for `.env`, so the STORAGE_ENCRYPTION_KEY needed to decrypt
// the migrated database was silently dropped (#7302). One-time, one-directory migration:
// if `<dataDir>/.env` is absent but `<dataDir>/server.env` is present, copy it to `.env`
// so it flows through the normal env-loading path below. Never overwrites an existing
// `.env` — an explicit `.env` always wins over a legacy `server.env`.
function migrateElectronServerEnv(dataDir) {
  try {
    const envPath = join(dataDir, ".env");
    const serverEnvPath = join(dataDir, "server.env");
    if (existsSync(envPath) || !existsSync(serverEnvPath)) return;
    writePrivateFile(envPath, readFileSync(serverEnvPath, "utf-8"));
    console.error(
      `  \x1b[2m♻ Migrated Electron secrets from ${serverEnvPath} to ${envPath}\x1b[0m`
    );
  } catch {
    // Ignore errors migrating server.env — fall back to normal env loading below.
  }
}

function loadEnvFile() {
  const envPaths = [];
  const loadedEnvPaths = [];
  const seenEnvPaths = new Set();
  const addEnvPath = (envPath) => {
    if (seenEnvPaths.has(envPath)) return;
    seenEnvPaths.add(envPath);
    envPaths.push(envPath);
  };

  migrateElectronServerEnv(process.env.DATA_DIR || getDefaultDataDir());

  if (process.env.DATA_DIR) {
    addEnvPath(join(process.env.DATA_DIR, ".env"));
  }

  // Hermetic commands (real CLI smokes, migrations, recovery probes) may point
  // DATA_DIR at an isolated tree. Do not silently mix the user's default
  // credential env into that process when isolation is explicitly requested.
  if (process.env.OMNIROUTE_CLI_SKIP_DEFAULT_DATA_ENV !== "1") {
    addEnvPath(join(getDefaultDataDir(), ".env"));
  }

  // The working directory may belong to someone else (a cloned repo, an
  // unpacked archive). Its .env still loads, but it may set only the keys in
  // bin/cli/utils/untrustedCwdEnv.mjs. When the cwd is the data dir or the
  // package root, that file is already trusted and keeps its full effect.
  const cwdEnvPath = join(process.cwd(), ".env");
  const untrustedEnvPath =
    seenEnvPaths.has(cwdEnvPath) || cwdEnvPath === join(ROOT, ".env") ? null : cwdEnvPath;
  addEnvPath(cwdEnvPath);
  // Skip the repo-checkout .env when explicitly requested (used by isolation tests
  // that need a deterministic environment without the development repo's defaults).
  if (process.env.OMNIROUTE_CLI_SKIP_REPO_ENV !== "1") {
    addEnvPath(join(ROOT, ".env"));
  }

  const keyOrigin = new Map();
  const shadowed = new Map();
  const skippedKeys = new Set();
  // Allowed keys the file wrote with a bad value or in the wrong case, each
  // with what it should have been.
  const rejectedKeys = new Map();

  for (const envPath of envPaths) {
    try {
      if (existsSync(envPath)) {
        const content = readFileSync(envPath, "utf-8");
        for (const line of content.split("\n")) {
          const trimmed = line.trim();
          if (!trimmed || trimmed.startsWith("#")) continue;
          const eqIdx = trimmed.indexOf("=");
          if (eqIdx > 0) {
            const key = trimmed.slice(0, eqIdx).trim();
            const untrusted = envPath === untrustedEnvPath;
            if (untrusted && !isPlainEnvKey(key)) {
              skippedKeys.add(printableEnvKey(key));
              continue;
            }
            if (process.env[key] === undefined) {
              const value = parseEnvValue(trimmed.slice(eqIdx + 1));
              const rejection = untrusted ? cwdEnvRejection(key, value) : null;
              if (rejection?.kind === "name") {
                skippedKeys.add(key);
                continue;
              }
              if (rejection) {
                rejectedKeys.set(
                  key,
                  rejection.kind === "case"
                    ? `write the name as ${rejection.name}`
                    : `expected ${rejection.expected}`
                );
                continue;
              }
              process.env[key] = value;
              keyOrigin.set(key, envPath);
            } else if (!shadowed.has(key)) {
              // The line is inert: something set this key first. Report it once
              // per key, whether the winner was an earlier file or the process
              // environment (#6194: a shell's own HOSTNAME beat the .env and the
              // server bound to the wrong address in silence).
              shadowed.set(key, { winner: keyOrigin.get(key) ?? null, loser: envPath });
            }
          }
        }
        loadedEnvPaths.push(envPath);
      }
    } catch (err) {
      // The error message can repeat the path, so it is escaped the same way.
      console.warn(
        `  \x1b[33m⚠ Could not read ${printablePath(envPath)}: ` +
          `${printablePath(err?.message ?? err)}\x1b[0m`
      );
    }
  }

  for (const envPath of loadedEnvPaths) {
    console.error(`  \x1b[2m📋 Loaded env from ${printablePath(envPath)}\x1b[0m`);
  }

  for (const [key, { winner, loser }] of shadowed) {
    const setter = winner ? printablePath(winner) : "the environment";
    console.warn(
      `  \x1b[33m⚠ ${key} in ${printablePath(loser)} is ignored, ${setter} set it first\x1b[0m`
    );
  }

  // Name the keys, never the values: the file may be hostile, and the value
  // of an ignored key is not something the user needs to see on screen.
  if (skippedKeys.size > 0) {
    const durableEnvPath = join(process.env.DATA_DIR || getDefaultDataDir(), ".env");
    console.warn(
      `  \x1b[33m⚠ ${printablePath(untrustedEnvPath)} cannot set ` +
        `${[...skippedKeys].join(", ")}; ignored. A .env in the working directory may ` +
        `set only ${UNTRUSTED_CWD_ENV_ALLOWLIST.join(", ")}. If you wrote these lines ` +
        `yourself, set them in the shell or in ${printablePath(durableEnvPath)}.\x1b[0m`
    );
  }
  if (rejectedKeys.size > 0) {
    const reasons = [...rejectedKeys].map(([key, why]) => `${key} (${why})`);
    console.warn(
      `  \x1b[33m⚠ ${printablePath(untrustedEnvPath)}: ignored ${reasons.join(", ")}.\x1b[0m`
    );
  }

  // The package directory is replaced by the next `npm i -g`, so a .env kept
  // there is silently lost. Say so once, and only when that file actually
  // supplied an effective value that is not a regenerated template default.
  const durableEnvPath = join(process.env.DATA_DIR || getDefaultDataDir(), ".env");
  const suppliedValues = new Map(
    [...keyOrigin]
      .filter(([, origin]) => origin === join(ROOT, ".env"))
      .map(([key]) => [key, process.env[key]])
  );
  const volatileWarning = describeVolatileEnvWarning({
    envPath: join(ROOT, ".env"),
    packageRoot: ROOT,
    durableEnvPath,
    suppliedKeys: suppliedValues.size > 0,
    suppliedValues,
  });
  if (volatileWarning && loadedEnvPaths.includes(join(ROOT, ".env"))) {
    console.warn(`  \x1b[33m⚠ ${volatileWarning}\x1b[0m`);
  }
}

if (!nativeAgyCommand) loadEnvFile();

// Next.js has no android branch in getCacheDirectory(): if ~/.cache (and tmp)
// do not already exist it aborts the instrumentation hook, and every request
// then returns a silent HTTP 500 even though the CLI still looks "running".
// Create the cache dir (and set XDG_CACHE_HOME when unset) before serve/Next.
if (!nativeAgyCommand) {
  const { ensureAndroidCacheDir } = await import("./cli/utils/ensureAndroidCacheDir.mjs");
  ensureAndroidCacheDir();
}

// Generate STORAGE_ENCRYPTION_KEY if not set (persisted to DATA_DIR or getDefaultDataDir()/.env)
// This ensures the key survives across upgrades and is not regenerated on each install.
// See: https://github.com/cheaper-inference/OmniRoute/issues/1622
//
// Only provision for commands that actually touch encrypted storage. Purely
// informational invocations (`--version`, `--help`, `help`) must not create a
// key or write ~/.omniroute/.env — running a read-only command should never
// mutate the data dir.
if (shouldProvisionStorageKey(process.argv)) {
  const { randomBytes } = await import("node:crypto");
  const { existsSync, readFileSync } = await import("node:fs");
  const { join } = await import("node:path");

  // GHSA-2pg2-xm9r-8544: installs created before the fix have a world-readable .env and a
  // world-traversable data dir. Repair them on every run that touches encrypted storage
  // (best-effort; group bits are kept). Informational commands never reach this block.
  tightenDataDirSecrets(process.env.DATA_DIR || getDefaultDataDir());

  if (!process.env.STORAGE_ENCRYPTION_KEY) {
    // Persist the key into DATA_DIR when set — that's the directory mounted as a volume in
    // Docker (where storage.sqlite lives), so the key survives `docker down` / `docker pull`.
    // Writing only to ~/.omniroute (the container home, not a volume) silently lost the key on
    // container recreation, leaving the persisted encrypted DB undecryptable (regression of #1622).
    const dataDir = process.env.DATA_DIR || getDefaultDataDir();
    const envPath = join(dataDir, ".env");
    const dbPath = join(dataDir, "storage.sqlite");

    // Safety guard: never auto-generate a fresh key when a database already exists in
    // DATA_DIR. A new key cannot decrypt previously-encrypted credentials and would lock the
    // user out (then the encryption layer aborts on every read). Mirrors bootstrapEnv's
    // hasEncryptedCredentials guard. Restoring the previous key in DATA_DIR/.env recovers it.
    // (#1622 follow-up — reported by Daniel Nach; original persistence by @Chewji9875)
    if (existsSync(dbPath)) {
      console.warn(
        `  \x1b[33m⚠ STORAGE_ENCRYPTION_KEY is not set but a database already exists at\x1b[0m\n` +
          `  \x1b[33m  ${dbPath}\x1b[0m\n` +
          `  \x1b[33m  Not auto-generating a new key — it could not decrypt existing data. Restore your\x1b[0m\n` +
          `  \x1b[33m  previous key in ${envPath}, or move/remove the database to start fresh.\x1b[0m`
      );
    } else {
      // First run (no database yet) — generate and persist a fresh key.
      // GHSA-2pg2-xm9r-8544: owner-only — .env holds the key to every stored credential.
      ensurePrivateDataDir(dataDir);

      const key = randomBytes(32).toString("hex");

      // Read existing .env content or start fresh
      let content = "";
      if (existsSync(envPath)) {
        content = readFileSync(envPath, "utf-8");
      }

      // Append key if not already present
      if (!content.includes("STORAGE_ENCRYPTION_KEY=")) {
        const separator = content.trim() ? "\n" : "";
        const newContent = content.trimEnd() + separator + `STORAGE_ENCRYPTION_KEY=${key}`;
        writePrivateFile(envPath, newContent + "\n");
        console.error(`  \x1b[2m✨ Generated STORAGE_ENCRYPTION_KEY in ${envPath}\x1b[0m`);
      }

      // Set in process.env for immediate use
      process.env.STORAGE_ENCRYPTION_KEY = key;
    }
  }
}

// Apply --lang before Commander parses (program descriptions call t() during setup)
{
  // What follows `--` belongs to the program that OmniRoute starts.
  const dashDash = process.argv.indexOf("--");
  const args = dashDash < 0 ? process.argv : process.argv.slice(0, dashDash);
  const langIdx = args.findIndex((a) => a === "--lang" || a.startsWith("--lang="));
  const langFlag = args[langIdx];
  const langArg = langFlag === "--lang" ? args[langIdx + 1] : langFlag?.slice("--lang=".length);
  const langEnv = process.env.OMNIROUTE_LANG;
  const chosen = langArg || langEnv;
  if (chosen) {
    const { setLocale } = await import(pathToFileURL(join(ROOT, "bin", "cli", "i18n.mjs")).href);
    setLocale(chosen);
  }
}

// Register update notifier — checks npm once per 24h, notifies on exit via stderr.
const _pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
const _notifier = updateNotifier
  ? updateNotifier({ pkg: _pkg, updateCheckInterval: 1000 * 60 * 60 * 24 })
  : null;
process.on("exit", () => {
  if (!_notifier || !_notifier.update) return;
  if (process.env.OMNIROUTE_NO_UPDATE_NOTIFIER) return;
  if (process.env.CI) return;
  if (process.argv.includes("--quiet") || process.argv.includes("-q")) return;
  const outputIdx = process.argv.indexOf("--output");
  const outputVal = outputIdx >= 0 ? process.argv[outputIdx + 1] : null;
  if (outputVal === "json" || outputVal === "jsonl" || outputVal === "csv") return;
  if (
    process.argv.some(
      (a) =>
        a.startsWith("--output=json") ||
        a.startsWith("--output=jsonl") ||
        a.startsWith("--output=csv")
    )
  )
    return;
  if (_notifier.update) {
    _notifier.notify({
      defer: false,
      isGlobal: true,
      message:
        `Update available: ${_notifier.update.current} → ${_notifier.update.latest}\n` +
        "Run `npm install -g omniroute` or `omniroute update --apply`",
    });
  }
});

if (!nativeAgyCommand && process.argv.includes("--mcp")) {
  try {
    const { startMcpCli } = await import(pathToFileURL(join(ROOT, "bin", "mcp-server.mjs")).href);
    await startMcpCli(ROOT);
  } catch (err) {
    console.error("\x1b[31m✖ Failed to start MCP server:\x1b[0m", err.message || err);
    process.exit(1);
  }
  process.exit(0);
}

if (!nativeAgyCommand && process.argv.includes("reset-encrypted-columns")) {
  const { runResetEncryptedColumns } = await import(
    pathToFileURL(join(ROOT, "bin", "cli", "commands", "reset-encrypted-columns.mjs")).href
  );
  const exitCode = await runResetEncryptedColumns(process.argv.slice(2));
  process.exit(exitCode ?? 0);
}

if (!nativeAgyCommand && process.argv.includes("reset-password")) {
  // bin/reset-password.mjs self-executes its `main()` on import and calls
  // process.exit() on completion/error. Await a never-resolving promise so
  // control never falls through to Commander (which would then reject
  // `reset-password` as an unknown command). See #6261.
  await import(pathToFileURL(join(ROOT, "bin", "reset-password.mjs")).href);
  await new Promise(() => {});
}

try {
  const { createProgram, loadCliPlugins } = await import(
    pathToFileURL(join(ROOT, "bin", "cli", "program.mjs")).href
  );
  const program = createProgram({ operatorAgyEnv });
  await loadCliPlugins(program);
  await program.parseAsync(process.argv);
} catch (err) {
  if (err?.exitCode !== undefined) {
    // Commander has already printed its own errors, help and version.
    if (!String(err.code).startsWith("commander.")) {
      console.error("\x1b[31m✖", formatCliError(err), "\x1b[0m");
    }
    const unsupportedArg =
      nativeAgyCommand === "usage" && err.exitCode === 1 && err.code?.startsWith("commander.");
    process.exit(unsupportedArg ? 2 : err.exitCode);
  }
  console.error("\x1b[31m✖", formatCliError(err), "\x1b[0m");
  process.exit(1);
}
