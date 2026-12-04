/**
 * scripts/ops/fly-offsite-backup.sh copies OmniRoute's data out of the Fly app with the flyctl
 * sign-in the Mac already has, and scripts/ops/fly-offsite-backup-export.cjs is the part that
 * runs inside the machine. These tests run both against a fixture DATA_DIR. A fake `fly` plays
 * the machine: it passes each `ssh console -C` command to `sh -c` (so the quoting the script
 * sends is really parsed) with /tmp and /data redirected into the fixture, and `ssh sftp get`
 * copies from there. Fake `curl` and `launchctl` stand in for the wake-up call and launchd.
 * Runs under `sh`, which is dash here: stricter than the macOS /bin/sh the job uses.
 */
import { after, describe, it } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const SCRIPT = path.join(ROOT, "scripts", "ops", "fly-offsite-backup.sh");
const EXPORT_JS = path.join(ROOT, "scripts", "ops", "fly-offsite-backup-export.cjs");
const requireCjs = createRequire(import.meta.url);
const SQLITE_MODULE = path.dirname(requireCjs.resolve("better-sqlite3/package.json"));
type Db = {
  pragma: (sql: string) => unknown;
  exec: (sql: string) => void;
  prepare: (sql: string) => { run: (...args: unknown[]) => unknown; get: () => unknown };
  close: () => void;
};
const Database = requireCjs("better-sqlite3") as new (file: string, opts?: object) => Db;

const APP = "omniroute-motion";
const KEY = "0123456789abcdef".repeat(4);
const ROWS = 50;
const BACKUP_NAME = /^omniroute-omniroute-motion-\d{8}T\d{6}Z\.tar\.gz$/;

const FAKE_FLY = [
  "#!/bin/sh",
  'printf "%s\\n" "$*" >> "$FAKE_FLY_LOG"',
  'case "$1 $2" in',
  '  "auth whoami")',
  '    if [ "${FAKE_FLY_SIGNED_OUT:-}" = 1 ]; then echo "Error: no access token available" >&2; exit 1; fi',
  "    echo motion@example.test",
  "    ;;",
  '  "ssh console")',
  '    cmd=""',
  '    while [ $# -gt 0 ]; do case "$1" in -C) cmd=$2; shift 2 ;; *) shift ;; esac; done',
  '    if [ "${FAKE_FLY_UNREACHABLE:-}" = 1 ]; then echo "Error: app has no started VMs" >&2; exit 1; fi',
  '    case "$cmd" in "node /tmp/omniroute-offsite.cjs "*)',
  '      if [ "${FAKE_EXPORT_FAIL:-}" = 1 ]; then echo "omniroute offsite export failed: boom" >&2; exit 1; fi ;;',
  "    esac",
  '    cmd=$(printf "%s" "$cmd" | sed -e "s#/tmp/omniroute-offsite#$FAKE_REMOTE/omniroute-offsite#g" -e "s# /data\\$# $FAKE_DATA#")',
  '    echo "Connecting to fdaa::3... complete" >&2',
  '    OMNIROUTE_OFFSITE_OUT="$FAKE_REMOTE/omniroute-offsite" exec sh -c "$cmd"',
  "    ;;",
  '  "ssh sftp")',
  "    shift 3",
  '    remote=""; dest=""',
  '    while [ $# -gt 0 ]; do case "$1" in -a) shift 2 ;; *) if [ -z "$remote" ]; then remote=$1; else dest=$1; fi; shift ;; esac; done',
  '    src=$(printf "%s" "$remote" | sed -e "s#^/tmp/omniroute-offsite#$FAKE_REMOTE/omniroute-offsite#")',
  '    if [ -e "$dest" ]; then echo "local file exists" >&2; exit 1; fi',
  '    cp "$src" "$dest"',
  "    ;;",
  '  *) echo "fake fly: unexpected $*" >&2; exit 64 ;;',
  "esac",
  "",
].join("\n");

const FAKE_LOGGER = (name: string) =>
  ["#!/bin/sh", `printf "${name} %s\\n" "$*" >> "$FAKE_FLY_LOG"`, "exit 0", ""].join("\n");

const scratch: string[] = [];
after(() => {
  for (const dir of scratch) rmSync(dir, { recursive: true, force: true });
});

function writeExecutable(file: string, body: string) {
  writeFileSync(file, body);
  chmodSync(file, 0o755);
}

type Fixture = {
  base: string;
  home: string;
  tmp: string;
  bin: string;
  dest: string;
  remote: string;
  data: string;
  log: string;
  writer: Db;
};

function fixture(): Fixture {
  const base = mkdtempSync(path.join(os.tmpdir(), "fly-offsite-"));
  scratch.push(base);
  const dirs = {
    home: path.join(base, "home"),
    tmp: path.join(base, "tmp"),
    bin: path.join(base, "bin"),
    remote: path.join(base, "remote-tmp"),
    data: path.join(base, "remote-data"),
  };
  for (const dir of Object.values(dirs)) mkdirSync(dir, { recursive: true });

  // A database the "server" keeps open in WAL mode with nothing checkpointed yet, so a copy
  // that read only the main file would miss every row.
  const writer = new Database(path.join(dirs.data, "storage.sqlite"));
  writer.pragma("journal_mode = WAL");
  writer.pragma("wal_autocheckpoint = 0");
  writer.exec("CREATE TABLE combos (id INTEGER PRIMARY KEY, name TEXT NOT NULL)");
  const insert = writer.prepare("INSERT INTO combos (name) VALUES (?)");
  for (let i = 0; i < ROWS; i++) insert.run(`combo-${i}`);
  writeFileSync(path.join(dirs.data, "server.env"), "STORAGE_ENCRYPTION_KEY_VERSION=v1\n");
  writeFileSync(path.join(dirs.data, "settings.json"), "{}\n");
  writeFileSync(path.join(dirs.data, "call.log"), "not part of the backup\n");
  mkdirSync(path.join(dirs.data, "db_backups"));
  writeFileSync(path.join(dirs.data, "db_backups", "old.sqlite"), "x");

  writeExecutable(path.join(dirs.bin, "fly"), FAKE_FLY);
  writeExecutable(path.join(dirs.bin, "curl"), FAKE_LOGGER("curl"));
  writeExecutable(path.join(dirs.bin, "launchctl"), FAKE_LOGGER("launchctl"));

  return {
    base,
    ...dirs,
    dest: path.join(dirs.home, "OmniRoute-Backups", APP),
    log: path.join(base, "calls.log"),
    writer,
  };
}

function run(args: string[], fx: Fixture, extraEnv: Record<string, string> = {}) {
  return spawnSync("sh", [SCRIPT, ...args], {
    encoding: "utf8",
    env: {
      PATH: `${fx.bin}:${process.env.PATH}`,
      HOME: fx.home,
      TMPDIR: fx.tmp,
      FAKE_FLY_LOG: fx.log,
      FAKE_REMOTE: fx.remote,
      FAKE_DATA: fx.data,
      OMNIROUTE_OFFSITE_SQLITE_MODULE: SQLITE_MODULE,
      STORAGE_ENCRYPTION_KEY: KEY,
      OMNIROUTE_FLY_READY_TRIES: "2",
      OMNIROUTE_FLY_READY_SLEEP: "0",
      ...extraEnv,
    },
  });
}

function calls(fx: Fixture): string[] {
  return existsSync(fx.log) ? readFileSync(fx.log, "utf8").trim().split("\n") : [];
}

function backups(fx: Fixture): string[] {
  return existsSync(fx.dest) ? readdirSync(fx.dest).filter((name) => BACKUP_NAME.test(name)) : [];
}

function countRows(file: string): number {
  const db = new Database(file, { readonly: true });
  try {
    return (db.prepare("SELECT COUNT(*) AS n FROM combos").get() as { n: number }).n;
  } finally {
    db.close();
  }
}

describe("fly-offsite-backup-export.cjs (runs inside the Fly machine)", () => {
  it("copies a consistent database, the restore keys and the small settings files", () => {
    const fx = fixture();
    const out = path.join(fx.remote, "export");
    try {
      const result = spawnSync(process.execPath, [EXPORT_JS, fx.data, out, SQLITE_MODULE], {
        encoding: "utf8",
        env: { PATH: process.env.PATH, STORAGE_ENCRYPTION_KEY: KEY, JWT_SECRET: "jwt-test" },
      });
      assert.equal(result.status, 0, result.stderr);
      const expected = [
        "manifest.json",
        "secrets.env",
        "server.env",
        "settings.json",
        "storage.sqlite",
      ];
      assert.equal(result.stdout.trim(), `OMNIROUTE_EXPORT_FILES ${expected.join(" ")}`);
      assert.deepEqual(readdirSync(out).sort(), expected, "no call.log, db_backups or -wal file");
      assert.equal(countRows(path.join(out, "storage.sqlite")), ROWS, "WAL rows are in the copy");
      for (const name of expected) {
        assert.equal(statSync(path.join(out, name)).mode & 0o777, 0o600, name);
      }
      const secrets = readFileSync(path.join(out, "secrets.env"), "utf8");
      assert.match(secrets, new RegExp(`^STORAGE_ENCRYPTION_KEY=${KEY}$`, "m"));
      assert.match(secrets, /^JWT_SECRET=jwt-test$/m);
      const manifest = JSON.parse(readFileSync(path.join(out, "manifest.json"), "utf8"));
      assert.equal(manifest.quickCheck, "ok");
      assert.deepEqual(manifest.files, expected);
      assert.equal(
        manifest.keyFingerprint,
        `sha256:${createHash("sha256").update(KEY).digest("hex").slice(0, 16)}`
      );
      assert.doesNotMatch(JSON.stringify(manifest), new RegExp(KEY), "the key itself stays out");
    } finally {
      fx.writer.close();
    }
  });

  it("fails with a message when DATA_DIR holds no database", () => {
    const empty = mkdtempSync(path.join(os.tmpdir(), "fly-offsite-empty-"));
    scratch.push(empty);
    const result = spawnSync(
      process.execPath,
      [EXPORT_JS, empty, path.join(empty, "out"), SQLITE_MODULE],
      { encoding: "utf8" }
    );
    assert.equal(result.status, 1);
    assert.match(result.stderr, /omniroute offsite export failed: no database at /);
    assert.equal(result.stdout, "");
  });
});

describe("fly-offsite-backup.sh run", () => {
  it("is a POSIX sh script that parses and prints its usage", () => {
    assert.ok(
      statSync(SCRIPT).mode & 0o111,
      "launchd runs it with /bin/sh, but keep it executable"
    );
    assert.ok(readFileSync(SCRIPT, "utf8").startsWith("#!/bin/sh\n"));
    assert.equal(spawnSync("sh", ["-n", SCRIPT]).status, 0);
    const help = spawnSync("sh", [SCRIPT, "--help"], { encoding: "utf8" });
    assert.equal(help.status, 0);
    assert.match(help.stdout, /sh fly-offsite-backup\.sh install/);
  });

  it("saves one private backup through flyctl and keeps only the newest ones", () => {
    const fx = fixture();
    try {
      mkdirSync(fx.dest, { recursive: true });
      for (const day of ["01", "02", "03"]) {
        writeFileSync(path.join(fx.dest, `omniroute-${APP}-202601${day}T000000Z.tar.gz`), "old");
      }
      writeFileSync(path.join(fx.dest, "notes.txt"), "not a backup");

      const result = run(["run"], fx, { OMNIROUTE_BACKUP_KEEP: "2" });
      assert.equal(result.status, 0, result.stderr + result.stdout);
      assert.match(result.stdout, /saved omniroute-omniroute-motion-\d{8}T\d{6}Z\.tar\.gz/);

      const kept = backups(fx).sort();
      assert.equal(kept.length, 2);
      assert.equal(kept[0], `omniroute-${APP}-20260103T000000Z.tar.gz`, "the newest old one stays");
      assert.ok(existsSync(path.join(fx.dest, "notes.txt")), "other files are left alone");
      assert.ok(!existsSync(path.join(fx.dest, ".lock")), "the lock is released");
      assert.equal(statSync(fx.dest).mode & 0o777, 0o700);

      const archive = path.join(fx.dest, kept[1]);
      assert.equal(statSync(archive).mode & 0o777, 0o600);
      const unpacked = path.join(fx.base, "unpacked");
      mkdirSync(unpacked);
      assert.equal(spawnSync("tar", ["-xzf", archive, "-C", unpacked]).status, 0);
      assert.equal(countRows(path.join(unpacked, "storage.sqlite")), ROWS);
      assert.match(
        readFileSync(path.join(unpacked, "secrets.env"), "utf8"),
        new RegExp(`^STORAGE_ENCRYPTION_KEY=${KEY}$`, "m")
      );
      assert.ok(existsSync(path.join(unpacked, "manifest.json")));

      const log = calls(fx);
      assert.ok(log.includes("auth whoami"));
      assert.ok(log.includes(`curl -fsS -m 90 -o /dev/null https://${APP}.fly.dev/healthz`));
      assert.ok(
        log.includes(`ssh console -a ${APP} --user node -C node /tmp/omniroute-offsite.cjs /data`),
        "the export runs as the app's own user"
      );
      assert.ok(
        log.some((line) =>
          line.startsWith(`ssh sftp get -a ${APP} /tmp/omniroute-offsite/storage.sqlite `)
        )
      );
      assert.ok(
        log.includes(
          `ssh console -a ${APP} --user node -C rm -rf /tmp/omniroute-offsite /tmp/omniroute-offsite.cjs`
        )
      );
      assert.deepEqual(readdirSync(fx.remote), [], "nothing is left in the machine's /tmp");
      assert.deepEqual(readdirSync(fx.tmp), [], "the local staging folder is removed");
    } finally {
      fx.writer.close();
    }
  });

  it("stops with exit 2 and the fix when flyctl is signed out", () => {
    const fx = fixture();
    fx.writer.close();
    const result = run(["run"], fx, { FAKE_FLY_SIGNED_OUT: "1" });
    assert.equal(result.status, 2);
    assert.match(result.stderr, /not signed in on this computer\. Run: fly auth login/);
    assert.deepEqual(backups(fx), []);
    assert.ok(!calls(fx).some((line) => line.startsWith("ssh ")), "nothing reaches the app");
  });

  it("stops with exit 2 when no flyctl is installed", () => {
    const fx = fixture();
    fx.writer.close();
    rmSync(path.join(fx.bin, "fly"));
    const result = run(["run"], fx);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /flyctl not found\. Install it/);
  });

  it("fails with exit 1, keeps no partial backup and releases the lock when the export fails", () => {
    const fx = fixture();
    fx.writer.close();
    const result = run(["run"], fx, { FAKE_EXPORT_FAIL: "1" });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /the export inside omniroute-motion failed: .*boom/);
    assert.deepEqual(readdirSync(fx.dest), [], "no backup, no partial file, no lock");
    assert.deepEqual(readdirSync(fx.tmp), []);
  });

  it("retries while the machine starts, then fails with exit 1", () => {
    const fx = fixture();
    fx.writer.close();
    const result = run(["run"], fx, { FAKE_FLY_UNREACHABLE: "1" });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /could not reach omniroute-motion over fly ssh: .*no started VMs/);
    assert.equal(calls(fx).filter((line) => line.startsWith("ssh console")).length, 2);
  });

  it("refuses a copy that sqlite3 finds damaged", () => {
    const fx = fixture();
    try {
      writeExecutable(
        path.join(fx.bin, "sqlite3"),
        "#!/bin/sh\necho '*** in database main *** Page 2 is never used'\n"
      );
      const result = run(["run"], fx);
      assert.equal(result.status, 1);
      assert.match(
        result.stderr,
        /quick_check of the downloaded database failed: \*\*\* in database/
      );
      assert.deepEqual(backups(fx), []);
    } finally {
      fx.writer.close();
    }
  });

  it("exits 3 while another backup holds the lock, and leaves that lock alone", () => {
    const fx = fixture();
    fx.writer.close();
    mkdirSync(path.join(fx.dest, ".lock"), { recursive: true });
    const result = run(["run"], fx);
    assert.equal(result.status, 3);
    assert.match(result.stderr, /another backup of omniroute-motion is running/);
    assert.ok(existsSync(path.join(fx.dest, ".lock")));
  });

  it("rejects settings that could reach the shell or the remote command", () => {
    const fx = fixture();
    fx.writer.close();
    for (const env of [
      { FLY_APP: "app;reboot" },
      { OMNIROUTE_BACKUP_KEEP: "0" },
      { OMNIROUTE_FLY_SSH_USER: "root --x" },
      { OMNIROUTE_REMOTE_DATA_DIR: "/data;rm" },
      { OMNIROUTE_REMOTE_DATA_DIR: "data" },
    ]) {
      const result = run(["run"], fx, env);
      assert.equal(result.status, 2, JSON.stringify(env));
    }
    assert.deepEqual(calls(fx), [], "flyctl is never called with a bad setting");
  });
});

describe("fly-offsite-backup.sh install / status / uninstall", () => {
  it("installs a nightly launchd job on macOS, reports it, and removes it again", () => {
    const fx = fixture();
    fx.writer.close();
    const agents = path.join(fx.home, "Library", "LaunchAgents");
    const installDir = path.join(fx.home, "Library", "Application Support", "OmniRoute", "job");
    const env = {
      OMNIROUTE_BACKUP_PLATFORM: "Darwin",
      OMNIROUTE_LAUNCHCTL: path.join(fx.bin, "launchctl"),
      OMNIROUTE_LAUNCH_AGENTS_DIR: agents,
      OMNIROUTE_BACKUP_INSTALL_DIR: installDir,
    };
    const result = run(["install"], fx, env);
    assert.equal(result.status, 0, result.stderr);

    const label = `com.omniroute.fly-offsite-backup.${APP}`;
    const plist = path.join(agents, `${label}.plist`);
    const body = readFileSync(plist, "utf8");
    assert.match(body, new RegExp(`<string>${label}</string>`));
    assert.match(body, /<string>\/bin\/sh<\/string>/);
    assert.ok(body.includes(`<string>${installDir}/fly-offsite-backup.sh</string>`));
    assert.ok(body.includes(`<string>${path.join(fx.bin, "fly")}</string>`), "FLY_BIN is pinned");
    assert.ok(body.includes(`<string>${fx.dest}/backup.log</string>`));
    assert.match(body, /<key>Hour<\/key>\s*<integer>3<\/integer>/);
    assert.match(body, /<key>Minute<\/key>\s*<integer>30<\/integer>/);
    for (const name of ["fly-offsite-backup.sh", "fly-offsite-backup-export.cjs"]) {
      assert.equal(
        readFileSync(path.join(installDir, name), "utf8"),
        readFileSync(path.join(ROOT, "scripts", "ops", name), "utf8"),
        name
      );
    }
    const uid = String(process.getuid?.() ?? "");
    assert.ok(calls(fx).includes(`launchctl bootstrap gui/${uid} ${plist}`));

    const status = run(["status"], fx, env);
    assert.equal(status.status, 0);
    assert.match(status.stdout, /0 backup\(s\) of omniroute-motion/);
    assert.match(status.stdout, /nightly job: installed/);

    const removed = run(["uninstall"], fx, env);
    assert.equal(removed.status, 0, removed.stderr);
    assert.ok(!existsSync(plist));
    assert.ok(!existsSync(installDir));
    assert.ok(calls(fx).includes(`launchctl bootout gui/${uid}/${label}`));
  });

  it("points Linux users to cron instead of installing", () => {
    const fx = fixture();
    fx.writer.close();
    const result = run(["install"], fx, { OMNIROUTE_BACKUP_PLATFORM: "Linux" });
    assert.equal(result.status, 2);
    assert.match(result.stderr, /add a cron line instead: 30 3 \* \* \* sh /);
  });
});
