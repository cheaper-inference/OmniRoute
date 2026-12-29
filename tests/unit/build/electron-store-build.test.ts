import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const storeBuildScript = fileURLToPath(
  new URL("../../../scripts/build/electron-store-build.mjs", import.meta.url)
);

const electronDir = fileURLToPath(new URL("../../../electron/", import.meta.url));
const prepareBundle = fileURLToPath(
  new URL("../../../scripts/build/prepare-electron-standalone.mjs", import.meta.url)
);
const stagingDir = fileURLToPath(new URL("../../../.build/electron-standalone", import.meta.url));
const fakeExecPath = "/usr/bin/node";
const fakeBuilder = "/opt/omniroute/electron-builder.js";

type SpawnOptions = Record<string, unknown>;
type SpawnResult = { status: number | null; error?: Error };
type SpawnCall = { command: string; args: string[]; options: SpawnOptions };

function scriptSpawn(scripted: SpawnResult[]) {
  const calls: SpawnCall[] = [];
  const trims: Array<{
    root: string;
    target: { platform: string; arch: string };
    afterSpawn: number;
  }> = [];
  const spawnSync = (command: string, args: string[], options: SpawnOptions): SpawnResult => {
    calls.push({ command, args: [...args], options });
    const next = scripted.shift();
    if (!next) throw new Error("unexpected spawnSync call");
    return next;
  };
  const trimBundle = (root: string, target: { platform: string; arch: string }) => {
    trims.push({ root, target, afterSpawn: calls.length });
    return {};
  };
  return { calls, spawnSync, trims, trimBundle };
}

const storeEnv = {
  MSSTORE_IDENTITY_NAME: "Example.OmniRoute",
  MSSTORE_PUBLISHER: "CN=Example Name, O=Example Organization",
  MSSTORE_PUBLISHER_DISPLAY_NAME: "Example & Company",
};

test("builds an explicit x64 Store target with only en-US and pt-BR Chromium locales", async () => {
  const { buildStoreArgs } = await import("../../../scripts/build/electron-store-build.mjs");
  assert.deepEqual(buildStoreArgs(storeEnv), [
    "--win",
    "appx",
    "--x64",
    "--publish",
    "never",
    "-c.directories.output=../.build/electron-store",
    "-c.electronLanguages=en-US",
    "-c.electronLanguages=pt-BR",
    "-c.appx.identityName=Example.OmniRoute",
    "-c.appx.publisher=CN=Example Name, O=Example Organization",
    "-c.appx.publisherDisplayName=Example & Company",
  ]);
});

test("reports every missing Store identity value", async () => {
  const { buildStoreArgs } = await import("../../../scripts/build/electron-store-build.mjs");
  assert.throws(
    () => buildStoreArgs({}),
    /MSSTORE_IDENTITY_NAME, MSSTORE_PUBLISHER, MSSTORE_PUBLISHER_DISPLAY_NAME/
  );
  for (const key of Object.keys(storeEnv)) {
    assert.throws(() => buildStoreArgs({ ...storeEnv, [key]: " " }), new RegExp(key));
  }
});

test("Store tile images have the manifest names and dimensions", async () => {
  const tiles = [
    ["StoreLogo.png", 50, 50],
    ["Square150x150Logo.png", 150, 150],
    ["Square44x44Logo.png", 44, 44],
    ["Wide310x150Logo.png", 310, 150],
  ] as const;
  for (const [name, width, height] of tiles) {
    const tile = new URL(`../../../electron/assets/appx/${name}`, import.meta.url);
    const image = sharp(await readFile(tile));
    const metadata = await image.metadata();
    assert.equal(metadata.format, "png", name);
    assert.equal(metadata.width, width, name);
    assert.equal(metadata.height, height, name);
  }
});

test("buildStorePackage rejects a missing Store identity before spawning", async () => {
  const { buildStorePackage } = await import("../../../scripts/build/electron-store-build.mjs");
  const { calls, spawnSync } = scriptSpawn([]);
  assert.throws(
    () =>
      buildStorePackage({
        env: {},
        platform: "win32",
        execPath: fakeExecPath,
        resolveBuilder: () => {
          throw new Error("builder resolved before the identity check");
        },
        spawnSync,
      }),
    /MSSTORE_IDENTITY_NAME, MSSTORE_PUBLISHER, MSSTORE_PUBLISHER_DISPLAY_NAME/
  );
  assert.equal(calls.length, 0);
});

test("buildStorePackage refuses to package off Windows", async () => {
  const { buildStorePackage } = await import("../../../scripts/build/electron-store-build.mjs");
  const { calls, spawnSync } = scriptSpawn([]);
  assert.throws(
    () =>
      buildStorePackage({
        env: storeEnv,
        platform: "linux",
        execPath: fakeExecPath,
        resolveBuilder: () => {
          throw new Error("builder resolved before the platform check");
        },
        spawnSync,
      }),
    { message: "Microsoft Store packages must be built on Windows." }
  );
  assert.equal(calls.length, 0);
});

test("buildStorePackage reports a missing electron-builder entry", async () => {
  const { buildStorePackage } = await import("../../../scripts/build/electron-store-build.mjs");
  const { calls, spawnSync } = scriptSpawn([]);
  assert.throws(
    () =>
      buildStorePackage({
        env: storeEnv,
        platform: "win32",
        execPath: fakeExecPath,
        resolveBuilder: () => null,
        spawnSync,
      }),
    { message: "Install the Electron workspace dependencies before packaging." }
  );
  assert.equal(calls.length, 0);
});

test("buildStorePackage stops after a failed standalone prepare", async () => {
  const { buildStorePackage } = await import("../../../scripts/build/electron-store-build.mjs");
  const { calls, spawnSync, trims, trimBundle } = scriptSpawn([{ status: 1 }]);
  const code = buildStorePackage({
    env: storeEnv,
    platform: "win32",
    execPath: fakeExecPath,
    resolveBuilder: () => fakeBuilder,
    spawnSync,
    trimBundle,
  });
  assert.equal(code, 1);
  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0].args, [prepareBundle]);
  assert.deepEqual(trims, []);
});

test("buildStorePackage rethrows a prepare spawn error", async () => {
  const { buildStorePackage } = await import("../../../scripts/build/electron-store-build.mjs");
  const failure = new Error("prepare failed");
  const { calls, spawnSync } = scriptSpawn([{ status: null, error: failure }]);
  assert.throws(
    () =>
      buildStorePackage({
        env: storeEnv,
        platform: "win32",
        execPath: fakeExecPath,
        resolveBuilder: () => fakeBuilder,
        spawnSync,
      }),
    (error) => {
      assert.equal(error, failure);
      return true;
    }
  );
  assert.equal(calls.length, 1);
});

test("buildStorePackage trims the prepared win32 bundle before running electron-builder", async () => {
  const { buildStoreArgs, buildStorePackage } =
    await import("../../../scripts/build/electron-store-build.mjs");
  const builderStatus = 0;
  const { calls, spawnSync, trims, trimBundle } = scriptSpawn([
    { status: 0 },
    { status: builderStatus },
  ]);
  const code = buildStorePackage({
    env: storeEnv,
    platform: "win32",
    execPath: fakeExecPath,
    resolveBuilder: () => fakeBuilder,
    spawnSync,
    trimBundle,
  });

  assert.equal(code, builderStatus);
  assert.equal(calls.length, 2);
  assert.equal(calls[0].command, fakeExecPath);
  assert.deepEqual(calls[0].args, [prepareBundle]);
  assert.deepEqual(calls[0].options, {
    cwd: electronDir,
    stdio: "inherit",
    env: {
      ...storeEnv,
      ELECTRON_TARGET_PLATFORM: "win32",
      ELECTRON_TARGET_ARCHS: "x64",
    },
  });
  assert.equal(Object.hasOwn(calls[0].options, "shell"), false);
  assert.deepEqual(trims, [
    { root: stagingDir, target: { platform: "win32", arch: "x64" }, afterSpawn: 1 },
  ]);
  assert.equal(calls[1].command, fakeExecPath);
  assert.deepEqual(calls[1].args, [fakeBuilder, ...buildStoreArgs(storeEnv)]);
  assert.deepEqual(calls[1].options, { cwd: electronDir, stdio: "inherit" });
  assert.equal(Object.hasOwn(calls[1].options, "shell"), false);
});

test("buildStorePackage returns 1 when the builder status is null", async () => {
  const { buildStorePackage } = await import("../../../scripts/build/electron-store-build.mjs");
  const { calls, spawnSync, trimBundle } = scriptSpawn([{ status: 0 }, { status: null }]);
  const code = buildStorePackage({
    env: storeEnv,
    platform: "win32",
    execPath: fakeExecPath,
    resolveBuilder: () => fakeBuilder,
    spawnSync,
    trimBundle,
  });
  assert.equal(code, 1);
  assert.equal(calls.length, 2);
});

test("the Store build entry reports a missing identity and exits 1", () => {
  const result = spawnSync(process.execPath, [storeBuildScript], {
    encoding: "utf8",
    timeout: 15_000,
    env: {
      ...process.env,
      MSSTORE_IDENTITY_NAME: "",
      MSSTORE_PUBLISHER: "",
      MSSTORE_PUBLISHER_DISPLAY_NAME: "",
    },
  });
  assert.equal(result.error, undefined);
  assert.equal(result.status, 1);
  assert.match(
    result.stderr,
    /\[electron-store-build\] Set the Microsoft Store identity environment variables: MSSTORE_IDENTITY_NAME, MSSTORE_PUBLISHER, MSSTORE_PUBLISHER_DISPLAY_NAME/
  );
});

test(
  "the Store build entry rejects a valid identity off Windows and exits 1",
  { skip: process.platform === "win32" },
  () => {
    const result = spawnSync(process.execPath, [storeBuildScript], {
      encoding: "utf8",
      timeout: 15_000,
      env: { ...process.env, ...storeEnv },
    });
    assert.equal(result.error, undefined);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Microsoft Store packages must be built on Windows\./);
  }
);

test("buildStorePackage rethrows an electron-builder spawn error", async () => {
  const { buildStorePackage } = await import("../../../scripts/build/electron-store-build.mjs");
  const failure = new Error("builder failed");
  const { calls, spawnSync, trimBundle } = scriptSpawn([
    { status: 0 },
    { status: null, error: failure },
  ]);
  assert.throws(
    () =>
      buildStorePackage({
        env: storeEnv,
        platform: "win32",
        execPath: fakeExecPath,
        resolveBuilder: () => fakeBuilder,
        spawnSync,
        trimBundle,
      }),
    (error) => {
      assert.equal(error, failure);
      return true;
    }
  );
  assert.equal(calls.length, 2);
});

test("buildStorePackage stops before electron-builder if trimming fails", async () => {
  const { buildStorePackage } = await import("../../../scripts/build/electron-store-build.mjs");
  const { calls, spawnSync } = scriptSpawn([{ status: 0 }]);
  const failure = new Error("trim failed");
  assert.throws(
    () =>
      buildStorePackage({
        env: storeEnv,
        platform: "win32",
        execPath: fakeExecPath,
        resolveBuilder: () => fakeBuilder,
        spawnSync,
        trimBundle: () => {
          throw failure;
        },
      }),
    (error) => error === failure
  );
  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0].args, [prepareBundle]);
});
