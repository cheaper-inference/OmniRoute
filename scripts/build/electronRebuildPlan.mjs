/**
 * better-sqlite3 Node-API prebuild planning (pure — import-safe for tests).
 *
 * Since better-sqlite3 v13 the packaged app no longer compiles the addon from
 * source against the Electron headers: v13 ships Node-API (NAPI_VERSION=10)
 * prebuilds for every platform we package, and Node-API addons are
 * ABI-independent, so the same prebuild runs under plain Node and under the
 * packaged app's ELECTRON_RUN_AS_NODE server (verified against electron 43 /
 * NODE_MODULE_VERSION 148 — issue #10321 Stage 6). The historical
 * `npx node-gyp rebuild` spawn plan existed because better-sqlite3@12 only
 * shipped prebuilds up to electron-v146; v13 makes it obsolete.
 *
 * This module mirrors better-sqlite3's own `lib/binding.js` selection logic so
 * the build fails fast when the prebuild the runtime loader would pick is
 * missing, instead of shipping an app that falls back to sql.js and OOMs on a
 * user machine.
 */

import { statSync } from "node:fs";
import { join } from "node:path";

export const SQLITE_PREBUILD_PLATFORMS = ["darwin", "linux", "linuxmusl", "win32"];
export const SQLITE_PREBUILD_ARCHS = ["x64", "arm64"];

/**
 * Resolve the prebuild file name better-sqlite3's loader would pick for the
 * given platform/arch. Mirrors lib/binding.js: linux without a glibc runtime
 * version resolves to the linuxmusl prebuild.
 *
 * @param {string} platform - process.platform ("linux", "darwin", "win32")
 * @param {string} arch - process.arch ("x64", "arm64")
 * @param {{ glibcVersionRuntime?: string | null }} [reportHeader] - parsed
 *   process.report.getReport().header (injectable for tests)
 */
export function sqlitePrebuildFileName(platform, arch, reportHeader) {
  const isMusl = platform === "linux" && !reportHeader?.glibcVersionRuntime;
  const target = `${isMusl ? "linuxmusl" : platform}-${arch}`;
  return `${target}.node`;
}

/**
 * Whether a prebuild check applies for this platform/arch combination.
 * Unsupported combos (e.g. freebsd-ia32) are skipped rather than failed: the
 * runtime loader falls back to node-gyp build/ locations for those, which we
 * do not package.
 */
export function isSqlitePrebuildSupported(platform, arch) {
  return SQLITE_PREBUILD_PLATFORMS.includes(platform) && SQLITE_PREBUILD_ARCHS.includes(arch);
}

/**
 * Assert that the runtime-selected prebuild exists in a staged module.
 * Unsupported platform/arch combinations retain the historical fallback path.
 *
 * @returns {string | null} selected prebuild path, or null when unsupported
 */
export function assertSqlitePrebuildExists(moduleDir, platform, arch, reportHeader) {
  if (!isSqlitePrebuildSupported(platform, arch)) return null;

  return assertSqlitePrebuildFile(moduleDir, sqlitePrebuildFileName(platform, arch, reportHeader));
}

function assertSqlitePrebuildFile(moduleDir, fileName) {
  const expected = join(moduleDir, "prebuilds", fileName);
  const file = statSync(expected, { throwIfNoEntry: false });
  if (!file?.isFile() || file.size === 0) {
    throw new Error(
      `[electron] better-sqlite3 prebuild missing for ${fileName} (${expected}). ` +
        `Restore the prebuilds/ directory (npm cache / registry tarball) before packaging.`
    );
  }
  return expected;
}

/** Verify the staged package for the host and for any explicit electron-builder targets. */
export function verifyElectronSqlitePrebuilds(
  moduleDir,
  {
    hostPlatform = process.platform,
    hostArch = process.arch,
    hostReportHeader = process.report.getReport().header,
    targetPlatform,
    targetArchs,
  } = {}
) {
  if (Boolean(targetPlatform) !== Boolean(targetArchs)) {
    throw new Error(
      "[electron] ELECTRON_TARGET_PLATFORM and ELECTRON_TARGET_ARCHS must be set together"
    );
  }

  const prebuilds = new Set();
  if (isSqlitePrebuildSupported(hostPlatform, hostArch)) {
    prebuilds.add(sqlitePrebuildFileName(hostPlatform, hostArch, hostReportHeader));
  }
  if (targetPlatform) {
    for (const arch of targetArchs.split(",").map((value) => value.trim())) {
      if (!isSqlitePrebuildSupported(targetPlatform, arch)) {
        throw new Error(`[electron] unsupported SQLite packaging target ${targetPlatform}-${arch}`);
      }
      // The release matrix's Linux installers target glibc even on a different host.
      prebuilds.add(`${targetPlatform}-${arch}.node`);
    }
  }

  const manifest = join(moduleDir, "package.json");
  if (prebuilds.size > 0 && !statSync(manifest, { throwIfNoEntry: false })?.isFile()) {
    throw new Error(`[electron] better-sqlite3 package missing from standalone (${manifest}).`);
  }
  for (const fileName of prebuilds) assertSqlitePrebuildFile(moduleDir, fileName);
  return [...prebuilds];
}
