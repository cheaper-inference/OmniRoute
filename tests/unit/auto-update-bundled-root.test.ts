import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { buildSync } from "esbuild";

const updater = fileURLToPath(new URL("../../src/lib/system/autoUpdate.ts", import.meta.url));

function virtualCompiledDir(root: string): string {
  // Model a bundler path unrelated to the fixture's real filesystem ancestry.
  return path.join(path.parse(root).root, path.basename(root) + "-virtual", "src", "lib");
}

function updateFixture(entryDir: string, compiledDir: string, entryName = "server-ws.cjs"): string {
  mkdirSync(entryDir, { recursive: true });
  buildSync({
    entryPoints: [updater],
    bundle: true,
    platform: "node",
    format: "cjs",
    // Emulate Turbopack replacing __dirname at build time, without starting Next.js.
    define: { __dirname: JSON.stringify(compiledDir) },
    outfile: path.join(entryDir, "updater.cjs"),
  });
  const entry = path.join(entryDir, entryName);
  writeFileSync(
    entry,
    `(async () => {
      const { PROJECT_ROOT, getAutoUpdateConfig, launchAutoUpdate, validateAutoUpdateRuntime } =
        (await import("./updater.cjs")).default;
      const runtime = { isContainer: () => process.argv[2] === "container" };
      const config = getAutoUpdateConfig(process.env, runtime);
      const validation = await validateAutoUpdateRuntime(config);
      let script = null;
      if (process.argv[3] === "launch") {
        await launchAutoUpdate({ latest: "3.8.56", runtime, spawnImpl: (_command, args) => {
          script = args[1];
          return { unref() {} };
        } });
      }
      console.log(JSON.stringify({ channel: config.mode, supported: validation.supported, root: PROJECT_ROOT, script }));
    })().catch((error) => { console.error(error); process.exitCode = 1; });`
  );
  return entry;
}

function runFixture(entry: string, home: string, args: string[], extraEnv: NodeJS.ProcessEnv = {}) {
  const env = { ...process.env };
  delete env.NODE_OPTIONS;
  delete env.AUTO_UPDATE_MODE;
  delete env.DOCKER_UPDATE_TRIGGER_FILE;
  delete env.AUTO_UPDATE_LOG_PATH;
  return JSON.parse(
    execFileSync(process.execPath, [entry, ...args], {
      env: { ...env, HOME: home, DATA_DIR: path.join(home, "data"), ...extraEnv },
      encoding: "utf8",
      timeout: 10_000,
    })
  ) as { channel: string; supported: boolean; root: string; script: string | null };
}

test("bundled updater ignores unrelated Git metadata in its fallback home", async (t) => {
  const root = mkdtempSync(path.join(os.tmpdir(), "auto-update-root-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const emptyHome = path.join(root, "empty-home");
  const dotfilesHome = path.join(root, "dotfiles-home");
  mkdirSync(path.join(emptyHome, ".git"), { recursive: true });
  mkdirSync(dotfilesHome);
  execFileSync("git", ["init", "--quiet", "--template=", dotfilesHome]);

  const compiledDir = virtualCompiledDir(root);
  const packageDir = path.join(dotfilesHome, "node_modules", "omniroute");
  const entry = updateFixture(path.join(packageDir, "dist"), compiledDir);
  writeFileSync(path.join(packageDir, "package.json"), JSON.stringify({ name: "omniroute" }));
  for (const [name, home] of [
    ["empty .git directory", emptyHome],
    ["valid dotfiles repository", dotfilesHome],
  ]) {
    await t.test(`packaged npm update with ${name}`, () => {
      const result = runFixture(entry, home, ["host", "launch"]);
      assert.equal(result.channel, "npm");
      assert.equal(result.supported, true);
      assert.equal(result.root, home, "npm keeps the existing fallback working directory");
      assert.ok(result.script, "npm launch must pass a script to spawn");
      assert.match(result.script, /npm install -g omniroute@3\.8\.56/);
      assert.doesNotMatch(result.script, /git fetch/);
    });
  }

  await t.test("explicit source mode cannot update the unrelated dotfiles repository", () => {
    const result = runFixture(entry, dotfilesHome, ["host"], { AUTO_UPDATE_MODE: "source" });
    assert.equal(result.channel, "source");
    assert.equal(result.supported, false);
  });

  await t.test("Docker keeps its image and host-trigger modes", () => {
    const imageEntry = updateFixture(path.join(root, "image", "dist"), compiledDir);
    assert.equal(runFixture(imageEntry, dotfilesHome, ["container"]).channel, "docker-image");
    assert.equal(
      runFixture(imageEntry, dotfilesHome, ["container"], {
        DOCKER_UPDATE_TRIGGER_FILE: "update.json",
      }).channel,
      "docker-trigger"
    );
  });
});

test("bundled npm packages with empty Git metadata still use npm", (t) => {
  const root = mkdtempSync(path.join(os.tmpdir(), "auto-update-empty-git-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const packageDir = path.join(root, "node_modules", "omniroute");
  const entry = updateFixture(path.join(packageDir, "dist"), virtualCompiledDir(root));
  writeFileSync(path.join(packageDir, "package.json"), JSON.stringify({ name: "omniroute" }));
  mkdirSync(path.join(packageDir, ".git"));

  const result = runFixture(entry, root, ["host", "launch"]);
  assert.equal(result.channel, "npm");
  assert.equal(result.supported, true);
  assert.ok(result.script);
  assert.match(result.script, /npm install -g omniroute@3\.8\.56/);
});

test("the updater still recognizes a source checkout and a linked Git worktree", (t) => {
  const root = mkdtempSync(path.join(os.tmpdir(), "auto-update-checkout-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const checkout = path.join(root, "checkout");
  const linked = path.join(root, "linked");
  execFileSync("git", ["init", "--quiet", "--template=", checkout]);
  execFileSync(
    "git",
    [
      "-c",
      "user.name=Test",
      "-c",
      "user.email=test@example.com",
      "-c",
      `core.hooksPath=${path.join(root, "hooks")}`,
      "commit",
      "--quiet",
      "--allow-empty",
      "--no-gpg-sign",
      "-m",
      "test",
    ],
    { cwd: checkout }
  );
  execFileSync("git", ["worktree", "add", "--quiet", "--detach", linked], { cwd: checkout });

  for (const source of [checkout, linked]) {
    const entry = updateFixture(
      path.join(source, "node_modules", "omniroute"),
      path.join(source, "src", "lib")
    );
    const result = runFixture(entry, root, ["host"]);
    assert.equal(result.channel, "source", source);
    assert.equal(result.supported, true, source);
    assert.equal(result.root, source);

    writeFileSync(path.join(source, "package.json"), JSON.stringify({ name: "omniroute" }));
    const bundledEntry = updateFixture(
      path.join(source, "scripts", "dev"),
      virtualCompiledDir(root),
      "run-next.mjs"
    );
    const bundled = runFixture(bundledEntry, root, ["host"]);
    assert.equal(bundled.channel, "source", source);
    assert.equal(bundled.supported, true, source);
    assert.equal(bundled.root, source);
  }
});

test("a bundled npm start from a real source checkout uses that checkout, not HOME", (t) => {
  const root = mkdtempSync(path.join(os.tmpdir(), "auto-update-source-bundle-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const checkout = path.join(root, "checkout");
  execFileSync("git", ["init", "--quiet", "--template=", checkout]);
  writeFileSync(path.join(checkout, "package.json"), JSON.stringify({ name: "omniroute" }));

  // npm start executes scripts/dev/run-next.mjs from the source checkout.
  const entry = updateFixture(
    path.join(checkout, "scripts", "dev"),
    virtualCompiledDir(root),
    "run-next.mjs"
  );
  for (const home of [checkout, root]) {
    const result = runFixture(entry, home, ["host"]);
    assert.equal(result.channel, "source");
    assert.equal(result.supported, true);
    assert.equal(result.root, checkout);
  }
});
