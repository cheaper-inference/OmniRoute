import { spawnSync as nodeSpawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resolveLocalBinEntry } from "./buildToolRunner.mjs";

const ELECTRON_DIR = fileURLToPath(new URL("../../electron/", import.meta.url));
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
    "--x64",
    "--publish",
    "never",
    "-c.directories.output=../.build/electron-store",
    ...STORE_IDENTITY_OPTIONS.map(([name, option]) => `-c.appx.${option}=${env[name].trim()}`),
  ];
}

export function buildStorePackage(deps = {}) {
  const env = deps.env ?? process.env;
  const platform = deps.platform ?? process.platform;
  const spawnSync = deps.spawnSync ?? nodeSpawnSync;
  const execPath = deps.execPath ?? process.execPath;
  const args = buildStoreArgs(env);
  if (platform !== "win32") {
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
    env: { ...env, ELECTRON_TARGET_PLATFORM: "win32", ELECTRON_TARGET_ARCHS: "x64" },
  });
  if (prepared.error) throw prepared.error;
  if (prepared.status !== 0) return prepared.status ?? 1;

  const packaged = spawnSync(execPath, [builder, ...args], options);
  if (packaged.error) throw packaged.error;
  return packaged.status ?? 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    process.exitCode = buildStorePackage();
  } catch (error) {
    console.error(`[electron-store-build] ${error.message}`);
    process.exitCode = 1;
  }
}
