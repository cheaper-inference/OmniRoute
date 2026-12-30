import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

// scripts/build/uninstall.mjs runs `pm2 delete omniroute` and, outside an npm uninstall,
// `npm uninstall -g omniroute`. Every run here puts fake pm2 and npm first on PATH and sets
// OMNIROUTE_SKIP_UNINSTALL_HOOK=1, so the real ones are never reached.
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const SCRIPT = path.join(ROOT, "scripts", "build", "uninstall.mjs");
const skip = process.platform === "win32" ? "uses POSIX shell stubs for pm2 and npm" : false;

type Sandbox = { root: string; home: string; bin: string; calls: string };

function makeSandbox(): Sandbox {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-uninstall-"));
  const home = path.join(root, "home");
  const bin = path.join(root, "bin");
  const calls = path.join(root, "calls.log");
  fs.mkdirSync(home, { recursive: true });
  fs.mkdirSync(bin, { recursive: true });
  for (const name of ["pm2", "npm"]) {
    const stub = path.join(bin, name);
    fs.writeFileSync(stub, `#!/bin/sh\necho "${name} $*" >> "${calls}"\nexit 0\n`);
    fs.chmodSync(stub, 0o755);
  }
  return { root, home, bin, calls };
}

function runUninstall(sandbox: Sandbox, args: string[], extraEnv: Record<string, string> = {}) {
  const env = {
    PATH: `${sandbox.bin}${path.delimiter}${process.env.PATH ?? ""}`,
    HOME: sandbox.home,
    USERPROFILE: sandbox.home,
    OMNIROUTE_SKIP_UNINSTALL_HOOK: "1",
    ...extraEnv,
  };
  return spawnSync(process.execPath, [SCRIPT, ...args], { env, encoding: "utf8" });
}

/** Writes a client configuration backup the way src/shared/services/backupService.ts does. */
function writeClientBackup(dataDir: string, toolId: string, originalPath: string, content: string) {
  const dir = path.join(dataDir, "backups", toolId);
  fs.mkdirSync(dir, { recursive: true });
  const backupName = `${path.basename(originalPath, ".json")}_2026-12-01T10-00-00-000Z.json`;
  fs.writeFileSync(path.join(dir, backupName), content);
  fs.writeFileSync(
    path.join(dir, `${backupName}.meta.json`),
    JSON.stringify({ originalPath, backupName, toolId, createdAt: "2026-12-01T10:00:00.000Z" })
  );
  return backupName;
}

function keptDirs(parent: string, dataDirName: string) {
  return fs
    .readdirSync(parent)
    .filter((name) => name.startsWith(`${dataDirName}-client-backups-`))
    .map((name) => path.join(parent, name));
}

test(
  "uninstall --full erases the data directory the app resolves and keeps the client backups outside it",
  { skip },
  () => {
    const sandbox = makeSandbox();
    const xdg = path.join(sandbox.root, "xdg");
    const dataDir = path.join(xdg, "omniroute");
    fs.mkdirSync(dataDir, { recursive: true });
    fs.writeFileSync(path.join(dataDir, "storage.sqlite"), "database");
    const settingsPath = path.join(sandbox.home, ".claude", "settings.json");
    const userSettings = JSON.stringify({ env: { ANTHROPIC_API_KEY: "sk-user-own" } });
    const backupName = writeClientBackup(dataDir, "claude", settingsPath, userSettings);
    // A database backup shares <DATA_DIR>/backups/ but is not a client configuration backup.
    fs.writeFileSync(path.join(dataDir, "backups", "storage_2026-12-01.sqlite"), "database copy");

    const first = runUninstall(sandbox, ["--full"], { XDG_CONFIG_HOME: xdg });

    assert.equal(first.status, 0, first.stdout + first.stderr);
    assert.equal(fs.existsSync(dataDir), false, "the XDG data directory the app uses is erased");
    const kept = keptDirs(xdg, "omniroute");
    assert.equal(kept.length, 1, "one folder of client backups next to the data directory");
    const [keptDir] = kept;
    assert.ok(
      first.stdout.includes(keptDir),
      `the uninstaller prints where the backups are:\n${first.stdout}`
    );
    assert.equal(fs.readFileSync(path.join(keptDir, "claude", backupName), "utf8"), userSettings);
    assert.ok(fs.existsSync(path.join(keptDir, "claude", `${backupName}.meta.json`)));
    assert.equal(
      fs.existsSync(path.join(keptDir, "storage_2026-12-01.sqlite")),
      false,
      "database backups are erased with the data directory"
    );
    assert.equal(fs.statSync(keptDir).mode & 0o777, 0o700, "the folder is private to the user");
    assert.equal(fs.statSync(path.join(keptDir, "claude", backupName)).mode & 0o777, 0o600);
    assert.equal(fs.existsSync(settingsPath), false, "the uninstaller never restores a backup");
    const calls = fs.readFileSync(sandbox.calls, "utf8");
    assert.match(calls, /^pm2 delete omniroute$/m);
    assert.doesNotMatch(
      calls,
      /^npm /m,
      "npm uninstall is skipped while OMNIROUTE_SKIP_UNINSTALL_HOOK=1"
    );

    const second = runUninstall(sandbox, ["--full"], { XDG_CONFIG_HOME: xdg });

    assert.equal(second.status, 0, second.stdout + second.stderr);
    assert.match(second.stdout, /did not exist/);
    assert.deepEqual(keptDirs(xdg, "omniroute"), kept, "a second run keeps nothing new");
  }
);

test(
  "uninstall --full with DATA_DIR and no client backups erases the directory and keeps nothing",
  { skip },
  () => {
    const sandbox = makeSandbox();
    const dataDir = path.join(sandbox.root, "custom-data");
    fs.mkdirSync(path.join(dataDir, "backups"), { recursive: true });
    fs.writeFileSync(path.join(dataDir, "storage.sqlite"), "database");
    fs.writeFileSync(path.join(dataDir, "backups", "storage_2026-12-01.sqlite"), "database copy");

    const result = runUninstall(sandbox, ["--full"], { DATA_DIR: dataDir });

    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.equal(fs.existsSync(dataDir), false);
    assert.deepEqual(keptDirs(sandbox.root, "custom-data"), []);
    assert.doesNotMatch(result.stdout, /client configuration backups/i);
  }
);

test(
  "uninstall without --full keeps the data directory the app resolves and names it",
  { skip },
  () => {
    const sandbox = makeSandbox();
    const xdg = path.join(sandbox.root, "xdg");
    const dataDir = path.join(xdg, "omniroute");
    fs.mkdirSync(dataDir, { recursive: true });
    fs.writeFileSync(path.join(dataDir, "storage.sqlite"), "database");
    writeClientBackup(
      dataDir,
      "codex",
      path.join(sandbox.home, ".codex", "config.toml"),
      "model = 'x'"
    );

    const result = runUninstall(sandbox, [], { XDG_CONFIG_HOME: xdg });

    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.ok(fs.existsSync(path.join(dataDir, "storage.sqlite")));
    assert.ok(
      result.stdout.includes(dataDir),
      `the kept directory is the one the app uses:\n${result.stdout}`
    );
    assert.deepEqual(keptDirs(xdg, "omniroute"), []);
  }
);

test(
  "uninstall --full refuses to erase the home directory or a directory that contains it",
  { skip },
  () => {
    for (const pick of [(s: Sandbox) => s.home, (s: Sandbox) => s.root]) {
      const sandbox = makeSandbox();
      const canary = path.join(sandbox.home, "notes.txt");
      fs.writeFileSync(canary, "mine");
      const dataDir = pick(sandbox);

      const result = runUninstall(sandbox, ["--full"], { DATA_DIR: dataDir });

      assert.equal(result.status, 1, result.stdout + result.stderr);
      assert.match(result.stderr, /Refusing to erase/);
      assert.equal(fs.readFileSync(canary, "utf8"), "mine", "nothing under the home was erased");
      assert.equal(fs.existsSync(sandbox.calls), false, "neither pm2 nor npm ran");
    }
  }
);

test(
  "uninstall --full with an empty DATA_DIR erases only the default data directory",
  { skip },
  () => {
    const sandbox = makeSandbox();
    const dataDir = path.join(sandbox.home, ".omniroute");
    fs.mkdirSync(dataDir, { recursive: true });
    fs.writeFileSync(path.join(dataDir, "storage.sqlite"), "database");
    const canary = path.join(sandbox.home, "notes.txt");
    fs.writeFileSync(canary, "mine");

    const result = runUninstall(sandbox, ["--full"], { DATA_DIR: "" });

    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.equal(fs.existsSync(dataDir), false);
    assert.equal(fs.readFileSync(canary, "utf8"), "mine");
  }
);

test(
  "uninstall --full removes a symbolic link inside the data directory, not what it points to",
  { skip },
  () => {
    const sandbox = makeSandbox();
    const dataDir = path.join(sandbox.root, "custom-data");
    const outside = path.join(sandbox.root, "outside");
    fs.mkdirSync(dataDir, { recursive: true });
    fs.mkdirSync(outside, { recursive: true });
    fs.writeFileSync(path.join(dataDir, "storage.sqlite"), "database");
    fs.writeFileSync(path.join(outside, "notes.txt"), "mine");
    fs.symlinkSync(outside, path.join(dataDir, "linked"));

    const result = runUninstall(sandbox, ["--full"], { DATA_DIR: dataDir });

    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.equal(fs.existsSync(dataDir), false);
    assert.equal(fs.readFileSync(path.join(outside, "notes.txt"), "utf8"), "mine");
  }
);

// Permission bits do not stop root, so these cases only mean something for a normal user.
const asRoot = typeof process.getuid === "function" && process.getuid() === 0;
const skipUnreadable = skip || (asRoot ? "root can read files whatever their mode" : false);

for (const [label, makeUnreadable] of [
  [
    "a client backup's metadata",
    (dataDir: string) => {
      const dir = path.join(dataDir, "backups", "claude");
      const meta = fs.readdirSync(dir).find((name) => name.endsWith(".meta.json"));
      fs.chmodSync(path.join(dir, meta ?? ""), 0o000);
      return () => fs.chmodSync(path.join(dir, meta ?? ""), 0o600);
    },
  ],
  [
    "the backups folder",
    (dataDir: string) => {
      const dir = path.join(dataDir, "backups");
      fs.chmodSync(dir, 0o000);
      return () => fs.chmodSync(dir, 0o700);
    },
  ],
] as const) {
  test(
    `uninstall --full keeps the data directory when ${label} cannot be read`,
    { skip: skipUnreadable },
    () => {
      const sandbox = makeSandbox();
      const dataDir = path.join(sandbox.root, "custom-data");
      fs.mkdirSync(dataDir, { recursive: true });
      fs.writeFileSync(path.join(dataDir, "storage.sqlite"), "database");
      const settingsPath = path.join(sandbox.home, ".claude", "settings.json");
      writeClientBackup(dataDir, "claude", settingsPath, JSON.stringify({ env: {} }));
      const restore = makeUnreadable(dataDir);
      try {
        const result = runUninstall(sandbox, ["--full"], { DATA_DIR: dataDir });

        assert.equal(result.status, 1, result.stdout + result.stderr);
        assert.equal(
          fs.existsSync(path.join(dataDir, "storage.sqlite")),
          true,
          "nothing was erased"
        );
        assert.match(
          result.stdout + result.stderr,
          /Could not copy the client configuration backups/
        );
        assert.deepEqual(keptDirs(sandbox.root, "custom-data"), []);
      } finally {
        restore();
      }
    }
  );
}

test(
  "uninstall --full exits 1 when the data directory cannot be removed",
  { skip: skipUnreadable },
  () => {
    const sandbox = makeSandbox();
    const dataDir = path.join(sandbox.root, "custom-data");
    const locked = path.join(dataDir, "locked");
    fs.mkdirSync(locked, { recursive: true });
    fs.writeFileSync(path.join(locked, "storage.sqlite"), "database");
    // Without write permission on its folder, the file cannot be unlinked.
    fs.chmodSync(locked, 0o500);
    try {
      const result = runUninstall(sandbox, ["--full"], { DATA_DIR: dataDir });

      assert.equal(result.status, 1, result.stdout + result.stderr);
      assert.match(result.stdout + result.stderr, /Failed to remove data directory/);
    } finally {
      fs.chmodSync(locked, 0o700);
    }
  }
);

test("uninstall exits 1 when npm cannot remove the global package", { skip }, () => {
  const sandbox = makeSandbox();
  // The fake npm stays first on PATH; this one records the call and fails.
  const npmStub = path.join(sandbox.bin, "npm");
  fs.writeFileSync(npmStub, `#!/bin/sh\necho "npm $*" >> "${sandbox.calls}"\nexit 1\n`);
  fs.chmodSync(npmStub, 0o755);
  const dataDir = path.join(sandbox.root, "custom-data");
  fs.mkdirSync(dataDir, { recursive: true });

  // OMNIROUTE_SKIP_UNINSTALL_HOOK=0 lets the script call npm. PATH holds only the stubs, so the
  // real npm and pm2 cannot be reached.
  const onlyStubs = { PATH: sandbox.bin };
  const resolved = spawnSync("/bin/sh", ["-c", "command -v npm"], {
    env: onlyStubs,
    encoding: "utf8",
  });
  assert.equal(resolved.stdout.trim(), npmStub, "npm resolves to the stub");
  const result = runUninstall(sandbox, [], {
    ...onlyStubs,
    DATA_DIR: dataDir,
    OMNIROUTE_SKIP_UNINSTALL_HOOK: "0",
  });

  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(fs.readFileSync(sandbox.calls, "utf8"), /^npm uninstall -g omniroute$/m);
  assert.ok(fs.existsSync(dataDir), "without --full the data directory stays");
});
