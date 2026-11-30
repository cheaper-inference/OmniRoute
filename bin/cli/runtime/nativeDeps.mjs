import {
  existsSync,
  readFileSync,
  writeFileSync,
  openSync,
  readSync,
  closeSync,
  mkdirSync,
  mkdtempSync,
  copyFileSync,
  renameSync,
  rmSync,
  realpathSync,
} from "node:fs";
import { basename, dirname, join, sep } from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { platform as osPlatform } from "node:os";
import { resolveDataDir } from "../data-dir.mjs";
import { npmBin, npmExecInvocation } from "../npm-exec.mjs";
import { isTermux } from "../../../scripts/build/postinstallSupport.mjs";
import {
  localRebuildEnv,
  planBetterSqliteRebuild,
} from "../../../scripts/build/sqliteRebuildPlan.mjs";
import { BETTER_SQLITE3_VERSION } from "./sqliteRuntime.mjs";

const PACKAGE_ROOT = fileURLToPath(new URL("../../..", import.meta.url));
const SQLITE_VERSION = BETTER_SQLITE3_VERSION.split("@")[1];
const KEYTAR_VERSION = "7.9.0";
const SQLITE_BUILD = "node-gyp clean && node-gyp rebuild --release --force_build=1";
const KEYTAR_INSTALL = "prebuild-install || npm run build";
const KEYTAR_BUILD = "node-gyp rebuild";

// #14355: better-sqlite3's own install script writes here on npm 11+ once
// the script is actually permitted to run — see ensureRuntimeDir()'s
// allowScripts field below. Kept as its own named packages this file's
// `pkgs` list may grow to cover, rather than hardcoding "better-sqlite3"
// inline at every call site.
const ALLOW_SCRIPTS_PACKAGES = ["better-sqlite3"];

function runtimeDir() {
  return join(resolveDataDir(), "runtime");
}

function runtimeModules() {
  return join(runtimeDir(), "node_modules");
}

/**
 * Name of the prebuilt binary better-sqlite3 ships for this platform, e.g.
 * `linux-x64.node`. Musl-based Linux uses a distinct `linuxmusl-` prefix.
 * Mirrors the lookup `prebuild-install`/`node-gyp-build` perform at require
 * time. Canonical definition lives here (the runtime module); `doctor.mjs`
 * re-exports it so both commands agree on the same binary-layout logic
 * (#14355 — they used to diverge and report contradictory results for the
 * same install).
 */
export function prebuiltBinaryName(
  platform = process.platform,
  arch = process.arch,
  report = process.report
) {
  let prefix = platform;
  if (platform === "linux") {
    let isMusl = false;
    try {
      // glibc builds expose `glibcVersionRuntime`; musl builds do not.
      isMusl = !report?.getReport?.()?.header?.glibcVersionRuntime;
    } catch {
      isMusl = false;
    }
    prefix = isMusl ? "linuxmusl" : "linux";
  }
  return `${prefix}-${arch}.node`;
}

export function ensureRuntimeDir() {
  const dir = runtimeDir();
  mkdirSync(dir, { recursive: true });
  const pkgPath = join(dir, "package.json");
  if (!existsSync(pkgPath)) {
    writeFileSync(
      pkgPath,
      JSON.stringify(
        {
          name: "omniroute-runtime",
          version: "1.0.0",
          private: true,
          description: "User-writable runtime deps for OmniRoute (native binaries)",
          // #14355: npm 11+ rejects `--allow-scripts=<pkg>` as a CLI flag for
          // project-scoped installs ("Add the entries to the 'allowScripts'
          // field in package.json, or to .npmrc, instead") — this is the
          // only way npm now accepts to run better-sqlite3's install script,
          // which is what actually produces the native binary.
          allowScripts: ALLOW_SCRIPTS_PACKAGES,
        },
        null,
        2
      )
    );
  } else {
    // #14355: retrofit `allowScripts` into a runtime dir created by an older
    // OmniRoute version, so an existing install picks up the fix on the next
    // repair/runtime-check without the user having to delete the directory.
    try {
      const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
      const existing = Array.isArray(pkg.allowScripts) ? pkg.allowScripts : [];
      const missing = ALLOW_SCRIPTS_PACKAGES.filter((name) => !existing.includes(name));
      if (missing.length > 0) {
        pkg.allowScripts = [...existing, ...missing];
        writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
      }
    } catch {
      // Corrupt/unreadable package.json — leave it alone; npmInstallRuntime's
      // own failure path already surfaces stderr when the install fails.
    }
  }
  return dir;
}

export function getRuntimeNodeModules() {
  return runtimeModules();
}

export function hasModule(name) {
  return existsSync(join(runtimeModules(), name, "package.json"));
}

/**
 * Probe whether a native addon (.node) file can actually be dlopen'd by the Node runtime that
 * is going to load it. Runs in a throwaway subprocess so a real ABI mismatch (which can segfault
 * the process instead of throwing) never takes down the caller — only the probe subprocess.
 */
function probeNativeBinaryLoadable(binary) {
  try {
    const res = spawnSync(
      process.execPath,
      [
        "-e",
        "try { require(process.argv[1]); process.exit(0); } catch (e) { process.exit(1); }",
        binary,
      ],
      { timeout: 10_000, stdio: "ignore" }
    );
    // status === 0 means require() (and therefore dlopen) succeeded. Anything else — a thrown
    // ERR_DLOPEN_FAILED/NODE_MODULE_VERSION mismatch (status 1) or a crash (status null with a
    // signal, e.g. SIGSEGV) — means the binary is not safe to load.
    return res.status === 0;
  } catch {
    return false;
  }
}

export function isBetterSqliteBinaryValid() {
  const betterSqliteDir = join(runtimeModules(), "better-sqlite3");
  // #14355: newer better-sqlite3 versions ship prebuilt binaries under
  // prebuilds/<platform>-<arch>.node instead of (or as well as) the
  // node-gyp build/Release layout. Checking only the latter reported
  // valid: false for a binary that was genuinely present and loadable —
  // doctor.mjs already got this right for its own check; both now share
  // prebuiltBinaryName() so they can't diverge again.
  const candidates = [
    join(betterSqliteDir, "build", "Release", "better_sqlite3.node"),
    join(betterSqliteDir, "prebuilds", prebuiltBinaryName()),
  ];
  const binary = candidates.find((candidate) => existsSync(candidate));
  if (!binary) return false;
  try {
    const fd = openSync(binary, "r");
    const buf = Buffer.alloc(4);
    readSync(fd, buf, 0, 4, 0);
    closeSync(fd);
    const magic = buf.toString("hex");
    const os = osPlatform();
    let formatOk;
    if (os === "linux")
      formatOk = magic.startsWith("7f454c46"); // ELF
    else if (os === "darwin")
      formatOk = magic.startsWith("cffaedfe") || magic.startsWith("cefaedfe"); // Mach-O
    else if (os === "win32")
      formatOk = magic.startsWith("4d5a"); // PE/MZ
    else formatOk = true;
    if (!formatOk) return false;
    // File-format magic bytes alone do not guarantee the binary was built for the Node ABI
    // (NODE_MODULE_VERSION) that will load it — a stale/foreign-ABI binary passes the header
    // check and then crashes (segfault) on load instead of triggering a rebuild. Actually
    // attempt to load it, isolated in a subprocess.
    return probeNativeBinaryLoadable(binary);
  } catch {
    return false;
  }
}

export function npmInstallRuntime(pkgs, opts = {}) {
  const cwd = ensureRuntimeDir();
  const isWin = osPlatform() === "win32";
  const isBun = Boolean(process.versions.bun);

  let exe, args, displayCmd;
  if (isBun) {
    const bunArgs = ["add", ...pkgs, "--trust"];
    [exe, args] = isWin ? ["cmd.exe", ["/c", "bun", ...bunArgs]] : ["bun", bunArgs];
    displayCmd = `bun ${bunArgs.join(" ")}`;
  } else {
    // #14355: npm 11+ hard-rejects `--allow-scripts=<pkg>` for project-scoped
    // installs (EALLOWSCRIPTS: "Add the entries to the 'allowScripts' field
    // in package.json, or to .npmrc, instead"). ensureRuntimeDir() now writes
    // that field into the runtime package.json, which every npm version that
    // recognizes install-script restrictions at all honors — so the CLI flag
    // is no longer needed and, on npm 11+, actively breaks the install.
    const npmArgs = [
      "install",
      ...pkgs,
      "--no-audit",
      "--no-fund",
      "--prefer-online",
      "--save-exact",
    ];
    [exe, args] = isWin ? ["cmd.exe", ["/c", "npm", ...npmArgs]] : ["npm", npmArgs];
    displayCmd = `npm ${npmArgs.join(" ")}`;
  }

  if (!opts.silent) {
    process.stdout.write(`[omniroute][runtime] ${displayCmd}\n`);
  }
  // #14355: `stdio: "ignore"` in silent mode was swallowing npm's own error
  // output on failure too, leaving only a generic "install failed" message
  // with no indication of *why* (e.g. the EALLOWSCRIPTS error this issue was
  // filed over). Pipe stderr even when silent, and only surface it if the
  // install actually failed — the happy path stays quiet.
  const res = spawnSync(exe, args, {
    cwd,
    stdio: opts.silent ? ["ignore", "ignore", "pipe"] : "inherit",
    timeout: opts.timeout ?? 180_000,
    shell: false,
    env: { ...process.env },
  });
  if (opts.silent && res.status !== 0 && res.stderr && res.stderr.length > 0) {
    process.stderr.write(res.stderr);
  }
  return res.status === 0;
}

/**
 * Probe the same module resolution as the standalone server. Keep native crashes
 * and a hung Windows loader outside the CLI process.
 */
export function probeBetterSqlite(appDir, spawn = spawnSync, nativeBinding = "") {
  try {
    const result = spawn(
      process.execPath,
      [
        "-e",
        `const requireFromApp = require("node:module").createRequire(process.argv[1]);
        const Database = requireFromApp("better-sqlite3");
        const db = new Database(":memory:", process.argv[2] ? { nativeBinding: process.argv[2] } : {});
        try {
          if (db.prepare("SELECT 42 AS value").get().value !== 42) process.exitCode = 1;
        } finally { db.close(); }`,
        join(appDir, "server.js"),
        nativeBinding,
      ],
      { timeout: 5_000, stdio: "ignore", windowsHide: true }
    );
    return result.status === 0;
  } catch {
    return false;
  }
}

export function installedAppDir(root = PACKAGE_ROOT) {
  return join(
    root,
    existsSync(join(root, "app", "server.js")) && !existsSync(join(root, "dist", "server.js"))
      ? "app"
      : "dist"
  );
}

/** Accept only a real package in this install or its immediate npm hoist directory. */
function resolveInstalledManifest(root, name, version) {
  const realRoot = realpathSync(root);
  const requireFromInstall = createRequire(join(realRoot, "package.json"));
  const file = requireFromInstall.resolve(`${name}/package.json`);
  const parent = dirname(realRoot);
  const candidates = [join(realRoot, "node_modules", name, "package.json")];
  if (basename(parent) === "node_modules") {
    candidates.push(join(parent, name, "package.json"));
  }
  if (!candidates.includes(file) || realpathSync(file) !== file) {
    throw new Error(`unexpected installed path for ${name}`);
  }
  const manifest = JSON.parse(readFileSync(file, "utf8"));
  if (manifest.name !== name || manifest.version !== version) {
    throw new Error(`expected installed ${name}@${version}`);
  }
  return { file, manifest };
}

function runInstalledScript(args, options) {
  const [command, argv, invocation] = npmExecInvocation(process.platform, npmBin(), args);
  return spawnSync(command, argv, { ...invocation, ...options, stdio: "inherit" });
}

function installedScriptEnv(env) {
  // Drop cross-target overrides before preparing the binding for this Node process.
  const local = localRebuildEnv(env);
  for (const key of Object.keys(local)) {
    if (
      /^npm_config_(arch|target_arch|platform|target_platform|target|runtime|libc|build_from_source|disturl|nodedir|script_shell)$/i.test(
        key
      )
    ) {
      delete local[key];
    }
  }
  return local;
}

/**
 * Patch node-gyp's common.gypi to include the android_ndk_path variable.
 *
 * On Termux/Android, node-gyp's bundled common.gypi (in ~/.cache/node-gyp/<version>/)
 * does not define the `android_ndk_path` variable that the build system expects.
 * Setting GYP_DEFINES="android_ndk_path=''" is not enough because common.gypi
 * is parsed separately and the variable must be declared in the 'variables' section.
 *
 * This function finds and patches the common.gypi for the current Node.js version,
 * adding `'android_ndk_path%': ''` to the variables block. The patch is idempotent.
 */
function patchNodeGypCommonGypi(env) {
  try {
    const nodeVersion = process.version; // e.g. "v26.4.0"
    const gypDir = join(
      env.HOME || env.USERPROFILE || "/root",
      ".cache",
      "node-gyp",
      nodeVersion.replace(/^v/, "")
    );
    const commonGypi = join(gypDir, "include", "node", "common.gypi");

    if (!existsSync(commonGypi)) {
      console.warn(`  ⚠️  common.gypi not found at ${commonGypi}, skipping patch`);
      return;
    }

    let content = readFileSync(commonGypi, "utf8");

    // Check if already patched
    if (content.includes("android_ndk_path")) {
      return;
    }

    // Find the variables section and add android_ndk_path
    // The pattern is: 'variables': { 'node_use_openssl%': ... }
    // We insert our variable right after the opening of the variables block
    const variablesMatch = content.match(/('variables'\s*:\s*\{)/);
    if (variablesMatch) {
      const insertPos = content.indexOf(variablesMatch[0]) + variablesMatch[0].length;
      content =
        content.slice(0, insertPos) + "\n      'android_ndk_path%': ''," + content.slice(insertPos);
      writeFileSync(commonGypi, content, "utf8");
      console.log(`  ✅ Patched common.gypi for Android at ${commonGypi}`);
    }
  } catch (err) {
    console.warn(`  ⚠️  Could not patch common.gypi: ${err.message}`);
  }
}

function replaceBrokenPrebuild(app, plan, file, probe) {
  // Reuse the driver's own target lookup. On Termux a Node build reporting
  // linux can select a glibc/musl prebuild before checking build/Release.
  const requireFromPackage = createRequire(file);
  const { getPrebuildPath } = requireFromPackage(join(plan.packageDir, "lib", "binding.js"));
  const prebuild = getPrebuildPath();
  const prebuildDir = join(plan.packageDir, "prebuilds");
  if (
    !prebuild ||
    dirname(prebuild) !== prebuildDir ||
    realpathSync(prebuildDir) !== prebuildDir ||
    realpathSync(plan.binaryFrom) !== plan.binaryFrom ||
    !probe(app, undefined, plan.binaryFrom)
  ) {
    return false;
  }
  const temporary = mkdtempSync(join(prebuildDir, ".omniroute-repair-"));
  try {
    const pending = join(temporary, basename(prebuild));
    copyFileSync(plan.binaryFrom, pending);
    renameSync(pending, prebuild);
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
  return probe(app);
}

/** Explicit source repair of the installed SQLite package. Ordinary boot only probes. */
export function ensureBetterSqliteRuntime({
  root = PACKAGE_ROOT,
  silent = false,
  force = false,
  env = process.env,
  platform = process.platform,
  arch = process.arch,
  probe = probeBetterSqlite,
  run = runInstalledScript,
  patchTermux = patchNodeGypCommonGypi,
} = {}) {
  const app = installedAppDir(root);
  if (!force && probe(app)) return { betterSqlite: true };

  const isAndroid = platform === "android" || isTermux(env);
  const timeout = isAndroid ? 600_000 : 300_000;
  try {
    if (!["linux", "darwin", "win32"].includes(platform) && !isAndroid) {
      throw new Error(`unsupported SQLite repair platform ${platform}-${arch}`);
    }
    const { file, manifest } = resolveInstalledManifest(root, "better-sqlite3", SQLITE_VERSION);
    const plan = planBetterSqliteRebuild({
      resolvePackageJson: () => file,
      exists: existsSync,
      env: installedScriptEnv(env),
    });
    if (plan.action !== "rebuild" || manifest.scripts?.["build-release"] !== SQLITE_BUILD) {
      throw new Error("installed better-sqlite3 has no reviewed source build");
    }
    if (isAndroid) {
      plan.env.GYP_DEFINES = "android_ndk_path=''";
      patchTermux(plan.env);
    }
    const result = run(
      ["run", "build-release", "--ignore-scripts", "--offline", "--no-audit", "--no-fund"],
      { cwd: plan.packageDir, env: plan.env, timeout }
    );
    if (result.error?.code === "ETIMEDOUT") {
      throw new Error(`better-sqlite3 build timed out after ${timeout / 1000}s`);
    }
    if (result.status !== 0 || (!probe(app) && !replaceBrokenPrebuild(app, plan, file, probe))) {
      throw new Error("better-sqlite3 build or native query failed");
    }
    return { betterSqlite: true };
  } catch (err) {
    if (!silent) console.error(`[omniroute][runtime] ${err.message}`);
    return { betterSqlite: false };
  }
}

function probeKeytar(root) {
  try {
    const requireFromPackage = createRequire(join(root, "package.json"));
    return typeof requireFromPackage("keytar").getPassword === "function";
  } catch {
    return false;
  }
}

/** Explicit compatibility hook for credentials already stored using keytar. */
export function prepareInstalledKeytar({
  root = PACKAGE_ROOT,
  platform = process.platform,
  arch = process.arch,
  env = process.env,
  silent = false,
  probe = probeKeytar,
  run = runInstalledScript,
} = {}) {
  try {
    if (
      !["linux", "darwin", "win32"].includes(platform) ||
      !["x64", "arm64"].includes(arch) ||
      isTermux(env)
    ) {
      throw new Error(`unsupported keytar platform ${platform}-${arch}`);
    }
    const { file, manifest } = resolveInstalledManifest(root, "keytar", KEYTAR_VERSION);
    if (probe(root)) return true;
    if (manifest.scripts?.install !== KEYTAR_INSTALL || manifest.scripts?.build !== KEYTAR_BUILD) {
      throw new Error("installed keytar has no reviewed install/build scripts");
    }
    const result = run(["run", "install", "--ignore-scripts", "--no-audit", "--no-fund"], {
      cwd: dirname(file),
      env: installedScriptEnv(env),
      timeout: 180_000,
    });
    if (result.status !== 0 || !probe(root)) throw new Error("keytar binding did not load");
    return true;
  } catch (err) {
    if (!silent) console.error(`[omniroute][runtime] ${err.message}`);
    return false;
  }
}

/**
 * Build an env object with NODE_PATH extended to include the runtime node_modules.
 */
export function buildEnvWithRuntime(baseEnv = process.env) {
  const runtimeNm = runtimeModules();
  const existing = baseEnv.NODE_PATH || "";
  const parts = [runtimeNm, existing].filter(Boolean);
  return { ...baseEnv, NODE_PATH: parts.join(sep === "\\" ? ";" : ":") };
}
