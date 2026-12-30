import { lstatSync, rmSync } from "node:fs";
import { join } from "node:path";

// Next copies build-time env files into the standalone output and loads them at server startup.
export const ELECTRON_BUNDLED_ENV_FILES = Object.freeze([
  ".env",
  ".env.local",
  ".env.production",
  ".env.production.local",
]);

export function pruneElectronBundledEnvFiles(bundleRoot) {
  const removedPaths = [];

  for (const file of ELECTRON_BUNDLED_ENV_FILES) {
    const targetPath = join(bundleRoot, file);
    if (!lstatSync(targetPath, { throwIfNoEntry: false })) continue;

    rmSync(targetPath, { force: true });
    removedPaths.push(file);
  }

  return { removedFiles: removedPaths.length, removedPaths };
}
