import fs from "fs/promises";
import fsSync from "fs";
import path from "path";
import os from "os";
import crypto from "crypto";
import { createReadStream } from "fs";
import { pipeline } from "stream/promises";
import { getChecksums, getReleaseByVersion } from "./releaseChecker.ts";
import { resolveDataDir } from "../dataPaths.ts";
import { extractTarGzSafely, extractZipSafely } from "./archiveSafety.ts";

export { buildExtractZipCommand } from "./archiveSafety.ts";
/**
 * DATA_DIR made absolute (a relative value would break the managed symlink target),
 * else the OS default data directory.
 */
export function getDefaultBinaryDataDir(): string {
  return resolveDataDir();
}

type Platform = "linux" | "darwin" | "windows" | "freebsd";
type Arch = "amd64" | "arm64";

function detectPlatform(): Platform {
  const p = os.platform();
  if (p === "linux") return "linux";
  if (p === "darwin") return "darwin";
  if (p === "win32") return "windows";
  return "linux";
}

function detectArch(): Arch {
  const a = os.arch();
  if (a === "x64") return "amd64";
  if (a === "arm64") return "arm64";
  return "amd64";
}

/**
 * #18809: CLIProxyAPI release assets name ARM builds `aarch64`
 * (`CLIProxyAPI_8.0.69_linux_aarch64.tar.gz`) while `os.arch()` reports `arm64`.
 * Older releases (v6.x) used `arm64`, so an ARM target tries the current name
 * first and falls back to the legacy one. x64 assets have always been `amd64`.
 *
 * @param arch - Host architecture as reported by {@link getTargetPlatform}.
 * @returns Release asset arch suffixes to try, in priority order.
 */
function releaseArchSuffixes(arch: Arch): string[] {
  return arch === "arm64" ? ["aarch64", "arm64"] : [arch];
}

/**
 * Release asset name template for a target, using the current upstream naming.
 *
 * @param platform - Target platform; defaults to the runtime platform.
 * @param arch - Target architecture; defaults to the runtime architecture.
 * @returns Asset name with a literal `{version}` placeholder.
 */
export function getAssetName(platform?: Platform, arch?: Arch): string {
  const plat = platform || detectPlatform();
  const arc = arch || detectArch();
  return `CLIProxyAPI_{version}_${plat}_${releaseArchSuffixes(arc)[0]}${plat === "windows" ? ".zip" : ".tar.gz"}`;
}

/**
 * Candidate CLIProxyAPI release asset names for a version and target, in the
 * order `downloadRelease` tries them.
 *
 * @param version - Release version without the leading `v` (e.g. `8.0.69`).
 * @param platform - Target platform.
 * @param arch - Target architecture.
 * @returns Exact asset file names, current naming first.
 */
export function getReleaseAssetNames(version: string, platform: Platform, arch: Arch): string[] {
  const ext = platform === "windows" ? ".zip" : ".tar.gz";
  return releaseArchSuffixes(arch).map(
    (suffix) => `CLIProxyAPI_${version}_${platform}_${suffix}${ext}`
  );
}

export function getTargetPlatform(): { platform: Platform; arch: Arch } {
  return { platform: detectPlatform(), arch: detectArch() };
}

async function downloadFile(url: string, dest: string, signal?: AbortSignal): Promise<void> {
  const res = await fetch(url, { signal });
  if (!res.ok || !res.body) throw new Error(`Download failed: ${res.status}`);
  const fileStream = fsSync.createWriteStream(dest);
  await pipeline(res.body as unknown as NodeJS.ReadableStream, fileStream);
}

async function extractTarGz(archivePath: string, destDir: string): Promise<void> {
  await extractTarGzSafely(archivePath, destDir);
}

/**
 * #10244/#10293: `platform` MUST be an explicit parameter threaded down from the
 * caller's single runtime detection (see `installVersion`/`downloadRelease`), not
 * an independent `os.platform()` read inside this function. Multiple, independently
 * evaluated `os.platform()` call sites scattered across the module are each an
 * opportunity for a bundler to constant-fold that particular occurrence away — a
 * single detected value threaded as data through the call chain has no per-call-site
 * literal for the bundler to fold.
 */
async function extractZip(
  archivePath: string,
  destDir: string,
  platform: NodeJS.Platform
): Promise<void> {
  await extractZipSafely(archivePath, destDir, platform);
}

async function verifyChecksum(filePath: string, expectedSha256: string): Promise<boolean> {
  const hash = crypto.createHash("sha256");
  await new Promise<void>((resolve, reject) => {
    const stream = createReadStream(filePath);
    stream.on("data", (data: Buffer) => hash.update(data));
    stream.on("end", resolve);
    stream.on("error", reject);
  });
  return hash.digest("hex").toLowerCase() === expectedSha256.toLowerCase();
}

/**
 * #11236: read os.platform() at call time, never the build-foldable
 * process.platform literal — the published-artifact build runs on Linux and
 * constant-folds it, pruning the win32 branch so the managed binary lost its
 * `.exe` suffix on Windows installs (same fold class as b43a212680 /
 * #10244/#10293, which converted detectPlatform/detectArch; #10371 fixed the
 * name in source but left this literal read behind).
 */
function managedBinaryName(): string {
  return os.platform() === "win32" ? "cliproxyapi.exe" : "cliproxyapi";
}

/** The extracted CLIProxyAPI executable in `dir` or one wrapper folder below it. */
export function findBinaryInDir(dir: string): string | null {
  const candidates = [
    "cli-proxy-api",
    "cli-proxy-api.exe",
    "CLIProxyAPI",
    "CLIProxyAPI.exe",
    "cliproxyapi",
    "cliproxyapi.exe",
  ];
  for (const name of candidates) {
    const candidatePath = path.join(/* turbopackIgnore: true */ dir, name);
    if (fsSync.existsSync(candidatePath)) {
      return candidatePath;
    }
  }
  try {
    const entries = fsSync.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        const subDir = path.join(/* turbopackIgnore: true */ dir, entry.name);
        for (const name of candidates) {
          const candidatePath = path.join(/* turbopackIgnore: true */ subDir, name);
          if (fsSync.existsSync(candidatePath)) {
            return candidatePath;
          }
        }
      }
    }
  } catch {}
  return null;
}

/**
 * Download, verify, and extract the CLIProxyAPI release asset for a target.
 *
 * @param version - Release version to install.
 * @param targetDir - Directory that receives the `cliproxyapi-<version>` folder.
 * @param signal - Optional abort signal for the download.
 * @param target - Pre-detected platform/arch (see #10244/#10293).
 * @returns Path to the extracted, executable binary.
 */
async function publishStagedVersionDir(stagingDir: string, versionDir: string): Promise<void> {
  const parentDir = path.dirname(versionDir);
  const baseName = path.basename(versionDir);
  const backupDir = path.join(parentDir, `.${baseName}-old-${process.pid}-${Date.now()}`);
  let movedExisting = false;
  try {
    await fs.rename(versionDir, backupDir);
    movedExisting = true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }

  try {
    await fs.rename(stagingDir, versionDir);
  } catch (error) {
    if (movedExisting) {
      await fs.rename(backupDir, versionDir).catch(() => {});
    }
    throw error;
  }

  if (movedExisting) {
    await fs.rm(backupDir, { recursive: true, force: true }).catch(() => {});
  }
}

export async function downloadRelease(
  version: string,
  targetDir: string,
  signal?: AbortSignal,
  // Optional pre-detected target: lets a top-level orchestrator (installVersion)
  // read the runtime platform/arch exactly once and pass the value down instead of
  // this function independently re-reading os.platform()/os.arch() (#10244/#10293).
  target?: { platform: Platform; arch: Arch }
): Promise<string> {
  const release = await getReleaseByVersion(version);
  if (!release) throw new Error(`Version ${version} not found`);

  const { platform, arch } = target || getTargetPlatform();
  const candidates = getReleaseAssetNames(release.version, platform, arch);
  let asset: { name: string; url: string } | undefined;
  for (const name of candidates) {
    asset = release.assets.find((a) => a.name === name);
    if (asset) break;
  }
  if (!asset) {
    throw new Error(`No asset for ${platform}/${arch} (tried ${candidates.join(", ")})`);
  }
  const assetName = asset.name;

  const versionDir = path.join(targetDir, `cliproxyapi-${version}`);
  await fs.mkdir(targetDir, { recursive: true });
  const stagingDir = await fs.mkdtemp(path.join(targetDir, ".cliproxyapi-staging-"));

  try {
    const archivePath = path.join(stagingDir, assetName);
    await downloadFile(asset.url, archivePath, signal);

    const checksums = await getChecksums(version);
    const expected = checksums.get(assetName);
    // #23705: getChecksums() returns an empty map when checksums.txt is missing or
    // unreachable. Never extract and run a binary that could not be verified.
    if (!expected) {
      throw new Error(`No SHA256 checksum available for ${assetName}`);
    }
    if (!(await verifyChecksum(archivePath, expected))) {
      throw new Error(`SHA256 checksum mismatch for ${assetName}`);
    }

    if (platform === "windows") {
      // Already inside the `platform === "windows"` branch of the single value
      // detected above (or threaded in via `target`) — pass the corresponding
      // NodeJS.Platform literal directly rather than calling os.platform() again.
      await extractZip(archivePath, stagingDir, "win32");
    } else {
      await extractTarGz(archivePath, stagingDir);
    }

    await fs.unlink(archivePath).catch(() => {});

    const stagedBinary = findBinaryInDir(stagingDir);
    if (!stagedBinary) throw new Error(`Binary not found in extracted archive`);

    await fs.chmod(stagedBinary, 0o755);
    const relativeBinary = path.relative(stagingDir, stagedBinary);
    // Only publish the version directory after extraction and validation pass,
    // so a rejected archive cannot leave a partial binary for rollback to pick.
    await publishStagedVersionDir(stagingDir, versionDir);
    return path.join(versionDir, relativeBinary);
  } catch (error) {
    await fs.rm(stagingDir, { recursive: true, force: true }).catch(() => {});
    throw error;
  }
}

export async function installVersion(version: string, dataDir?: string): Promise<string> {
  const dir = dataDir || getDefaultBinaryDataDir();
  const binDir = path.join(dir, "bin");
  await fs.mkdir(binDir, { recursive: true });

  // Single runtime detection for this whole orchestration: read once here and
  // thread the value into downloadRelease() and the symlink/copy decision below,
  // instead of each step re-reading os.platform()/os.arch() independently
  // (#10244/#10293 — redundant reads are each an independent build-folding risk).
  const target = getTargetPlatform();
  const binary = await downloadRelease(version, binDir, undefined, target);

  const symlinkPath = path.join(binDir, managedBinaryName());
  try {
    await fs.unlink(symlinkPath);
  } catch {}
  if (target.platform === "windows") {
    await fs.copyFile(binary, symlinkPath);
  } else {
    await fs.symlink(binary, symlinkPath);
  }

  return symlinkPath;
}

export async function getCurrentBinaryPath(dataDir?: string): Promise<string | null> {
  const dir = dataDir || getDefaultBinaryDataDir();
  const symlinkPath = path.join(dir, "bin", managedBinaryName());
  try {
    const real = await fs.realpath(symlinkPath);
    return fsSync.existsSync(/* turbopackIgnore: true */ real) ? real : null;
  } catch {
    return null;
  }
}

export async function getInstalledVersions(dataDir?: string): Promise<string[]> {
  const dir = dataDir || getDefaultBinaryDataDir();
  const binDir = path.join(dir, "bin");
  try {
    const entries = await fs.readdir(binDir);
    return entries
      .filter(
        (e) =>
          typeof e === "string" &&
          e.startsWith("cliproxyapi-") &&
          fsSync.statSync(path.join(/* turbopackIgnore: true */ binDir, e)).isDirectory()
      )
      .map((e) => e.replace("cliproxyapi-", ""));
  } catch {
    return [];
  }
}

export async function rollbackVersion(dataDir?: string): Promise<string | null> {
  const versions = await getInstalledVersions(dataDir);
  if (versions.length < 2) return null;

  versions.sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
  const previous = versions[1];

  const dir = dataDir || getDefaultBinaryDataDir();
  const binDir = path.join(dir, "bin");
  const oldBinary = findBinaryInDir(path.join(binDir, `cliproxyapi-${previous}`));
  if (!oldBinary) return null;

  const symlinkPath = path.join(binDir, managedBinaryName());
  try {
    await fs.unlink(symlinkPath);
  } catch {}
  // Single runtime detection for this orchestration, via the module's one
  // canonical read point (getTargetPlatform -> detectPlatform -> os.platform()),
  // rather than a separate ad hoc os.platform() call (#10244/#10293).
  const { platform } = getTargetPlatform();
  if (platform === "windows") {
    await fs.copyFile(oldBinary, symlinkPath);
  } else {
    await fs.symlink(oldBinary, symlinkPath);
  }

  return previous;
}

export async function removeVersion(version: string, dataDir?: string): Promise<boolean> {
  const dir = dataDir || getDefaultBinaryDataDir();
  const versionDir = path.join(dir, "bin", `cliproxyapi-${version}`);
  try {
    await fs.rm(versionDir, { recursive: true, force: true });
    return true;
  } catch {
    return false;
  }
}
