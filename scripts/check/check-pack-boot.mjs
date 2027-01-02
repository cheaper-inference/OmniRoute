#!/usr/bin/env node
/**
 * check:pack-boot — boot-smoke of the REAL npm tarball (#7065 class killer, WS1.2/T1).
 *
 * Three releases shipped a tarball that crashed on every boot (tls-options/3.8.41,
 * head-response-guard VPS #7040 + npm #7065) because no gate ever EXECUTED the
 * artifact: structure checks (check:pack-artifact) validate lists, not runtime.
 * This gate packs the tree, installs the tarball into a clean prefix, boots the
 * installed CLI and polls /api/monitoring/health until it proves the artifact
 * starts — regardless of WHICH packaging list drifted.
 *
 * Requires a built dist/ (run after `npm run build:cli`, e.g. in the CI
 * package-artifact job or `check:release-green --with-build`). Exit codes:
 * 0 = boots and reports the right version · 1 = boot failed · 2 = missing build.
 */
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { createHash, createHmac } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { realpathSync } from "node:fs";
import { resolveNpmCliEntry } from "../ci/npm-cli-entry.mjs";

const POLL_INTERVAL_MS = 2_000;
const BOOT_DEADLINE_MS = 240_000;
const MAX_SERVER_OUTPUT_CHARS = 1_000_000;
const SQLJS_STARTUP_MARKER = "Pre-initializing sql.js WASM";
const DEFAULT_CLI_SALT = "omniroute-cli-auth-v1";

// Dependency-based packaging (#11242): the tarball can never contain a node_modules
// path (files[] has "!**/node_modules/**" and check:pack-artifact fails on the
// segment), so sql.js must be required where a clean `npm install` of the declared
// `dependencies` places it — <packageRoot>/node_modules/sql.js — NOT under the old
// vendored dist/node_modules location. The runtime resolves the WASM the same way
// (src/lib/db/adapters/sqljsAdapter.ts → <cwd>/node_modules/sql.js/dist/sql-wasm.wasm).
export const REQUIRED_SQLJS_RUNTIME_FILES = Object.freeze([
  "node_modules/sql.js/package.json",
  "node_modules/sql.js/dist/sql-wasm.js",
  "node_modules/sql.js/dist/sql-wasm.wasm",
]);

export const REQUIRED_MACHINE_TOKEN_RUNTIME_FILES = Object.freeze([
  "node_modules/node-machine-id/package.json",
  "node_modules/node-machine-id/index.js",
]);

// /docs runtime (2026-11-17): the npm package ships no translated docs mirrors. With them the
// 3.8.54 tarball reached 206.1 MB and the registry answered 413, so npm installs serve /docs in
// English. jsdom (the sanitizer behind translated pages) stays a declared dependency, and a
// dist/docs/i18n tree in the installed package means the mirrors came back into the tarball.
export const REQUIRED_DOCS_RUNTIME_FILES = Object.freeze(["node_modules/jsdom/package.json"]);
export const FORBIDDEN_DOCS_RUNTIME_PATHS = Object.freeze(["dist/docs/i18n"]);

// next.config.mjs keeps @simplewebauthn/server out of the server bundle (Turbopack's scope
// hoisting evaluated tsyringe before its Reflect polyfill). The passkey module that imports it
// is loaded by /api/auth/login and /api/settings too, so the declared dependency must be
// installed next to the package.
export const REQUIRED_PASSKEY_RUNTIME_FILES = Object.freeze([
  "node_modules/@simplewebauthn/server/package.json",
]);

const INSTALL_PROFILES = new Map([
  ["default", []],
  ["legacy-active", ["--ignore-scripts=false", "--foreground-scripts"]],
  ["ignore-scripts", ["--ignore-scripts"]],
  ["keytar-compatibility", ["--allow-scripts=keytar@7.9.0"]],
]);

// On 2026-12-05, simple-git 4.2.0 arrived 2.5 minutes before its exact argv-parser 3.1.0
// dependency, causing E404. A registry package pinned newer than the cutoff fails with ETARGET by design.
// An unset or empty variable (what an undefined CI expression expands to) means the default.
export function resolveMinReleaseAgeBefore({ env, now }) {
  const key = "OMNIROUTE_PACK_BOOT_MIN_RELEASE_AGE_HOURS";
  const value = env[key] === undefined || env[key] === "" ? "2" : env[key];
  const hours = Number(value);
  const before = new Date(now - hours * 3_600_000);
  if (!/^\d+$/.test(value) || Number.isNaN(before.getTime())) {
    throw new Error(
      `${key} must be a non-negative integer in hours within the supported date range`
    );
  }
  return hours === 0 ? null : before.toISOString();
}

/**
 * Env for an npm run that behaves like a user's machine. Use an empty cwd and explicit config
 * paths, since npm run exports config inherited from the caller's checkout, user and global
 * .npmrc files.
 */
export function isolatedNpmEnv(workDir, env = process.env) {
  return {
    ...Object.fromEntries(Object.entries(env).filter(([name]) => !/^npm_config_/i.test(name))),
    NPM_CONFIG_USERCONFIG: path.join(workDir, "smoke-user.npmrc"),
    NPM_CONFIG_GLOBALCONFIG: path.join(workDir, "smoke-global.npmrc"),
  };
}

export function planGlobalInstall({
  workDir,
  prefix,
  spec,
  profile,
  env = process.env,
  now = Date.now(),
}) {
  const flags = INSTALL_PROFILES.get(profile);
  if (!flags) throw new Error(`unknown global install profile: ${profile}`);
  // The cutoff covers the dependencies of a local tarball only. A registry spec is the release
  // under comparison itself (check:install-upgrade installs omniroute@<previous>), and one
  // published inside the window, a hotfix on top of a fresh release, would be refused.
  const before = /\.tgz$/i.test(String(spec)) ? resolveMinReleaseAgeBefore({ env, now }) : null;
  return {
    args: [
      "install",
      "-g",
      "--prefix",
      prefix,
      "--include=optional",
      "--no-audit",
      "--no-fund",
      ...(before === null ? [] : [`--before=${before}`]),
      ...flags,
      spec,
    ],
    cwd: workDir,
    env: {
      ...isolatedNpmEnv(workDir, env),
      DATA_DIR: path.join(workDir, "install-data"),
      // With npm 11.15 the lifecycle is active. Its upstream switch suppresses
      // the CUDA download and keeps the optional graph available for the CPU test.
      ONNXRUNTIME_NODE_INSTALL: "skip",
    },
  };
}

export function readSmokeOption(argv, flag) {
  const index = argv.indexOf(flag);
  if (index === -1) return undefined;
  const value = argv[index + 1];
  if (!value || value.startsWith("--")) throw new Error(`${flag} requires a value`);
  return value;
}

/**
 * The install profile and SQLite driver of a run. ci.yml, preview-artifact.yml, Release-Green and
 * preflight-build.sh pass neither option, so these defaults are what the rehearsals prove.
 */
export function resolveSmokeOptions(argv) {
  const profile = readSmokeOption(argv, "--install-profile") ?? "ignore-scripts";
  const driver = readSmokeOption(argv, "--sqlite-driver") ?? "sql.js";
  if (!["sql.js", "better-sqlite3"].includes(driver))
    throw new Error(`unknown SQLite profile: ${driver}`);
  return { profile, driver };
}

export function runSmokeNpm(args, { npmCli, ...options }) {
  const entry = npmCli ?? (process.platform === "win32" ? resolveNpmCliEntry("npm-cli.js") : null);
  if (!entry && process.platform === "win32") throw new Error("npm-cli.js could not be resolved");
  return spawnSync(entry ? process.execPath : "npm", entry ? [entry, ...args] : args, options);
}

export function packageRootFor(prefix) {
  const modules = process.platform === "win32" ? ["node_modules"] : ["lib", "node_modules"];
  return path.join(prefix, ...modules, "omniroute");
}

export function installedCliArgs(prefix, args, name = "omniroute") {
  const binDir = process.platform === "win32" ? prefix : path.join(prefix, "bin");
  if (process.platform !== "win32") return [path.join(binDir, name), args];
  const shim = path.join(binDir, `${name}.cmd`);
  if (!fs.existsSync(shim)) throw new Error(`npm did not create ${shim}`);
  // Avoid cmd.exe parsing paths with spaces or shell metacharacters.
  const module = name === "omniroute" ? "omniroute.mjs" : "reset-password.mjs";
  return [process.execPath, [path.join(packageRootFor(prefix), "bin", module), ...args]];
}

function sqliteStartupMarker(driver) {
  return driver === "sql.js" ? SQLJS_STARTUP_MARKER : "[DB] Driver: better-sqlite3 | file:";
}

export function sqliteBootFailure(startupOutput, driver) {
  return startupOutput.includes(sqliteStartupMarker(driver))
    ? null
    : `server output did not confirm ${driver} startup`;
}

/**
 * Watches the whole server output for the driver's startup line. A bounded error tail is not
 * enough: the line is printed early in the boot and later output pushes it out of the tail.
 */
export function createStartupEvidence(driver) {
  const marker = sqliteStartupMarker(driver);
  let carry = "";
  let seen = false;
  return {
    push(chunk) {
      if (seen) return;
      const text = carry + String(chunk);
      if (text.includes(marker)) {
        seen = true;
        carry = "";
        return;
      }
      carry = text.slice(-(marker.length - 1));
    },
    failure() {
      return seen ? null : `server output did not confirm ${driver} startup`;
    },
  };
}

export async function verifyTarballDigest(tarball, expected) {
  if (!expected) return;
  const hash = createHash("sha256");
  for await (const chunk of fs.createReadStream(tarball)) hash.update(chunk);
  const actual = hash.digest("hex");
  if (actual !== expected) throw new Error(`tarball SHA-256 mismatch: ${actual} != ${expected}`);
  log(`tarball SHA-256 verified: ${actual}`);
}

// ONNX 1.30.0 publishes CPU binaries for these targets. Darwin x64 has no
// binding, and the Linux binaries target glibc (the release runners use glibc).
const ONNX_CPU_TARGETS = new Set([
  "linux-x64",
  "linux-arm64",
  "darwin-arm64",
  "win32-x64",
  "win32-arm64",
]);

export function verifyOptionalCpuRuntime(packageRoot, profile) {
  const appDir = path.join(packageRoot, "dist");
  const target = `${process.platform}-${process.arch}`;
  const glibc =
    process.platform !== "linux" || process.report.getReport().header.glibcVersionRuntime;
  const cpuSupported = ONNX_CPU_TARGETS.has(target) && Boolean(glibc);
  const checks = [
    `import assert from "node:assert/strict";
    import { createServer } from "node:http";
    import { fetch as wreqFetch } from "wreq-js";
    const server = createServer((_req, res) => res.end("wreq-ok"));
    await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
    try {
      const response = await wreqFetch("http://127.0.0.1:" + server.address().port, {
        signal: AbortSignal.timeout(10_000),
      });
      assert.equal(await response.text(), "wreq-ok");
      console.log("wreq loopback request passed");
    } finally { await new Promise(resolve => server.close(resolve)); }`,
  ];
  if (cpuSupported) {
    checks.push(`const { InferenceSession, Tensor } = await import("onnxruntime-node");
      assert.ok((await import("@huggingface/transformers")).env);
      const { LLMLingua2 } = await import("@atjsh/llmlingua-2");
      assert.equal(typeof LLMLingua2.WithBERTMultilingual, "function");
      assert.equal(typeof (await import("js-tiktoken/lite")).Tiktoken, "function");
      // ONNX IR 8, opset 13, one float32 Identity node (x -> y).
      const model = Buffer.from("CAg6PgoQCgF4EgF5IghJZGVudGl0eRIIaWRlbnRpdHlaDwoBeBIKCggIARIECgIIAWIPCgF5EgoKCAgBEgQKAggBQgIQDQ==", "base64");
      const session = await InferenceSession.create(model, {
        executionProviders: ["cpu"], intraOpNumThreads: 1, interOpNumThreads: 1,
      });
      try {
        const result = await session.run({ x: new Tensor("float32", Float32Array.of(42), [1]) });
        assert.deepEqual(Array.from(result.y.data), [42]);
        console.log("ONNX CPU inference and Transformers/LLMLingua imports passed");
      } finally { await session.release(); }`);
  } else {
    log(
      `ONNX CPU skipped on ${target}${glibc ? "" : "-musl"} (onnxruntime-node has no published CPU binary)`
    );
  }
  if (profile === "keytar-compatibility") {
    checks.push(`const keytar = await import("keytar");
      assert.equal(typeof keytar.default.getPassword, "function");
      console.log("keytar compatibility binding loaded");`);
  }
  const output = execFileSync(process.execPath, ["--input-type=module", "-e", checks.join("\n")], {
    cwd: appDir,
    encoding: "utf8",
    timeout: 60_000,
  });
  log(output.trim());
}

/** Parse `npm pack --json` output into the generated tarball filename. */
export function pickTarball(packJsonOutput) {
  const parsed = JSON.parse(packJsonOutput);
  const filename = Array.isArray(parsed) ? parsed[0]?.filename : undefined;
  if (!filename) throw new Error("npm pack --json returned no filename");
  // npm >=9 may emit scoped names with "/" — normalize to the on-disk file name.
  return filename.replace(/\//g, "-");
}

/**
 * Prebuilt tarball interface, shared with check-install-upgrade.mjs.
 *
 * The npm-publish workflow used to pack the same dist/ four times per attempt (this gate,
 * check:install-upgrade, the hand-off to the hosted upload job and GitHub Packages), and
 * `npm pack` is single-threaded: 13–36 min each on the shared self-hosted runner during the
 * v3.8.54 publish. The workflow now packs ONCE and hands that file to every consumer, so
 * the bytes the gates prove are the bytes that get published.
 *
 *   --tarball <path>              (wins when both are given)
 *   OMNIROUTE_PACKED_TARBALL=<path>
 *
 * When neither is set the gate packs the tree itself, exactly as before, so a local
 * `npm run check:pack-boot` needs nothing new.
 */
export const PACKED_TARBALL_ENV = "OMNIROUTE_PACKED_TARBALL";

/** The prebuilt tarball path from argv/env, or null when the gate must pack itself. */
export function resolvePrebuiltTarballOption(argv = process.argv.slice(2), env = process.env) {
  const idx = argv.indexOf("--tarball");
  if (idx >= 0) {
    const value = argv[idx + 1];
    if (!value || value.startsWith("--")) {
      throw new Error("--tarball needs a path to a packed .tgz");
    }
    return value;
  }
  const fromEnv = env[PACKED_TARBALL_ENV];
  return fromEnv && fromEnv.trim() ? fromEnv.trim() : null;
}

/** Read package/package.json out of an npm tarball without unpacking it to disk. */
export function readTarballManifest(tarballPath, run = execFileSync) {
  let raw;
  try {
    const tar =
      process.platform === "win32"
        ? path.join(process.env.SystemRoot ?? "C:\\Windows", "System32", "tar.exe")
        : "tar";
    raw = run(tar, ["-xzOf", tarballPath, "package/package.json"], {
      encoding: "utf8",
      maxBuffer: 16 * 1024 * 1024,
      stdio: ["ignore", "pipe", "pipe"],
    });
  } catch (e) {
    throw new Error(
      `cannot read package/package.json from ${tarballPath} — not an npm tarball? (${e?.message ?? e})`
    );
  }
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error(`package/package.json inside ${tarballPath} is not valid JSON`);
  }
}

/**
 * Validate a prebuilt tarball against the tree it claims to package: it must exist and its
 * manifest must carry the same name and version as ./package.json. A stale tarball from a
 * previous attempt (or one rewritten for another registry) would otherwise be "proven" in
 * place of the release.
 */
export function verifyPrebuiltTarball(
  tarballPath,
  { expectedName, expectedVersion, exists = fs.existsSync, readManifest = readTarballManifest }
) {
  const absolute = path.resolve(tarballPath);
  if (!exists(absolute)) {
    throw new Error(
      `prebuilt tarball not found: ${absolute} (from --tarball/${PACKED_TARBALL_ENV})`
    );
  }
  const manifest = readManifest(absolute) ?? {};
  const mismatches = [];
  if (manifest.name !== expectedName) {
    mismatches.push(`name "${manifest.name}" (expected "${expectedName}")`);
  }
  if (manifest.version !== expectedVersion) {
    mismatches.push(`version "${manifest.version}" (expected "${expectedVersion}")`);
  }
  if (mismatches.length) {
    throw new Error(
      `prebuilt tarball ${path.basename(absolute)} does not match ./package.json: ${mismatches.join(", ")}`
    );
  }
  return absolute;
}

/** Writes bin/cli/api-commands/, which no other build step reads. npm-publish.yml runs it too. */
export const CLI_COMMANDS_GENERATOR = "scripts/cli/generate-api-commands.mjs";

/**
 * `npm pack` of `root` with the CLI commands the publication generates. Some of those files are
 * tracked and the committed copies are older, so they are put back when the pack ends: a build must
 * not leave local changes, which self-update refuses.
 */
function packWithGeneratedCommands(root, destDir) {
  const commands = path.join(root, "bin", "cli", "api-commands");
  const committed = path.join(destDir, "committed-api-commands");
  const copy = { recursive: true, preserveTimestamps: true };
  // With a listener the signal stops npm but not this process, so `finally` still runs.
  const stop = (signal) => process.exit(128 + os.constants.signals[signal]);
  const signals = ["SIGINT", "SIGTERM"];
  for (const signal of signals) process.once(signal, stop);
  fs.cpSync(commands, committed, copy);
  try {
    execFileSync(process.execPath, [path.join(root, CLI_COMMANDS_GENERATOR)], {
      cwd: root,
      stdio: ["ignore", "ignore", "inherit"],
    });
    return execFileSync(
      "npm",
      ["pack", "--ignore-scripts", "--json", "--pack-destination", destDir],
      { cwd: root, encoding: "utf8", maxBuffer: 128 * 1024 * 1024 }
    );
  } finally {
    fs.rmSync(commands, { recursive: true, force: true });
    fs.cpSync(committed, commands, copy);
    // A pending signal is delivered before setImmediate runs.
    setImmediate(() => signals.forEach((signal) => process.off(signal, stop)));
  }
}

/**
 * The tarball a gate should install: the validated prebuilt one when given, otherwise a
 * fresh `npm pack` of `root` into `destDir`. `pack` is injectable so the no-pack path is
 * testable without packing anything.
 */
export function obtainTarball({
  root,
  destDir,
  prebuilt,
  expectedName,
  expectedVersion,
  pack = packWithGeneratedCommands,
  exists = fs.existsSync,
  readManifest = readTarballManifest,
}) {
  if (prebuilt) {
    const tarball = verifyPrebuiltTarball(prebuilt, {
      expectedName,
      expectedVersion,
      exists,
      readManifest,
    });
    return { tarball, packed: false };
  }
  const packOut = pack(root, destDir);
  return { tarball: path.join(destDir, pickTarball(packOut)), packed: true };
}

/**
 * Boot verdict: HTTP 200 + a JSON body reporting the version we just packed.
 * `status` is logged but NOT asserted — a clean install with zero providers may
 * legitimately report degraded states; the gate targets boot crashes, not health.
 */
export function evaluateBoot(httpStatus, body, expectedVersion) {
  const failures = [];
  if (httpStatus !== 200) failures.push(`health HTTP ${httpStatus} (expected 200)`);
  if (!body || typeof body !== "object") failures.push("health body is not JSON");
  else if (body.version !== expectedVersion)
    failures.push(`version "${body.version}" (expected "${expectedVersion}")`);
  return { ok: failures.length === 0, failures };
}

/** Deterministic-enough free-ish port in a range CI runners don't use. */
export function pickPort(seed = process.pid) {
  return 23000 + (seed % 4000);
}

export function findMissingSqlJsRuntimeFiles(packageRoot, exists = fs.existsSync) {
  return REQUIRED_SQLJS_RUNTIME_FILES.filter(
    (relativePath) => !exists(path.join(packageRoot, relativePath))
  );
}

export function findMissingMachineTokenRuntimeFiles(packageRoot, exists = fs.existsSync) {
  return REQUIRED_MACHINE_TOKEN_RUNTIME_FILES.filter(
    (relativePath) => !exists(path.join(packageRoot, relativePath))
  );
}

export function findMissingDocsRuntimeFiles(packageRoot, exists = fs.existsSync) {
  return REQUIRED_DOCS_RUNTIME_FILES.filter(
    (relativePath) => !exists(path.join(packageRoot, relativePath))
  );
}

export function findMissingPasskeyRuntimeFiles(packageRoot, exists = fs.existsSync) {
  return REQUIRED_PASSKEY_RUNTIME_FILES.filter(
    (relativePath) => !exists(path.join(packageRoot, relativePath))
  );
}

export function findForbiddenDocsRuntimePaths(packageRoot, exists = fs.existsSync) {
  return FORBIDDEN_DOCS_RUNTIME_PATHS.filter((relativePath) =>
    exists(path.join(packageRoot, relativePath))
  );
}

export function evaluateMachineTokenAuth({
  cliToken,
  unauthenticatedStatus,
  invalidStatus,
  authenticatedStatus,
  salt = process.env.OMNIROUTE_CLI_SALT || DEFAULT_CLI_SALT,
}) {
  const failures = [];
  if (!/^[0-9a-f]{64}$/.test(cliToken || "")) {
    failures.push("packaged CLI derived an empty or malformed machine token");
  }
  const emptyMachineIdToken = createHmac("sha256", "").update(salt).digest("hex");
  if (cliToken === emptyMachineIdToken) {
    failures.push("packaged CLI derived the public empty-machine-id token");
  }
  if (unauthenticatedStatus !== 401) {
    failures.push(`no-credential request returned ${unauthenticatedStatus} (expected 401)`);
  }
  if (invalidStatus !== 401) {
    failures.push(`invalid-token request returned ${invalidStatus} (expected 401)`);
  }
  if (authenticatedStatus !== 200) {
    failures.push(`packaged CLI token request returned ${authenticatedStatus} (expected 200)`);
  }
  return { ok: failures.length === 0, failures };
}

export function evaluateSqlJsRoundTrip({
  startupOutput,
  beforeValue,
  patchedValue,
  readBackValue,
  driver = "sql.js",
}) {
  const failures = [];
  const driverFailure = sqliteBootFailure(startupOutput, driver);
  if (driverFailure)
    failures.push(
      driver === "sql.js"
        ? "server output did not confirm the forced sql.js startup path"
        : driverFailure
    );
  if (patchedValue !== !beforeValue) {
    failures.push(
      `PATCH debugMode returned ${String(patchedValue)} (expected ${String(!beforeValue)})`
    );
  }
  if (readBackValue !== !beforeValue) {
    failures.push(
      `GET debugMode returned ${String(readBackValue)} (expected ${String(!beforeValue)})`
    );
  }
  return { ok: failures.length === 0, failures };
}

/**
 * After a clean shutdown + restart with the same DATA_DIR, the value written in boot #1
 * must be read back from disk in boot #2. sql.js is in-memory with debounced/flush writes,
 * so this proves the persisted file actually landed and the restart reads it.
 */
export function evaluateRestartPersistence({ expectedValue, restartValue }) {
  const failures = [];
  if (restartValue !== expectedValue) {
    failures.push(
      `restart GET debugMode returned ${String(restartValue)} (expected ${String(expectedValue)} after restart)`
    );
  }
  return { ok: failures.length === 0, failures };
}

async function readJsonResponse(url, options) {
  const response = await fetch(url, options);
  const body = await response.json().catch(() => null);
  return { response, body };
}

async function verifySettingsRoundTrip(baseUrl, startupOutput, cliToken, driver) {
  const authHeaders = { "x-omniroute-cli-token": cliToken };
  const initial = await readJsonResponse(`${baseUrl}/api/settings`, { headers: authHeaders });
  if (initial.response.status !== 200 || !initial.body || typeof initial.body !== "object") {
    return {
      ok: false,
      failures: [`initial settings HTTP ${initial.response.status} or non-JSON body`],
    };
  }

  const beforeValue = initial.body.debugMode === true;
  const expectedValue = !beforeValue;
  const patched = await readJsonResponse(`${baseUrl}/api/settings`, {
    method: "PATCH",
    headers: { ...authHeaders, "Content-Type": "application/json" },
    body: JSON.stringify({ debugMode: expectedValue }),
  });
  if (patched.response.status !== 200 || !patched.body || typeof patched.body !== "object") {
    return {
      ok: false,
      failures: [`settings PATCH HTTP ${patched.response.status} or non-JSON body`],
    };
  }

  const readBack = await readJsonResponse(`${baseUrl}/api/settings`, { headers: authHeaders });
  if (readBack.response.status !== 200 || !readBack.body || typeof readBack.body !== "object") {
    return {
      ok: false,
      failures: [`settings read-back HTTP ${readBack.response.status} or non-JSON body`],
    };
  }

  return {
    ...evaluateSqlJsRoundTrip({
      startupOutput,
      beforeValue,
      patchedValue: patched.body.debugMode,
      readBackValue: readBack.body.debugMode,
      driver,
    }),
    // The exact value boot #2 must read back from disk to prove persistence.
    expectedValue,
  };
}

function log(msg) {
  console.log(`[pack-boot] ${msg}`);
}

/** Node sets exitCode/signalCode synchronously when the process dies — authoritative. */
function hasExited(child) {
  return child.exitCode !== null || child.signalCode !== null;
}

/**
 * SIGTERM the process GROUP and wait for its REAL exit — the graceful-shutdown handler
 * (initGracefulShutdown) drains requests, checkpoints the DB via closeDbInstance(), then
 * calls process.exit(0). A fixed sleep + hard kill could SIGKILL mid-flush and silently
 * drop the very persistence this gate proves, so SIGKILL is a last resort after the grace
 * deadline, and a CONFIRMED exit is required before returning: if even SIGKILL fails to
 * reap, throw, so boot #2 cannot start against a port a zombie still holds.
 *
 * The child is spawned with detached:true, so it leads its own process group and
 * -child.pid signals the whole tree, not just the launcher. Exported for reuse by the
 * local candidate loop (scripts/dev/candidate.mjs), which boots packaged artifacts the same way.
 */
export async function stopChild(child, graceMs = 30_000) {
  if (!child?.pid) return;
  // Fast path: already reaped (crashed mid-smoke, or exited before this call) — nothing
  // left to signal or wait for.
  if (hasExited(child)) return;

  let onSettled;
  const exited = new Promise((resolve) => {
    onSettled = () => resolve();
    child.once("exit", onSettled);
    child.once("close", onSettled);
  });
  // Race the exit/close promise against a timeout; then re-read authoritative state, so a
  // same-tick exit that lost the race still counts. Timer is always cleared.
  const waitForExit = (ms) => {
    let timer;
    return Promise.race([
      exited,
      new Promise((resolve) => {
        timer = setTimeout(resolve, ms);
      }),
    ])
      .finally(() => clearTimeout(timer))
      .then(() => hasExited(child));
  };

  try {
    // Re-check AFTER attaching: if the process died in the gap between the fast path and
    // listener attach, once("exit") can never fire (event already emitted), and without
    // this waitForExit would burn the full grace window.
    if (hasExited(child)) return;

    try {
      if (process.platform === "win32") {
        // Native SQLite commits the setting to disk before this smoke ends the
        // process tree. The forced WASM profile uses POSIX graceful shutdown.
        spawnSync("taskkill.exe", ["/PID", String(child.pid), "/T", "/F"], { stdio: "ignore" });
      } else {
        process.kill(-child.pid, "SIGTERM");
      }
    } catch {
      /* group already gone */
    }
    if (await waitForExit(graceMs)) return;

    try {
      if (process.platform === "win32") child.kill("SIGKILL");
      else process.kill(-child.pid, "SIGKILL");
    } catch {
      /* group already gone */
    }
    if (!(await waitForExit(5_000))) {
      throw new Error(
        `[pack-boot] server process group ${child.pid} still alive 5s after SIGKILL — ` +
          "refusing to reboot on the same port"
      );
    }
  } finally {
    child.removeListener("exit", onSettled);
    child.removeListener("close", onSettled);
  }
}

/**
 * Boot the installed CLI once on an isolated DATA_DIR. The child is spawned detached:true
 * so it leads its own process group — stopChild() relies on that to SIGTERM the whole tree.
 * The caller owns shutdown so the graceful DB flush lands before teardown.
 */
function spawnServer(prefix, port, dataDir, driver) {
  const [command, args] = installedCliArgs(prefix, [
    "serve",
    "--port",
    String(port),
    "--log",
    "--no-open",
  ]);
  const child = spawn(command, args, {
    env: {
      ...process.env,
      PORT: String(port),
      OMNIROUTE_SERVER_HOST: "127.0.0.1",
      DATA_DIR: dataDir,
      JWT_SECRET: "",
      API_KEY_SECRET: "",
      OMNIROUTE_CLI_SKIP_DEFAULT_DATA_ENV: "1",
      OMNIROUTE_CLI_SKIP_REPO_ENV: "1",
      DISABLE_SQLITE_AUTO_BACKUP: "true",
      OMNIROUTE_SKIP_SYSTEM_TRUST: "1",
      OMNIROUTE_PACK_BOOT_SMOKE: "1",
      OMNIROUTE_PACK_BOOT_FORCE_SQLJS: driver === "sql.js" ? "1" : "0",
      INITIAL_PASSWORD: "pack-boot-machine-token-auth-required",
    },
    stdio: ["ignore", "pipe", "pipe"],
    detached: true,
  });
  const tail = [];
  child.on("error", (error) => tail.push(error.message));
  let retainedChars = 0;
  const keepTail = (chunk) => {
    const text = String(chunk);
    tail.push(text);
    retainedChars += text.length;
    while (retainedChars > MAX_SERVER_OUTPUT_CHARS && tail.length > 1) {
      retainedChars -= tail.shift().length;
    }
  };
  child.stdout.on("data", keepTail);
  child.stderr.on("data", keepTail);
  return { child, tail };
}

/**
 * Derive the loopback machine token exactly as the installed CLI would for this install.
 * Since #13679/#13909 the token salt is per-install, persisted under <DATA_DIR>, so the
 * derivation MUST see the same DATA_DIR the server boots on — otherwise the CLI resolves
 * a different salt, the server rejects the token and health serves the anonymous view.
 */
export function derivePackagedCliToken(packageRoot, dataDir) {
  const cliModuleUrl = pathToFileURL(
    path.join(packageRoot, "bin", "cli", "utils", "cliToken.mjs")
  ).href;
  return execFileSync(
    process.execPath,
    [
      "--input-type=module",
      "--eval",
      "import(process.argv[1]).then(async m => process.stdout.write(await m.getCliToken()))",
      cliModuleUrl,
    ],
    { encoding: "utf8", env: { ...process.env, DATA_DIR: dataDir } }
  ).trim();
}

async function verifyMachineTokenAuth(baseUrl, cliToken) {
  const endpoint = `${baseUrl}/api/cli/whoami`;
  const unauthenticatedStatus = (await fetch(endpoint)).status;
  const invalidStatus = (
    await fetch(endpoint, { headers: { "x-omniroute-cli-token": "0".repeat(64) } })
  ).status;
  const authenticatedStatus = (
    await fetch(endpoint, { headers: { "x-omniroute-cli-token": cliToken } })
  ).status;
  return evaluateMachineTokenAuth({
    cliToken,
    unauthenticatedStatus,
    invalidStatus,
    authenticatedStatus,
  });
}

/** Poll /api/monitoring/health until the packed version answers or the boot deadline passes. */
async function waitForHealthy(port, child, expectedVersion, cliToken) {
  // Seed from authoritative state (Node sets these synchronously at death), then attach a
  // named once-listener, then re-check: a child that died before this call, or in the gap
  // before the listener attached, would otherwise never fire "exit" and waste the deadline.
  const exitDescriptor = (code, signal) => (signal ? `signal ${signal}` : `code ${code ?? -1}`);
  let childExit = hasExited(child) ? exitDescriptor(child.exitCode, child.signalCode) : null;
  const onChildExit = (code, signal) => {
    childExit = exitDescriptor(code, signal);
  };
  child.once("exit", onChildExit);
  if (hasExited(child)) {
    childExit = exitDescriptor(child.exitCode, child.signalCode);
  }

  const deadline = Date.now() + BOOT_DEADLINE_MS;
  let verdict = { ok: false, failures: ["never polled"] };
  try {
    while (Date.now() < deadline) {
      if (childExit !== null) {
        return { ok: false, failures: [`process exited (${childExit}) before serving`] };
      }
      try {
        const res = await fetch(`http://127.0.0.1:${port}/api/monitoring/health`, {
          headers: { "x-omniroute-cli-token": cliToken },
        });
        const body = await res.json().catch(() => null);
        verdict = evaluateBoot(res.status, body, expectedVersion);
        if (verdict.ok) return verdict;
      } catch {
        // not listening yet — keep polling
      }
      await new Promise((r) => setTimeout(r, POLL_INTERVAL_MS));
    }
    return verdict;
  } finally {
    child.removeListener("exit", onChildExit);
  }
}

/**
 * Read the current debugMode setting and return the EXACT boolean. A missing or non-boolean
 * field throws: coercing with `=== true` would read `false` for a malformed response and
 * could falsely "pass" persistence whenever the expected value happens to be false.
 */
async function readSettingsDebugMode(baseUrl, cliToken) {
  const { response, body } = await readJsonResponse(`${baseUrl}/api/settings`, {
    headers: { "x-omniroute-cli-token": cliToken },
  });
  if (response.status !== 200 || !body || typeof body !== "object") {
    throw new Error(`settings GET HTTP ${response.status} or non-JSON body`);
  }
  if (typeof body.debugMode !== "boolean") {
    throw new Error(`settings debugMode is ${typeof body.debugMode} (expected boolean)`);
  }
  return body.debugMode;
}

/**
 * The probe lives in the CLI runtime module, which resolves DATA_DIR when it loads. Load it
 * after this check gets its own data directory, as the other app-loading checks do
 * (tests/unit/repo-checks-isolate-datadir.test.ts).
 */
async function loadConsumerSqliteProbe() {
  if (process.env.OMNIROUTE_ALLOW_DEFAULT_DATA_DIR !== "1") {
    await import("../../tests/_setup/isolateDataDir.ts");
  }
  return (await import("../../bin/cli/runtime/nativeDeps.mjs")).probeBetterSqlite;
}

/**
 * Loads every native binding of the installed package, whichever driver the server boots on.
 * Only --sqlite-driver better-sqlite3 used to do it, so a dependency update that nested a second
 * onnxruntime-node passed every rehearsal and first failed in npm-publish.yml, after the tag.
 */
async function verifyNativeBindings(packageRoot, profile) {
  const probeBetterSqlite = await loadConsumerSqliteProbe();
  if (!probeBetterSqlite(path.join(packageRoot, "dist"))) {
    throw new Error("consumer better-sqlite3 failed SELECT 42 in :memory:");
  }
  log("consumer better-sqlite3 passed SELECT 42 in :memory:");
  verifyOptionalCpuRuntime(packageRoot, profile);
}

async function main() {
  const ROOT = process.cwd();
  const argv = process.argv.slice(2);
  const rootManifest = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  const expectedVersion = readSmokeOption(argv, "--expected-version") ?? rootManifest.version;
  let prebuilt;
  try {
    prebuilt = resolvePrebuiltTarballOption();
    if (!prebuilt && !fs.existsSync(path.join(ROOT, "dist", "server.js"))) {
      console.error("[pack-boot] dist/server.js missing — run `npm run build:cli` first");
      process.exit(2);
    }
    // Validate before creating any workspace: a bad --tarball fails fast, packs nothing.
    if (prebuilt) {
      prebuilt = verifyPrebuiltTarball(prebuilt, {
        expectedName: rootManifest.name,
        expectedVersion,
      });
    }
  } catch (e) {
    console.error(`[pack-boot] ❌ ${e.message}`);
    process.exit(1);
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-pack-boot-"));
  let child = null;
  let tail = [];
  let exitCode = 1;
  let primaryError = null; // a smoke-logic failure: boot/PATCH/GET/restart, or an in-flow stop
  let cleanupError = null; // recorded ONLY in finally, ONLY for a final stopChild failure
  let shutdownConfirmed = false; // process group confirmed stopped → safe to rm the workspace
  try {
    if (prebuilt) log(`using prebuilt tarball ${prebuilt} (v${expectedVersion}) — not packing`);
    else log(`packing v${expectedVersion}…`);
    // One code path for both modes; a prebuilt tarball is re-verified (a few seconds of
    // gunzip) rather than trusted from the early check.
    const { tarball } = obtainTarball({
      root: ROOT,
      destDir: tmp,
      prebuilt,
      expectedName: rootManifest.name,
      expectedVersion,
    });
    await verifyTarballDigest(tarball, readSmokeOption(argv, "--tarball-sha256"));
    const { profile, driver } = resolveSmokeOptions(argv);
    if (driver === "sql.js" && process.platform === "win32") {
      throw new Error("The forced sql.js smoke requires POSIX graceful shutdown");
    }
    log(`installing ${path.basename(tarball)} into a clean prefix (profile=${profile})`);
    const prefix = path.join(tmp, "prefix");
    const plan = planGlobalInstall({ workDir: tmp, prefix, spec: tarball, profile });
    const install = runSmokeNpm(plan.args, {
      npmCli: readSmokeOption(argv, "--npm-cli"),
      cwd: plan.cwd,
      env: plan.env,
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
    });
    if (install.stdout) process.stdout.write(install.stdout);
    if (install.stderr) process.stderr.write(install.stderr);
    if (install.error) throw install.error;
    if (install.status !== 0 || /ENOSPC|no space left on device/i.test(install.stderr)) {
      throw new Error(`npm install failed or exhausted disk space (exit ${install.status})`);
    }
    if (
      profile === "legacy-active" &&
      !install.stdout.includes(`omniroute@${expectedVersion} postinstall`)
    ) {
      throw new Error("legacy-active install did not execute the package postinstall");
    }
    const packageRoot = packageRootFor(prefix);
    const missingSqlJsFiles = findMissingSqlJsRuntimeFiles(packageRoot);
    if (missingSqlJsFiles.length > 0) {
      throw new Error(
        `installed package is missing the sql.js runtime contract: ${missingSqlJsFiles.join(", ")}`
      );
    }
    log("installed package contains the complete sql.js WASM runtime");
    const missingMachineTokenFiles = findMissingMachineTokenRuntimeFiles(packageRoot);
    if (missingMachineTokenFiles.length > 0) {
      throw new Error(
        `installed package is missing the node-machine-id runtime contract: ${missingMachineTokenFiles.join(", ")}`
      );
    }
    log("installed package contains the node-machine-id runtime");
    const missingDocsFiles = findMissingDocsRuntimeFiles(packageRoot);
    if (missingDocsFiles.length > 0) {
      throw new Error(
        `installed package is missing the docs runtime contract: ${missingDocsFiles.join(", ")}`
      );
    }
    const forbiddenDocsPaths = findForbiddenDocsRuntimePaths(packageRoot);
    if (forbiddenDocsPaths.length > 0) {
      throw new Error(
        `installed package carries translated docs mirrors the npm package must not ship: ${forbiddenDocsPaths.join(", ")}`
      );
    }
    log("installed package contains jsdom and no translated docs mirrors");
    const missingPasskeyFiles = findMissingPasskeyRuntimeFiles(packageRoot);
    if (missingPasskeyFiles.length > 0) {
      throw new Error(
        `installed package is missing the passkey runtime contract: ${missingPasskeyFiles.join(", ")}`
      );
    }
    log("installed package contains the external @simplewebauthn/server");
    await verifyNativeBindings(packageRoot, profile);

    const port = pickPort();
    const dataDir = path.join(tmp, "data");
    fs.mkdirSync(dataDir, { recursive: true });
    const packagedCliToken = derivePackagedCliToken(packageRoot, dataDir);
    const [helpCommand, helpArgs] = installedCliArgs(prefix, ["--help"]);
    execFileSync(helpCommand, helpArgs, {
      env: { ...process.env, DATA_DIR: dataDir },
      timeout: 30_000,
    });

    // BOOT #1 — boot, prove the forced sql.js tier, PATCH a setting, then shut down cleanly
    // so the sql.js adapter's graceful persist actually lands on disk. The in-flow stopChild
    // THROWS on failure; that lands in catch as primaryError and boot #2 never starts.
    log(`boot #1: installed CLI on :${port} (DATA_DIR isolated)…`);
    ({ child, tail } = spawnServer(prefix, port, dataDir, driver));
    let verdict = await waitForHealthy(port, child, expectedVersion, packagedCliToken);
    if (verdict.ok) {
      log(`healthy: HTTP 200, version ${expectedVersion}`);
      const baseUrl = `http://127.0.0.1:${port}`;
      const machineAuth = await verifyMachineTokenAuth(baseUrl, packagedCliToken);
      if (!machineAuth.ok) {
        verdict = machineAuth;
      } else {
        log("machine-token auth passed with no/invalid/valid contrast controls");
      }
      const roundTrip = verdict.ok
        ? await verifySettingsRoundTrip(baseUrl, tail.join(""), packagedCliToken, driver)
        : { ok: false, failures: verdict.failures };
      if (roundTrip.ok) {
        log(`settings write/read succeeded through ${driver}`);
        await stopChild(child); // throws here → primaryError; boot #2 is skipped
        child = null;

        // BOOT #2 — same DATA_DIR, fresh process: the value must be read back FROM DISK.
        log("boot #2: rebooting on the same DATA_DIR to prove disk persistence…");
        ({ child, tail } = spawnServer(prefix, port, dataDir, driver));
        verdict = await waitForHealthy(port, child, expectedVersion, packagedCliToken);
        if (verdict.ok) {
          log(`healthy: HTTP 200, version ${expectedVersion}`);
          const restartValue = await readSettingsDebugMode(
            `http://127.0.0.1:${port}`,
            packagedCliToken
          );
          const persistence = evaluateRestartPersistence({
            expectedValue: roundTrip.expectedValue,
            restartValue,
          });
          const driverFailure = sqliteBootFailure(tail.join(""), driver);
          if (driverFailure) persistence.failures.push(driverFailure);
          if (persistence.ok && !driverFailure) {
            log("value survived a clean shutdown + restart — disk persistence proven");
            await stopChild(child); // throws here → primaryError
            child = null;
            const [resetCommand, resetArgs] = installedCliArgs(
              prefix,
              ["--password-stdin"],
              "omniroute-reset-password"
            );
            execFileSync(resetCommand, resetArgs, {
              input: "pack-boot-reset-test-only",
              env: { ...process.env, DATA_DIR: dataDir },
              timeout: 30_000,
            });
            log("both installed CLI entry points ran successfully");
            exitCode = 0;
          } else {
            verdict = { ...persistence, ok: false };
          }
        }
      } else {
        verdict = roundTrip;
      }
    }
    if (!verdict.ok) {
      primaryError = new Error(verdict.failures.join("; "));
      exitCode = 1;
    }
  } catch (e) {
    // Every smoke-logic failure — boot/PATCH/GET/restart AND in-flow stopChild throws.
    primaryError = e;
    exitCode = 1;
  } finally {
    // Tear down whatever is still running. This block records ONLY a stopChild failure,
    // and never overwrites primaryError.
    if (child) {
      try {
        await stopChild(child);
        shutdownConfirmed = true;
      } catch (e) {
        cleanupError = e; // still !shutdownConfirmed → workspace preserved below
      }
      child = null;
    } else {
      // Stopped in-flow (already confirmed) or never spawned — nothing left to confirm.
      shutdownConfirmed = true;
    }
    // Remove the workspace ONLY after confirmed shutdown; a process group that refused to
    // die keeps its DATA_DIR for diagnosis.
    if (shutdownConfirmed) {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  }

  // Report primaryError as the smoke failure; report cleanupError separately. Either one
  // fails the gate.
  if (primaryError) {
    console.error(`[pack-boot] ❌ smoke FAILED: ${primaryError.message}`);
    if (tail.length) {
      console.error(
        "[pack-boot] last server output:\n" + tail.join("").split("\n").slice(-40).join("\n")
      );
    }
  }
  if (cleanupError) {
    console.error(`[pack-boot] ❌ final shutdown FAILED: ${cleanupError.message}`);
    exitCode = 1;
  }
  if (exitCode === 0) {
    log("✅ the packed tarball boots AND persists — #7065 class gate green");
  }
  if (!shutdownConfirmed) {
    console.error(
      `[pack-boot] ⚠ process group not confirmed stopped — workspace preserved for diagnosis: ${tmp}`
    );
  }
  process.exit(exitCode);
}

const isDirectRun = process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename;
if (isDirectRun) {
  main().catch((e) => {
    console.error("[pack-boot] fatal:", e.message);
    process.exit(1);
  });
}
