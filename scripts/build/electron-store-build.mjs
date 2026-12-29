import { spawnSync as nodeSpawnSync } from "node:child_process";
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolveLocalBinEntry } from "./buildToolRunner.mjs";
import { trimStoreBundle } from "./electronStoreBundleTrim.mjs";

const ELECTRON_DIR = fileURLToPath(new URL("../../electron/", import.meta.url));
const STAGING_DIR = fileURLToPath(new URL("../../.build/electron-standalone", import.meta.url));
const STORE_TARGET = Object.freeze({ platform: "win32", arch: "x64" });
const STORE_IDENTITY_OPTIONS = [
  ["MSSTORE_IDENTITY_NAME", "identityName"],
  ["MSSTORE_PUBLISHER", "publisher"],
  ["MSSTORE_PUBLISHER_DISPLAY_NAME", "publisherDisplayName"],
];

export function buildStoreArgs(env = process.env) {
  const missing = STORE_IDENTITY_OPTIONS.filter(([name]) => !env[name]?.trim());
  if (missing.length) {
    throw new Error(
      `Set the Microsoft Store identity environment variables: ${missing.map(([name]) => name).join(", ")}`
    );
  }

  return [
    "--win",
    "appx",
    `--${STORE_TARGET.arch}`,
    "--publish",
    "never",
    "-c.directories.output=../.build/electron-store",
    "-c.electronLanguages=en-US",
    "-c.electronLanguages=pt-BR",
    ...STORE_IDENTITY_OPTIONS.map(([name, option]) => `-c.appx.${option}=${env[name].trim()}`),
  ];
}

export function buildStorePackage(deps = {}) {
  const env = deps.env ?? process.env;
  const platform = deps.platform ?? process.platform;
  const spawnSync = deps.spawnSync ?? nodeSpawnSync;
  const execPath = deps.execPath ?? process.execPath;
  const args = buildStoreArgs(env);
  if (platform !== STORE_TARGET.platform) {
    throw new Error("Microsoft Store packages must be built on Windows.");
  }
  const resolveBuilder = deps.resolveBuilder ?? resolveLocalBinEntry;
  const builder = resolveBuilder("electron-builder", "electron-builder", ELECTRON_DIR);
  if (!builder) throw new Error("Install the Electron workspace dependencies before packaging.");

  const prepareBundle = fileURLToPath(
    new URL("./prepare-electron-standalone.mjs", import.meta.url)
  );
  const options = { cwd: ELECTRON_DIR, stdio: "inherit" };
  const prepared = spawnSync(execPath, [prepareBundle], {
    ...options,
    env: {
      ...env,
      ELECTRON_TARGET_PLATFORM: STORE_TARGET.platform,
      ELECTRON_TARGET_ARCHS: STORE_TARGET.arch,
    },
  });
  if (prepared.error) throw prepared.error;
  if (prepared.status !== 0) return prepared.status ?? 1;

  const trimBundle = deps.trimBundle ?? trimStoreBundle;
  for (const [group, { removedFiles, removedBytes }] of Object.entries(
    trimBundle(STAGING_DIR, STORE_TARGET)
  )) {
    console.log(`[electron-store] ${group}: removed ${removedFiles} files (${removedBytes} bytes)`);
  }

  const packaged = spawnSync(execPath, [builder, ...args], options);
  if (packaged.error) throw packaged.error;
  return packaged.status ?? 1;
}

if (process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename) {
  try {
    process.exitCode = buildStorePackage();
  } catch (error) {
    console.error(`[electron-store-build] ${error.message}`);
    process.exitCode = 1;
  }
}
