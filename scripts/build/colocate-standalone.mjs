#!/usr/bin/env node
/**
 * OmniRoute — Co-locate runtime workers into the raw Next standalone build.
 *
 * WHY: `npm run build` produces `.build/next/standalone/` and THIS machine's PM2
 * deployment runs `server.js` from that directory directly (not the assembled
 * `dist/` bundle). The standalone trace cannot see worker_threads entrypoints
 * resolved at runtime, including the required call-log artifact worker and the
 * optional LLMLingua-2 worker (`open-sse/services/compression/engines/llmlingua/onnxWorker.js`,
 * dynamically spawned via worker_threads — untraceable by webpack). It also omits
 * LLMLingua's optional SLM deps (`@atjsh/llmlingua-2`, `js-tiktoken`) — they are
 * optionalDependencies and are only installed at the ROOT `node_modules`.
 *
 * The call-log worker is required, so a bundle failure must fail the build.
 * LLMLingua remains fail-soft when its optional dependencies are absent.
 *
 * Run by `npm run build` after the Next.js build succeeds.
 */
import {
  chmodSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { buildSync } from "esbuild";
import { isBuiltin } from "node:module";
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { runBuildTool } from "./buildToolRunner.mjs";
import { computeDependencyClosure } from "./colocateOptionals.mjs";
import { realpathSync } from "node:fs";

const ROOT = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
// STANDALONE defaults to the real build output; OMNIROUTE_STANDALONE_DIR or
// NEXT_DIST_DIR overrides it so tests and custom-distDir builds drive
// co-location against the right standalone tree without touching live paths.
// resolve() keeps an absolute NEXT_DIST_DIR absolute, matching the build's
// path.resolve() in build-next-isolated.mjs.
export function resolveStandaloneDir(env = process.env, root = ROOT) {
  return env.OMNIROUTE_STANDALONE_DIR
    ? env.OMNIROUTE_STANDALONE_DIR
    : resolve(root, env.NEXT_DIST_DIR || join(".build", "next"), "standalone");
}
const STANDALONE = resolveStandaloneDir();

const CALL_LOG_ARTIFACT_WORKER = "src/lib/usage/callLogArtifactWorker.js";

export const REQUIRED_STANDALONE_WORKERS = [
  "src/lib/db/healthCheckWorker.js",
  "src/lib/db/readQueryWorker.js",
  "src/lib/db/exportCopyWorker.js",
  "src/lib/db/cleanup/vacuumSnapshotWorker.js",
  CALL_LOG_ARTIFACT_WORKER,
  "src/lib/logExport/exportChild.js",
  "open-sse/services/compression/compressionWorker.js",
];
/**
 * Fail closed if any required runtime worker or its ESM package.json scope is
 * missing or empty in the assembled standalone directory.
 */
export function verifyColocatedStandaloneWorkers(standaloneDir = STANDALONE) {
  const problems = [];
  for (const relPath of REQUIRED_STANDALONE_WORKERS) {
    const workerPath = join(standaloneDir, relPath);
    if (!existsSync(workerPath)) {
      problems.push(`missing worker: ${relPath}`);
    } else if (statSync(workerPath).size === 0) {
      problems.push(`empty worker: ${relPath}`);
    }
    const scopePath = join(dirname(workerPath), "package.json");
    if (!existsSync(scopePath)) {
      problems.push(`missing ESM scope: ${join(dirname(relPath), "package.json")}`);
    } else {
      try {
        const parsed = JSON.parse(readFileSync(scopePath, "utf8"));
        if (parsed?.type !== "module") {
          problems.push(`invalid ESM scope type in ${join(dirname(relPath), "package.json")}`);
        }
      } catch (err) {
        problems.push(
          `unreadable ESM scope ${join(dirname(relPath), "package.json")}: ${err.message}`
        );
      }
    }
  }
  if (problems.length > 0) {
    throw new Error(
      `[colocate-standalone] Standalone runtime worker check failed for ${standaloneDir}:\n  - ${problems.join("\n  - ")}`
    );
  }
}
const WORKER_REL = join(
  "open-sse",
  "services",
  "compression",
  "engines",
  "llmlingua",
  "onnxWorker.js"
);

/**
 * Give each esbuild'd ESM worker its OWN `"type":"module"` scope.
 *
 * The worker bundles are emitted with `--format=esm` under `.js` names, so Node
 * needs a nearest-ancestor package.json declaring `"type":"module"` to load them
 * as ESM. It is tempting to set that on the standalone ROOT package.json, but the
 * standalone entrypoint `server.js` is CommonJS (`require()`, `__dirname`); a root
 * `"type":"module"` makes Node parse server.js as ESM and it crashes at startup
 * with `ReferenceError: require is not defined in ES module scope`.
 * assembleStandalone.mjs::patchStandalonePackageJson strips `type` for exactly
 * this reason — re-adding it on the root here reintroduced that crash.
 *
 * Node resolves module type from the NEAREST package.json, so a scoped
 * `{"type":"module"}` beside each worker makes the worker ESM while the root stays
 * CommonJS for server.js. Both coexist with no format change and no root edit.
 *
 * @param {string[]} workerDirs Absolute directories that hold an ESM worker bundle.
 * @returns {string[]} The package.json paths that were written (existing ones are left intact).
 */
export function writeEsmWorkerScopes(workerDirs) {
  const written = [];
  for (const dir of workerDirs) {
    const scopedPkgPath = join(dir, "package.json");
    if (existsSync(scopedPkgPath)) continue; // never clobber a traced package.json
    try {
      writeFileSync(scopedPkgPath, JSON.stringify({ type: "module" }, null, 2) + "\n", "utf8");
      written.push(scopedPkgPath);
      console.log(`[colocate-standalone] ✅ ESM scope written: ${scopedPkgPath}`);
    } catch (err) {
      console.warn(`[colocate-standalone] ⚠️  could not write ESM scope for ${dir}:`, err.message);
    }
  }
  return written;
}

/**
 * Ensure Next.js native Go route artifacts (`go-routes-*` executable and
 * `app/api/v1/[...path]/route.native.json`) are copied cleanly into the final
 * standalone output with POSIX `+x` mode preserved. No-op when no native route
 * manifest exists in the build output (e.g. minimal unit-test fixtures).
 */
export function copyAndVerifyGoRouteArtifacts(
  standaloneDir = STANDALONE,
  env = process.env,
  root = ROOT
) {
  const configuredDist = env.NEXT_DIST_DIR || join(".build", "next");
  const srcDistDir = resolve(root, configuredDist);
  const distRel = isAbsolute(configuredDist) ? relative(root, srcDistDir) : configuredDist;
  const manifestRel = join("server", "app", "api", "v1", "[...path]", "route.native.json");
  const srcManifest = join(srcDistDir, manifestRel);
  if (!existsSync(srcManifest)) {
    console.log(
      "[colocate-standalone] ℹ️  No route.native.json found (webpack fallback build) — skipping Go route artifact verification."
    );
    return { copied: false, executable: null, manifest: null };
  }

  const manifestRaw = readFileSync(srcManifest, "utf8");
  const manifest = JSON.parse(manifestRaw);
  const executableName = typeof manifest?.executable === "string" ? manifest.executable : "";
  if (!executableName || executableName !== basename(executableName)) {
    throw new Error(
      `[colocate-standalone] Invalid go-routes executable in ${srcManifest}: ${JSON.stringify(executableName)}`
    );
  }

  const srcServerDir = join(srcDistDir, "server");
  const dstServerDir = join(standaloneDir, distRel, "server");
  const dstManifest = join(standaloneDir, distRel, manifestRel);
  mkdirSync(dirname(dstManifest), { recursive: true });
  cpSync(srcManifest, dstManifest, { force: true });

  const goRouteFiles = new Set([executableName]);
  for (const entry of readdirSync(srcServerDir)) {
    if (entry.startsWith("go-routes-")) {
      goRouteFiles.add(entry);
    }
  }

  mkdirSync(dstServerDir, { recursive: true });
  for (const fileName of goRouteFiles) {
    const srcBin = join(srcServerDir, fileName);
    if (!existsSync(srcBin)) {
      throw new Error(`[colocate-standalone] Missing Go route executable: ${srcBin}`);
    }
    const dstBin = join(dstServerDir, fileName);
    const srcSize = statSync(srcBin).size;
    if (!existsSync(dstBin) || statSync(dstBin).size !== srcSize) {
      cpSync(srcBin, dstBin, { force: true });
    }
    if (process.platform !== "win32") {
      chmodSync(dstBin, 0o755);
    }
    if (!existsSync(dstBin) || statSync(dstBin).size === 0) {
      throw new Error(`[colocate-standalone] Empty Go route executable copied: ${dstBin}`);
    }
  }

  const dstExecutable = join(dstServerDir, executableName);
  console.log(
    `[colocate-standalone] ✅ Go route artifacts verified: ${executableName} + route.native.json`
  );
  return { copied: true, executable: dstExecutable, manifest: dstManifest };
}

function isInsideDirectory(directory, file) {
  const path = relative(directory, file);
  return path !== ".." && !path.startsWith(`..${sep}`) && !isAbsolute(path);
}

/**
 * Bundle the required artifact writer for both standalone and npm layouts.
 * @param {string} dest
 */
export function bundleCallLogArtifactWorker(dest) {
  const source = join(ROOT, CALL_LOG_ARTIFACT_WORKER.replace(/\.js$/, ".ts"));
  if (!existsSync(source)) throw new Error("Required call-log artifact worker source is missing");

  // This worker starts without Next's package trace. Keep it autonomous and
  // preserve the full license of its sole bundled package.
  const zodDir = realpathSync(join(ROOT, "node_modules", "zod"));
  const packageJson = JSON.parse(readFileSync(join(zodDir, "package.json"), "utf8"));
  const notice = readFileSync(join(zodDir, "LICENSE"), "utf8").trim();
  if (packageJson.license !== "MIT" || !notice.startsWith("MIT License") || notice.includes("*/")) {
    throw new Error("Expected a complete MIT notice for the bundled call-log worker dependency");
  }
  const result = buildSync({
    absWorkingDir: ROOT,
    entryPoints: [source],
    bundle: true,
    platform: "node",
    format: "esm",
    banner: { js: `/*! Bundled Zod\n${notice}\n*/` },
    outfile: dest,
    write: false,
    metafile: true,
  });
  const sourceDir = realpathSync(join(ROOT, "src"));
  for (const input of Object.keys(result.metafile.inputs)) {
    const file = realpathSync(resolve(ROOT, input));
    if (!isInsideDirectory(sourceDir, file) && !isInsideDirectory(zodDir, file)) {
      throw new Error(`Unexpected call-log worker bundle input: ${input}`);
    }
  }
  for (const { imports } of Object.values(result.metafile.outputs)) {
    if (imports.some((entry) => entry.external && !isBuiltin(entry.path))) {
      throw new Error("Call-log worker must not require external packages");
    }
  }
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, result.outputFiles[0].contents);
}

function main() {
  const hasOptionals = existsSync(
    join(ROOT, "node_modules", "@atjsh", "llmlingua-2", "package.json")
  );

  if (!existsSync(STANDALONE)) {
    console.log("[colocate-standalone] .build/next/standalone not found — nothing to do.");
    return;
  }

  // Use the build-tool runner rather than invoking the POSIX .bin shim on Windows.
  const workerDirs = REQUIRED_STANDALONE_WORKERS.map((relativePath) => {
    const dest = join(STANDALONE, relativePath);
    mkdirSync(dirname(dest), { recursive: true });
    if (relativePath === CALL_LOG_ARTIFACT_WORKER) {
      bundleCallLogArtifactWorker(dest);
      return dirname(dest);
    }
    runBuildTool(
      "esbuild",
      "esbuild",
      [
        join(ROOT, relativePath.replace(/\.js$/, ".ts")),
        "--bundle",
        "--platform=node",
        "--packages=external",
        "--format=esm",
        `--outfile=${dest}`,
      ],
      { stdio: "inherit" }
    );
    return dirname(dest);
  });

  const workerDest = join(STANDALONE, WORKER_REL);
  if (!hasOptionals) {
    // Turbopack may trace the source placeholder into standalone; never ship it as a worker.
    rmSync(workerDest, { force: true });
    console.log(
      "[colocate-standalone] optional SLM deps absent at root node_modules — LLMLingua stays fail-open (slim install)."
    );
    writeEsmWorkerScopes(workerDirs);
    copyAndVerifyGoRouteArtifacts(STANDALONE);
    verifyColocatedStandaloneWorkers(STANDALONE);
    return;
  }

  // 1) Bundle the worker the resolver expects: <standalone>/open-sse/.../onnxWorker.js
  if (bundleOptionalWorker(workerDest)) workerDirs.push(dirname(workerDest));

  // 2) Co-locate the optional-dep closure (NO-CLOBBER, same semantics as colocateOptionals.mjs)
  const srcNm = join(ROOT, "node_modules");
  const dstNm = join(STANDALONE, "node_modules");
  const closure = computeDependencyClosure(srcNm);
  let copied = 0;
  for (const pkg of closure) {
    const src = join(srcNm, pkg);
    const dst = join(dstNm, pkg);
    if (!existsSync(src)) continue;
    if (existsSync(dst)) continue; // no-clobber: keep traced instances (e.g. pinned @huggingface/transformers)
    mkdirSync(dirname(dst), { recursive: true });
    cpSync(src, dst, { recursive: true });
    copied++;
  }
  console.log(
    `[colocate-standalone] ✅ optional-dep closure: ${closure.length} packages (copied ${copied})`
  );

  // 3) Give each esbuild'd ESM worker its own "type":"module" scope (see helper doc).
  writeEsmWorkerScopes(workerDirs);
  copyAndVerifyGoRouteArtifacts(STANDALONE);
  verifyColocatedStandaloneWorkers(STANDALONE);
}

/**
 * Bundle the optional LLMLingua worker over any traced source placeholder.
 *
 * On failure the destination is removed, so the runtime resolver cannot pick an
 * empty placeholder and LLMLingua stays on its missing-worker fail-open path.
 */
export function bundleOptionalWorker(workerDest, build = runBuildTool) {
  mkdirSync(dirname(workerDest), { recursive: true });
  try {
    build(
      "esbuild",
      "esbuild",
      [
        join(ROOT, "open-sse", "services", "compression", "engines", "llmlingua", "onnxWorker.ts"),
        "--bundle",
        "--platform=node",
        "--packages=external",
        "--format=esm",
        `--outfile=${workerDest}`,
      ],
      { stdio: "inherit" }
    );
    console.log("[colocate-standalone] ✅ LLMLingua worker bundled into standalone tree");
    return true;
  } catch (err) {
    rmSync(workerDest, { force: true });
    console.warn("[colocate-standalone] ⚠️  worker bundle error:", err.message);
    return false;
  }
}

// Run as a script (npm `postbuild` hook), but stay importable for unit tests.
if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  main();
}
