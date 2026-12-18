/**
 * Best-effort build of the optional Antigravity Go crypto/tls HTTP/1.1 sidecar
 * binary (`open-sse/native/antigravity-go-tls/build/antigravity-go-tls(.exe)`).
 *
 * Called from `build-next-isolated.mjs` before assembling the standalone bundle
 * when Go is available. A missing Go toolchain is NOT fatal — runtime
 * gracefully falls back to Node `fetch()` whenever the binary is absent.
 *
 * Security (Hard Rule #13): never use shell interpolation or download remote
 * build tools; invoke `go` directly with fixed argv arrays.
 */
import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { readNativeBinaryTarget } from "./native-binary-compat.mjs";

const GO_OS = new Map([
  ["linux", "linux"],
  ["darwin", "darwin"],
  ["win32", "windows"],
]);
const GO_ARCH = new Map([
  ["x64", "amd64"],
  ["arm64", "arm64"],
]);

export function resolveAntigravityGoTlsPaths(projectRoot, platform = process.platform) {
  const nativeDir = path.join(projectRoot, "open-sse", "native", "antigravity-go-tls");
  const binaryName = platform === "win32" ? "antigravity-go-tls.exe" : "antigravity-go-tls";
  const outputPath = path.join(nativeDir, "build", binaryName);
  return { nativeDir, binaryName, outputPath };
}

export function resolveGoBinary(deps = {}) {
  if (typeof deps.goBinary === "string" && deps.goBinary.trim().length > 0) {
    return deps.goBinary.trim();
  }
  const platform = deps.platform ?? process.platform;
  const cmd = platform === "win32" ? "where" : "which";
  try {
    const res = spawnSync(cmd, ["go"], { encoding: "utf8", timeout: 5_000 });
    if (res.status === 0 && res.stdout) {
      const first = res.stdout.split(/\r?\n/)[0]?.trim();
      if (first) return first;
    }
  } catch {
    // ignore lookup failure
  }
  return null;
}

/**
 * @param {string} projectRoot
 * @param {{
 *   platform?: string,
 *   arch?: string,
 *   outputDir?: string,
 *   run?: typeof defaultRun,
 *   exists?: (p: string) => boolean,
 *   mkdir?: (p: string) => void,
 *   remove?: (p: string) => void,
 *   goBinary?: string | null,
 * }} [opts]
 * @returns {{ built: boolean, outputPath?: string, reason?: string }}
 */
export function buildAntigravityGoTlsNative(projectRoot, opts = {}) {
  const platform = opts.platform ?? process.platform;
  const run = opts.run ?? defaultRun;
  const exists = opts.exists ?? existsSync;
  const mkdir = opts.mkdir ?? ((dir) => mkdirSync(dir, { recursive: true }));

  const remove = opts.remove ?? removeBuildDirectory;
  const paths = resolveAntigravityGoTlsPaths(projectRoot, platform);
  const { nativeDir, binaryName } = paths;
  const outputPath = opts.outputDir ? path.join(opts.outputDir, binaryName) : paths.outputPath;
  const buildDir = path.dirname(outputPath);
  try {
    remove(buildDir);
  } catch (error) {
    return { built: false, reason: "could not remove previous sidecar: " + error.message };
  }
  const goOS = GO_OS.get(platform);
  const goArch = GO_ARCH.get(opts.arch ?? process.arch);
  if (!goOS || !goArch)
    return { built: false, reason: "unsupported host platform or architecture" };
  if (!exists(path.join(nativeDir, "go.mod")) || !exists(path.join(nativeDir, "main.go"))) {
    return { built: false, reason: "Go sidecar sources absent (go.mod/main.go not found)" };
  }

  const goBin = "goBinary" in opts ? opts.goBinary : resolveGoBinary({ platform });
  try {
    mkdir(buildDir);
    if (!goBin) {
      return { built: false, reason: "go toolchain not found on PATH" };
    }
    const args = ["build", "-trimpath", "-buildvcs=false", "-ldflags=-s -w", "-o", outputPath, "."];
    run(goBin, args, nativeDir, {
      ...process.env,
      GOTOOLCHAIN: "local",
      GOENV: "off",
      GOFLAGS: "-mod=readonly",
      GOPROXY: "off",
      GOWORK: "off",
      GOOS: goOS,
      GOARCH: goArch,
      CGO_ENABLED: "0",
    });
  } catch (err) {
    return { built: false, reason: `go build failed: ${err?.message ?? String(err)}` };
  }

  if (!exists(outputPath)) {
    return { built: false, reason: "go build produced no sidecar binary" };
  }

  return { built: true, outputPath };
}

/** @type {(cmd: string, args: string[], cwd: string, env: NodeJS.ProcessEnv) => void} */
function defaultRun(cmd, args, cwd, env) {
  execFileSync(cmd, args, { cwd, env, stdio: "inherit" });
}

export function isAntigravityGoTlsBinaryForHost(binaryPath) {
  const target = readNativeBinaryTarget(binaryPath);
  return target?.platform === process.platform && target.architectures.includes(process.arch);
}

function removeBuildDirectory(dir) {
  rmSync(dir, { recursive: true, force: true });
}

/** Replace any binary carried by the Next trace with this build's output. */
export function stageAntigravityGoTlsBinary(bundleDir, builtPath) {
  const { outputPath } = resolveAntigravityGoTlsPaths(bundleDir);
  const buildDir = path.dirname(outputPath);
  removeBuildDirectory(buildDir);
  if (!builtPath || !isAntigravityGoTlsBinaryForHost(builtPath)) return;
  mkdirSync(buildDir, { recursive: true });
  copyFileSync(builtPath, outputPath);
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const res = buildAntigravityGoTlsNative(process.cwd());
  if (!res.built) {
    console.warn(`[build:native:antigravity-go-tls] skipped: ${res.reason}`);
  } else {
    console.log(`[build:native:antigravity-go-tls] built: ${res.outputPath}`);
  }
}
