#!/usr/bin/env node

import fs from "node:fs/promises";
import { existsSync, mkdirSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { realpathSync } from "node:fs";
import {
  generateGlobalErrorMessages,
  generateRouteHandlerMessages,
} from "../i18n/generate-global-error-messages.mjs";
import {
  assembleStandalone,
  syncStandaloneNativeAssets as _syncNativeAssets,
  syncStandaloneExtraModules as _syncExtraModules,
} from "./assembleStandalone.mjs";
import { verifyColocatedStandaloneWorkers } from "./colocate-standalone.mjs";
import {
  isBackendOnlyBuild,
  isContributorBuild,
  shouldBuildStandalone,
  stubContributorInstrumentation,
  stubDashboardPages,
  restoreDashboardPages,
} from "./backendOnlyPages.mjs";

export { shouldBuildStandalone } from "./backendOnlyPages.mjs";

/**
 * Layer 1: `app/` has been renamed to `dist/` and the App-Router collision is gone.
 * The only transient paths remaining are `.tmp/wine32` (Wine prefix used by some
 * older build tools) and `_tasks` (planning workspace).
 */

const projectRoot = process.cwd();
const distDir = path.resolve(process.env.NEXT_DIST_DIR || ".build/next");
const backupRoot = path.join(os.tmpdir(), `omniroute-build-isolated-${process.pid}-${Date.now()}`);

export function getTransientBuildPaths(rootDir = projectRoot, env = process.env) {
  const paths = [
    {
      label: "local Wine prefix",
      sourcePath: path.join(rootDir, ".tmp", "wine32"),
      backupPath: path.join(backupRoot, "wine32"),
    },
  ];

  if (env.OMNIROUTE_BUILD_MOVE_TASKS === "1") {
    paths.push({
      label: "task planning workspace",
      sourcePath: path.join(rootDir, "_tasks"),
      backupPath: path.join(backupRoot, "_tasks"),
    });
  }

  return paths;
}

async function exists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

export async function movePath(sourcePath, destinationPath, fsImpl = fs) {
  const mkdir = typeof fsImpl.mkdir === "function" ? fsImpl.mkdir.bind(fsImpl) : fs.mkdir.bind(fs);
  await mkdir(path.dirname(destinationPath), { recursive: true });

  try {
    await fsImpl.rename(sourcePath, destinationPath);
  } catch (error) {
    if (error?.code !== "EXDEV") {
      throw error;
    }

    console.warn(
      `[build-next-isolated] EXDEV while moving ${sourcePath} -> ${destinationPath}; falling back to copy/remove`
    );
    await fsImpl.cp(sourcePath, destinationPath, {
      recursive: true,
      preserveTimestamps: true,
      force: false,
      errorOnExist: true,
    });
    await fsImpl.rm(sourcePath, { recursive: true, force: true });
  }
}

/**
 * Best-effort: physically create the isolated Windows profile dirs that
 * resolveNextBuildEnv() may have pointed APPDATA/LOCALAPPDATA at. No-op when
 * resolveNextBuildEnv didn't set them (non-Windows, or NEXT_DIST_DIR already set).
 */
export function ensureWindowsBuildProfileDirs(env, mkdirImpl = mkdirSync) {
  if (!env?.APPDATA || !env?.LOCALAPPDATA) return;
  mkdirImpl(env.APPDATA, { recursive: true });
  mkdirImpl(env.LOCALAPPDATA, { recursive: true });
}

/**
 * Return the RAM limit visible to a build process, including container quotas.
 * Node 22+/24+ exposes cgroup/job-object limits through constrainedMemory().
 * Ignore zero (unconstrained) and unsafe values rather than taking them as RAM.
 */
export function getEffectiveBuildMemoryBytes(
  physicalBytes = os.totalmem(),
  constrainedBytes = process.constrainedMemory?.()
) {
  const usable = [physicalBytes, constrainedBytes].filter(
    (value) => Number.isSafeInteger(value) && value > 0
  );
  return usable.length ? Math.min(...usable) : null;
}

/**
 * #18184: the default Turbopack build can exceed a 16 GiB machine's available
 * RAM; webpack has completed on that machine. Only choose a different default
 * when the operator has not set OMNIROUTE_USE_TURBOPACK.
 */
export function getLowMemoryBuildWarning(
  baseEnv = process.env,
  memoryBytes = getEffectiveBuildMemoryBytes()
) {
  if (baseEnv.OMNIROUTE_USE_TURBOPACK === "0") return null;
  if (Number.isSafeInteger(memoryBytes) && memoryBytes > 16 * 1024 ** 3) return null;
  const memory =
    Number.isSafeInteger(memoryBytes) && memoryBytes > 0
      ? `${(memoryBytes / 1024 ** 3).toFixed(1)} GiB`
      : "unknown";
  if (resolveNextBuildBundlerFlag(baseEnv, memoryBytes) === "--webpack") {
    return `[build-next-isolated] #18184: build RAM limit ${memory}; selecting webpack automatically to avoid Turbopack OOM. Set OMNIROUTE_USE_TURBOPACK=1 to force Turbopack.`;
  }
  return `[build-next-isolated] #18184: build RAM limit ${memory}; Turbopack explicitly selected despite OOM risk. Set OMNIROUTE_USE_TURBOPACK=0 to use webpack.`;
}

function runNextBuild() {
  return new Promise((resolve) => {
    const nextBin = path.join(projectRoot, "node_modules", "next", "dist", "bin", "next");
    const buildEnv = resolveNextBuildEnv(process.env);
    const memoryBytes = getEffectiveBuildMemoryBytes();
    const bundlerFlag = resolveNextBuildBundlerFlag(process.env, memoryBytes);
    if (bundlerFlag === "--webpack") {
      buildEnv.OMNIROUTE_DISABLE_GO_ROUTES = "1";
    }
    const memoryWarning = getLowMemoryBuildWarning(process.env, memoryBytes);
    if (memoryWarning) console.warn(memoryWarning);
    ensureWindowsBuildProfileDirs(buildEnv);
    const nextArgs = process.versions.bun
      ? [
          "--preload",
          path.join(projectRoot, "open-sse", "utils", "setupPolyfill.ts"),
          nextBin,
          "build",
          bundlerFlag,
        ]
      : [nextBin, "build", bundlerFlag];
    const child = spawn(process.execPath, nextArgs, {
      cwd: projectRoot,
      stdio: "inherit",
      env: buildEnv,
    });

    const forward = (signal) => {
      if (!child.killed) child.kill(signal);
    };

    process.on("SIGINT", forward);
    process.on("SIGTERM", forward);

    child.on("exit", (code, signal) => {
      process.off("SIGINT", forward);
      process.off("SIGTERM", forward);
      if (signal) {
        resolve({ code: 1, signal });
        return;
      }
      resolve({ code: code ?? 1, signal: null });
    });
  });
}

export function resolveNextBuildBundlerFlag(
  baseEnv = process.env,
  memoryBytes = getEffectiveBuildMemoryBytes()
) {
  // A blank value is common when Compose forwards an unset shell variable.
  // Treat it like an absent opt-in instead of accidentally forcing Turbopack
  // on a RAM-constrained host. Keep "0" and all NONEMPTY overrides authoritative.
  const override = baseEnv.OMNIROUTE_USE_TURBOPACK;
  if (override !== undefined && override !== "") {
    return override === "0" ? "--webpack" : "--turbopack";
  }
  // Default to the build path confirmed to work at 16 GiB (#18184). A bad RAM
  // reading also prefers webpack; on sufficiently large hosts keep Turbopack.
  return Number.isSafeInteger(memoryBytes) && memoryBytes > 16 * 1024 ** 3
    ? "--turbopack"
    : "--webpack";
}

/**
 * Deterministic per-process isolated Windows user-profile directory, used to
 * sandbox HOME/USERPROFILE/APPDATA/LOCALAPPDATA for the spawned `next build`.
 * Kept as a separate helper (rather than inline in resolveNextBuildEnv) so the
 * directory-creation side effect (ensureWindowsBuildProfileDirs) can be invoked
 * once per real build without re-deriving the path.
 */
export function getWindowsBuildProfileDir() {
  return path.join(os.tmpdir(), `omniroute-build-winhome-${process.pid}`);
}

export function resolveNextBuildEnv(baseEnv = process.env, platform = process.platform) {
  const env = {
    ...baseEnv,
    NEXT_PRIVATE_BUILD_WORKER: baseEnv.NEXT_PRIVATE_BUILD_WORKER || "0",
    // Reliable build signal inherited by every spawned `next build` worker.
    // Next.js workers sometimes drop NEXT_PHASE, so DB entry points key off
    // OMNIROUTE_BUILDING=1 to stub out SQLite and never load the native
    // better-sqlite3 addon (its Statement destructor SIGABRTs at worker
    // teardown: node::RemoveEnvironmentCleanupHook). (#10060)
    OMNIROUTE_BUILDING: "1",
    // No telemetry, anywhere: disable Next.js's anonymous build-time telemetry
    // on every build path (local, CI, Docker), not just the image build.
    NEXT_TELEMETRY_DISABLED: baseEnv.NEXT_TELEMETRY_DISABLED || "1",
  };

  // Windows-only: `next build`'s static-generation glob scan and framework cache
  // helpers walk %USERPROFILE%/AppData, which on GitHub-hosted Windows runners (and
  // some OneDrive-backed dev profiles) contains reparse points/junctions that raise
  // EPERM during Next's file-system scans. `.github/workflows/electron-release.yml`
  // ("Sanitize Windows home directory" step) already patches USERPROFILE for the CI
  // runner, but that only covers the electron-release CI job — a local `npm run
  // build` on Windows (or any other Windows CI path that calls this script
  // directly) hits the same EPERM unprotected. Doing the isolation here covers
  // every caller of build-next-isolated.mjs, not just one workflow step. Skipped
  // when a caller has already sandboxed the build via NEXT_DIST_DIR (the existing
  // signal this file already reads for "isolated build" callers — see `distDir`
  // above) to avoid double-isolating nested build invocations.
  // Port of decolua/9router#2402 ("fix(build): isolate Windows HOME/AppData
  // during next build").
  if (platform === "win32" && !baseEnv.NEXT_DIST_DIR) {
    const buildHomeDir = getWindowsBuildProfileDir();
    env.HOME = buildHomeDir;
    env.USERPROFILE = buildHomeDir;
    env.APPDATA = path.join(buildHomeDir, "AppData", "Roaming");
    env.LOCALAPPDATA = path.join(buildHomeDir, "AppData", "Local");
    // Next 16.3.8+'s SWC loader validates the DACL of the native-binding cache
    // root and refuses one under os.tmpdir(): the sandbox inherits BUILTIN\Users
    // replacement rights from the temp ancestor, and the build dies with
    // "Failed to load native binding / swc.win32-x64-msvc.node" (observed
    // 2026-10-14 on local Windows builds; upstream CI is Linux-only, unreported).
    // Pin the cache to the real per-user LOCALAPPDATA — outside the sandbox,
    // tight DACL. The loader's own error names SWC_NATIVE_BINDING_CACHE.
    env.SWC_NATIVE_BINDING_CACHE =
      baseEnv.SWC_NATIVE_BINDING_CACHE ||
      path.join(
        baseEnv.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local"),
        "swc-native-cache-omniroute"
      );
  }

  // Raise the Node heap for the spawned `next build`. The webpack production pass
  // ("Compiling instrumentation" bundles the whole server graph) is the heaviest
  // phase and overflows V8's default ~2 GB ceiling on memory-constrained machines,
  // stalling/OOMing local `npm run build` (npm-global installs). #4076/#4104 fixed
  // this only in the Docker builder stage (ENV NODE_OPTIONS); the local/native path
  // was left unprotected. Respect an existing --max-old-space-size (Docker already
  // sets one — don't clobber/duplicate) and let OMNIROUTE_BUILD_MEMORY_MB override.
  // NOTE (#6409): --max-old-space-size only bounds V8's JS heap — it does NOT bound
  // Turbopack's native (Rust, off-V8-heap) memory. Since #18184 an unset
  // OMNIROUTE_USE_TURBOPACK already selects webpack at <= 16 GiB of effective RAM
  // (resolveNextBuildBundlerFlag); if Turbopack still OOMs, set OMNIROUTE_USE_TURBOPACK=0
  // instead of raising this heap value; see docs/reference/ENVIRONMENT.md.
  if (!/--max-old-space-size/.test(env.NODE_OPTIONS || "")) {
    // Default 8 GB (was 4 GB): the clean module graph peaks ~3.9 GB during the webpack
    // production pass, which brushed the old 4 GB ceiling on a borderline OOM. 8 GB gives
    // headroom without risk. NOTE: heap size does NOT fix a poisoned scope — if the build
    // OOMs/livelocks far above this, check for worktrees/cruft leaking into the tsconfig
    // scope (run `npm run check:build-scope`), not for "more heap". See incident 2026-06-25.
    const heapMb = Number(baseEnv.OMNIROUTE_BUILD_MEMORY_MB) || 8192;
    env.NODE_OPTIONS = `${env.NODE_OPTIONS || ""} --max-old-space-size=${heapMb}`.trim();
  }

  return env;
}

async function resetStandaloneOutput(rootDir = projectRoot, fsImpl = fs) {
  // Use the module-level distDir so NEXT_DIST_DIR is respected
  const resolvedDistDir =
    rootDir === projectRoot
      ? distDir
      : path.join(rootDir, process.env.NEXT_DIST_DIR || ".build/next");
  const standaloneRoot = path.join(resolvedDistDir, "standalone");
  if (!(await exists(standaloneRoot))) return;

  const staleStandaloneBackup = path.join(backupRoot, "standalone-stale");

  await movePath(standaloneRoot, staleStandaloneBackup, fsImpl);
  console.log("[build-next-isolated] Moved stale standalone output out of the build path");
}

export async function pruneStandaloneArtifacts(rootDir = projectRoot, fsImpl = fs) {
  const resolvedDistDirForPrune =
    rootDir === projectRoot
      ? distDir
      : path.join(rootDir, process.env.NEXT_DIST_DIR || ".build/next");
  const standaloneRoot = path.join(resolvedDistDirForPrune, "standalone");
  const pruneTargets = [path.join(standaloneRoot, "_tasks")];

  for (const targetPath of pruneTargets) {
    if (!(await exists(targetPath))) continue;
    await fsImpl.rm(targetPath, { recursive: true, force: true });
    console.log(
      `[build-next-isolated] Pruned standalone artifact: ${path.relative(rootDir, targetPath)}`
    );
  }
}

export async function syncStandaloneNativeAssets(
  rootDir = projectRoot,
  fsImpl = fs,
  log = console
) {
  return _syncNativeAssets(rootDir, fsImpl, log);
}

export async function syncStandaloneExtraModules(
  rootDir = projectRoot,
  fsImpl = fs,
  log = console
) {
  return _syncExtraModules(rootDir, fsImpl, log);
}

export function colocateAndVerifyStandaloneWorkers(
  rootDir = projectRoot,
  standaloneDir = path.join(distDir, "standalone"),
  spawnImpl = spawnSync,
  verifyImpl = verifyColocatedStandaloneWorkers
) {
  const scriptPath = path.join(rootDir, "scripts", "build", "colocate-standalone.mjs");
  const result = spawnImpl(process.execPath, [scriptPath], {
    cwd: rootDir,
    env: { ...process.env, OMNIROUTE_STANDALONE_DIR: standaloneDir },
    stdio: "inherit",
  });
  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    throw new Error(
      `[build-next-isolated] colocate-standalone failed with exit code ${result.status ?? "unknown"}`
    );
  }
  verifyImpl(standaloneDir);
}

export const WEBPACK_V1_ROUTE_SHIMS = [
  {
    relPath: path.join("src", "app", "api", "v1", "chat", "completions", "route.ts"),
    content: 'export { OPTIONS, POST } from "./handler";\n',
  },
  {
    relPath: path.join("src", "app", "api", "v1", "messages", "route.ts"),
    content: 'export { OPTIONS, POST } from "./handler";\n',
  },
  {
    relPath: path.join("src", "app", "api", "v1", "models", "route.ts"),
    content: 'export { GET, HEAD, OPTIONS } from "./handler";\n',
  },
  {
    relPath: path.join("src", "app", "api", "v1", "[...path]", "route.ts"),
    content: [
      'import { CORS_HEADERS, handleCorsOptions } from "@/shared/utils/cors";',
      "",
      "type RouteContext = { params: Promise<{ path?: string[] }> };",
      "",
      "async function notFound(context: RouteContext, isHead = false): Promise<Response> {",
      "  const resolved = await context.params;",
      '  const routePath = Array.isArray(resolved?.path) ? resolved.path.filter(Boolean).join("/") : "";',
      '  const headers = { "Content-Type": "application/json", ...CORS_HEADERS };',
      "  if (isHead) return new Response(null, { status: 404, headers });",
      "  return Response.json(",
      "    {",
      "      error: {",
      "        message: `Unknown API route: /v1/${routePath}`,",
      '        type: "not_found",',
      '        code: "unknown_route",',
      "      },",
      "    },",
      "    { status: 404, headers }",
      "  );",
      "}",
      "",
      "export async function OPTIONS(): Promise<Response> {",
      "  return handleCorsOptions();",
      "}",
      "",
      "export async function HEAD(_req: Request, context: RouteContext): Promise<Response> {",
      "  return notFound(context, true);",
      "}",
      "",
      "export async function GET(_req: Request, context: RouteContext): Promise<Response> {",
      "  return notFound(context);",
      "}",
      "",
      "export async function POST(_req: Request, context: RouteContext): Promise<Response> {",
      "  return notFound(context);",
      "}",
      "",
      "export async function PUT(_req: Request, context: RouteContext): Promise<Response> {",
      "  return notFound(context);",
      "}",
      "",
      "export async function PATCH(_req: Request, context: RouteContext): Promise<Response> {",
      "  return notFound(context);",
      "}",
      "",
      "export async function DELETE(_req: Request, context: RouteContext): Promise<Response> {",
      "  return notFound(context);",
      "}",
      "",
    ].join("\n"),
  },
];

const GO_CATCHALL_REL = path.join("src", "app", "api", "v1", "[...path]", "route.go");

export async function restoreWebpackGoRoutesFallback(state, fsImpl = fs) {
  if (!state) return;
  const errors = [];
  for (let i = state.createdShims.length - 1; i >= 0; i -= 1) {
    const shimPath = state.createdShims[i];
    try {
      await fsImpl.rm(shimPath, { force: true });
    } catch (err) {
      errors.push(err);
    }
  }
  state.createdShims.length = 0;

  if (state.movedGoRoute) {
    try {
      await movePath(state.backupGoRoutePath, state.goRoutePath, fsImpl);
      state.movedGoRoute = false;
    } catch (err) {
      errors.push(err);
    }
  }

  if (errors.length > 0) {
    throw errors[0];
  }
}

export async function prepareWebpackGoRoutesFallback(
  rootDir = projectRoot,
  fallbackBackupRoot = backupRoot,
  fsImpl = fs,
  sharedState = null
) {
  const goRoutePath = path.join(rootDir, GO_CATCHALL_REL);
  const backupGoRoutePath = path.join(fallbackBackupRoot, "route.go");
  const state = sharedState ?? {
    goRoutePath,
    backupGoRoutePath,
    movedGoRoute: false,
    createdShims: [],
  };
  state.goRoutePath = goRoutePath;
  state.backupGoRoutePath = backupGoRoutePath;
  if (!Array.isArray(state.createdShims)) {
    state.createdShims = [];
  }

  let hasGoRoute = false;
  try {
    await fsImpl.access(goRoutePath);
    hasGoRoute = true;
  } catch {
    hasGoRoute = false;
  }

  try {
    if (hasGoRoute) {
      await movePath(goRoutePath, backupGoRoutePath, fsImpl);
      state.movedGoRoute = true;
    }

    for (const shim of WEBPACK_V1_ROUTE_SHIMS) {
      const shimPath = path.join(rootDir, shim.relPath);
      let alreadyExists = false;
      try {
        await fsImpl.access(shimPath);
        alreadyExists = true;
      } catch {
        alreadyExists = false;
      }
      if (alreadyExists) continue;
      await fsImpl.mkdir(path.dirname(shimPath), { recursive: true });
      state.createdShims.push(shimPath);
      await fsImpl.writeFile(shimPath, shim.content, "utf8");
    }
  } catch (err) {
    await restoreWebpackGoRoutesFallback(state, fsImpl);
    throw err;
  }

  return state;
}

/**
 * `main()` only logs an error thrown by `assembleStandalone`, so a broken import in the password
 * reset command would otherwise publish an image without it. A missing file also reveals an
 * assembly that stopped earlier. A failure after the command is written is still only logged.
 */
export function verifyResetPasswordCommand(
  rootDir = projectRoot,
  standaloneDir = path.join(distDir, "standalone")
) {
  const command = path.join("bin", "reset-password.mjs");
  if (!existsSync(path.join(rootDir, command))) return;
  if (existsSync(path.join(standaloneDir, command))) return;
  throw new Error(
    `[build-next-isolated] the standalone output has no ${command}: the assembly stopped before writing it (see the "error assembling standalone" message above)`
  );
}

export async function main() {
  const movedPaths = [];
  const transientBuildPaths = getTransientBuildPaths();

  // Backend-only fast build: replace the dashboard leaf pages with zero-cost stubs so
  // `next build` skips the frontend (client vendor chunks + prerender) while keeping every
  // API route handler. Restored in `finally` and on SIGINT/SIGTERM (git-recoverable regardless).
  let stubbedPages = [];
  let goRoutesFallback = null;
  let goRouteRestoreFailed = false;
  let signalHandlersAttached = false;
  const attachFatalSignalHandlers = () => {
    if (signalHandlersAttached) return;
    signalHandlersAttached = true;
    process.once("SIGINT", onFatalSignal);
    process.once("SIGTERM", onFatalSignal);
  };
  const restoreStubbedPagesOnce = () => {
    if (stubbedPages.length > 0) {
      restoreDashboardPages(stubbedPages);
      stubbedPages = [];
    }
  };
  const restoreGoRoutesFallbackOnce = async () => {
    if (!goRoutesFallback) return;
    const state = goRoutesFallback;
    goRoutesFallback = null;
    await restoreWebpackGoRoutesFallback(state);
  };
  const onFatalSignal = (signal) => {
    console.warn(`[build-next-isolated] Received ${signal} — restoring build state before exit`);
    restoreStubbedPagesOnce();
    void restoreGoRoutesFallbackOnce()
      .catch((err) => {
        console.error("[build-next-isolated] Signal restore error:", err);
      })
      .finally(() => process.exit(1));
  };

  try {
    generateGlobalErrorMessages(projectRoot);
    generateRouteHandlerMessages(projectRoot);
    for (const entry of transientBuildPaths) {
      if (!(await exists(entry.sourcePath))) continue;
      await movePath(entry.sourcePath, entry.backupPath);
      movedPaths.push(entry);
    }

    if (isBackendOnlyBuild()) {
      console.log(
        "[build-next-isolated] OMNIROUTE_BUILD_BACKEND_ONLY set — building API only (dashboard UI stubbed)"
      );
      stubbedPages = stubDashboardPages(projectRoot);
      if (isContributorBuild()) {
        stubbedPages.push(...stubContributorInstrumentation(projectRoot));
        console.log(
          "[build-next-isolated] Contributor profile: instrumentation entrypoint stubbed for compile-only validation"
        );
      }
      attachFatalSignalHandlers();
    }

    await resetStandaloneOutput(projectRoot);

    if (resolveNextBuildBundlerFlag(process.env, getEffectiveBuildMemoryBytes()) === "--webpack") {
      console.log(
        "[build-next-isolated] Webpack build selected — temporarily swapping route.go for ephemeral TS v1 route shims"
      );
      attachFatalSignalHandlers();
      goRoutesFallback = {
        goRoutePath: path.join(projectRoot, GO_CATCHALL_REL),
        backupGoRoutePath: path.join(backupRoot, "route.go"),
        movedGoRoute: false,
        createdShims: [],
      };
      await prepareWebpackGoRoutesFallback(projectRoot, backupRoot, fs, goRoutesFallback);
    }

    const result = await runNextBuild();
    const standaloneDir = path.join(distDir, "standalone");
    if (result.code === 0 && (await exists(standaloneDir)) && shouldBuildStandalone()) {
      try {
        await fs.cp(path.join(projectRoot, "docs"), path.join(standaloneDir, "docs"), {
          recursive: true,
        });
        console.log("[build-next-isolated] Copied docs/ to standalone output");
      } catch (docsCopyErr) {
        console.warn("[build-next-isolated] Non-fatal error copying docs/:", docsCopyErr?.message);
      }

      try {
        await pruneStandaloneArtifacts(projectRoot);
      } catch (pruneErr) {
        console.warn(
          "[build-next-isolated] Non-fatal error pruning standalone artifacts:",
          pruneErr
        );
      }

      // Best-effort: build the TPROXY native addon (Linux-only, opt-in) BEFORE
      // assembling, so its transparent.node is present for assembleStandalone's
      // NATIVE_ASSET_ENTRIES copy. Non-Linux / no-toolchain is non-fatal — the
      // capture mode degrades gracefully when the addon is absent.
      try {
        const { buildTproxyNative } = await import("./build-tproxy-native.mjs");
        const res = buildTproxyNative(projectRoot);
        console.log(
          res.built
            ? "[build-next-isolated] Built TPROXY native addon (transparent.node)"
            : `[build-next-isolated] TPROXY native addon skipped: ${res.reason}`
        );
      } catch (nativeErr) {
        console.warn(
          "[build-next-isolated] Non-fatal error building TPROXY native addon:",
          nativeErr?.message
        );
      }

      // Package only this invocation's output. A separate local Go build can
      // continue to use the source tree's build directory for development.
      const { buildAntigravityGoTlsNative, stageAntigravityGoTlsBinary } =
        await import("./build-antigravity-go-tls.mjs");
      let goOutputDir;
      try {
        goOutputDir = await fs.mkdtemp(path.join(distDir, "antigravity-go-"));
        const res = buildAntigravityGoTlsNative(projectRoot, { outputDir: goOutputDir });
        stageAntigravityGoTlsBinary(standaloneDir, res.built ? res.outputPath : undefined);
        console.log(
          res.built
            ? "[build-next-isolated] Built Antigravity Go TLS sidecar binary"
            : `[build-next-isolated] Antigravity Go TLS sidecar skipped: ${res.reason}`
        );
      } catch (goErr) {
        stageAntigravityGoTlsBinary(standaloneDir);
        console.warn("[build-next-isolated] Antigravity Go TLS sidecar skipped:", goErr?.message);
      } finally {
        if (goOutputDir) await fs.rm(goOutputDir, { recursive: true, force: true });
      }

      try {
        console.log(
          "[build-next-isolated] Assembling standalone bundle (static + public + natives + extras)..."
        );
        assembleStandalone({
          distDir,
          outDir: standaloneDir,
          projectRoot,
          // Match the hardened packaging path used by Electron builds:
          // Turbopack can emit hashed external-package references and
          // standalone symlinks that break after the bundle is moved/copied.
          patchTurbopackChunks: true,
          copyNatives: true,
          materializeSymlinks: true,
        });
        const basePathWrite = spawnSync(
          process.execPath,
          [path.join(projectRoot, "scripts", "build", "write-build-base-path.mjs")],
          { cwd: projectRoot, env: process.env, stdio: "inherit" }
        );
        if (basePathWrite.status !== 0) {
          console.warn(
            "[build-next-isolated] Non-fatal error writing BUILD_OMNIROUTE_BASE_PATH sentinel"
          );
        }
      } catch (assembleErr) {
        console.warn("[build-next-isolated] Non-fatal error assembling standalone:", assembleErr);
      }
      verifyResetPasswordCommand(projectRoot, standaloneDir);

      // Colocate runtime workers inside the build step itself (not only in npm
      // `postbuild`) so direct `node scripts/build/build-next-isolated.mjs`
      // invocations produce a complete standalone bundle and fail loudly if any
      // required worker is missing.
      colocateAndVerifyStandaloneWorkers(projectRoot, standaloneDir);
    } else if (result.code === 0 && !shouldBuildStandalone()) {
      console.log(
        "[build-next-isolated] Skipped standalone packaging (standalone disabled for fast compile)"
      );
    }
    process.exitCode = result.code;
  } catch (error) {
    console.error("[build-next-isolated] Build failed:", error);
    process.exitCode = 1;
  } finally {
    // Restore the stubbed dashboard pages and any swapped route.go FIRST so the
    // working tree is clean even if the transient-path restore below throws.
    restoreStubbedPagesOnce();
    try {
      await restoreGoRoutesFallbackOnce();
    } catch (restoreGoErr) {
      goRouteRestoreFailed = true;
      console.error("[build-next-isolated] Failed to restore route.go fallback:", restoreGoErr);
      process.exitCode = 1;
    }
    if (signalHandlersAttached) {
      process.off("SIGINT", onFatalSignal);
      process.off("SIGTERM", onFatalSignal);
      signalHandlersAttached = false;
    }

    while (movedPaths.length > 0) {
      const entry = movedPaths.pop();
      if (!entry) continue;
      try {
        await movePath(entry.backupPath, entry.sourcePath);
      } catch (restoreError) {
        console.error(
          `[build-next-isolated] Failed to restore ${entry.label} from ${entry.backupPath}:`,
          restoreError
        );
        process.exitCode = 1;
      }
    }

    if (goRouteRestoreFailed) {
      console.error(`[build-next-isolated] Retained backup for recovery: ${backupRoot}`);
    } else {
      try {
        await fs.rm(backupRoot, { recursive: true, force: true });
      } catch (cleanupError) {
        console.warn("[build-next-isolated] Failed to clean temporary backup root:", cleanupError);
      }
    }
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  await main();
}
