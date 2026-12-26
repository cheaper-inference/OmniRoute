import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { fileURLToPath } from "node:url";
import { isMainModule } from "../lib/is-main-module.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const withEnv = join(root, "scripts", "dev", "with-env.mjs");
const require = createRequire(import.meta.url);

export async function verifyFsevents({
  loadFsevents = () => require("fsevents"),
  timeoutMs = 5_000,
} = {}) {
  const { watch } = loadFsevents();
  const directory = mkdtempSync(join(tmpdir(), "omniroute-fsevents-"));
  let stop;
  let timer;
  try {
    // macOS reports canonical paths, including for temporary directory symlinks.
    const watchedDirectory = realpathSync(directory);
    const probe = join(watchedDirectory, "probe.txt");
    const { promise, resolve, reject } = Promise.withResolvers();
    stop = watch(watchedDirectory, (path) => {
      if (path === probe) resolve();
    });
    timer = setTimeout(() => {
      reject(new Error(`Timed out after ${timeoutMs} ms waiting for fsevents to report ${probe}`));
    }, timeoutMs);
    writeFileSync(probe, "platform install smoke\n");
    await promise;
  } finally {
    clearTimeout(timer);
    try {
      await stop?.();
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  }
}

export async function runPlatformInstallSmoke({
  platform = process.platform,
  spawn = spawnSync,
  loadFsevents,
  timeoutMs,
  log = console.log,
} = {}) {
  const pathKey =
    Object.keys(process.env).find((key) =>
      platform === "win32" ? key.toUpperCase() === "PATH" : key === "PATH"
    ) ?? "PATH";
  const bin = join(root, "node_modules", ".bin");
  const inheritedPath = process.env[pathKey];
  const cliPath = inheritedPath ? `${bin}${delimiter}${inheritedPath}` : bin;

  function runWithEnv(args, path) {
    const result = spawn(process.execPath, [withEnv, "SMOKE_A=1", ...args], {
      cwd: root,
      env: { ...process.env, [pathKey]: path },
      encoding: "utf8",
      shell: false,
      timeout: 10_000,
      windowsHide: true,
    });
    if (result.error) throw result.error;
    assert.ok(
      result.status === 0,
      `with-env exited with ${result.status ?? result.signal}: ${result.stderr?.trim() || "no stderr"}`
    );
    return result.stdout.trim();
  }

  let exitCode = 0;
  async function report(check, verify) {
    let result;
    try {
      await verify();
      result = { check, status: "PASS" };
    } catch (error) {
      exitCode = 1;
      result = { check, status: "FAIL", error: error.message };
    }
    log(JSON.stringify(result));
  }

  if (platform === "darwin") {
    await report("fsevents", () => verifyFsevents({ loadFsevents, timeoutMs }));
  }
  await report("with-env-node", () => {
    // With no Node on PATH, with-env must launch the current Node executable.
    const output = runWithEnv(
      [
        "SMOKE_B=x y",
        "node",
        "-e",
        "console.log(JSON.stringify([process.env.SMOKE_A, process.env.SMOKE_B, process.execPath]))",
      ],
      ""
    );
    assert.equal(
      output,
      JSON.stringify(["1", "x y", process.execPath]),
      "Expected SMOKE_A, SMOKE_B and process.execPath from the child"
    );
  });
  for (const command of ["npm", "c8"]) {
    await report(`with-env-${command}`, () => {
      const version = runWithEnv([command, "--version"], cliPath);
      assert.match(version, /^\d+\.\d+\.\d+(?:[-+]\S+)?$/, `Expected a ${command} version`);
    });
  }
  return exitCode;
}

if (isMainModule(import.meta.url)) {
  process.exitCode = await runPlatformInstallSmoke();
}
