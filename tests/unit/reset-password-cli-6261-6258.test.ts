// ENVIRONMENT NOTE (sandbox better-sqlite3 / glibc limitation, not a code defect):
// This test constructs or exercises a real better-sqlite3-backed SQLite database.
// better-sqlite3 is a native addon; production and CI load it normally, but some
// sandboxes/dev boxes ship a system glibc older than the prebuilt binary requires
// ("GLIBC_2.29 not found"), so the native module fails to dlopen and any test that
// reaches better-sqlite3 directly (or asserts stdout that the load-failure warning
// would pollute) fails HERE while passing in CI. This is a known environment
// limitation, not a defect in the code under test: the OmniRoute runtime itself
// cascades to node:sqlite/sql.js when better-sqlite3 is unavailable. See
// tests/unit/_helpers/betterSqlite3Availability.ts for a guard helper.
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import bcrypt from "bcryptjs";
import Database from "better-sqlite3";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const OMNIROUTE_BIN = path.join(ROOT, "bin", "omniroute.mjs");
const RESET_BIN = path.join(ROOT, "bin", "reset-password.mjs");

// Isolate every spawn from the development repo's .env and the machine's real
// ~/.omniroute so DATA_DIR is the only data directory in play.
function baseEnv(dataDir: string, isolatedHome: string): NodeJS.ProcessEnv {
  const env = { ...process.env };
  return {
    ...env,
    DATA_DIR: dataDir,
    HOME: isolatedHome,
    // Give the CLI a key so bin/omniroute.mjs never warns/provisions.
    STORAGE_ENCRYPTION_KEY: "0".repeat(64),
    CI: "1",
    NO_UPDATE_NOTIFIER: "1",
    OMNIROUTE_NO_UPDATE_NOTIFIER: "1",
    OMNIROUTE_CLI_SKIP_REPO_ENV: "1",
  };
}

// Seed a storage.sqlite that already exists with the settings schema so the
// reset CLI passes its "database exists" precondition.
function seedDb(dataDir: string): string {
  fs.mkdirSync(dataDir, { recursive: true });
  const dbPath = path.join(dataDir, "storage.sqlite");
  const db = new Database(dbPath);
  db.pragma("journal_mode = WAL");
  db.prepare(
    `CREATE TABLE IF NOT EXISTS key_value (
      namespace TEXT NOT NULL,
      key TEXT NOT NULL,
      value TEXT NOT NULL,
      PRIMARY KEY (namespace, key)
    )`
  ).run();
  db.close();
  return dbPath;
}

// Read the stored management password (JSON-encoded bcrypt hash) from the DB.
function readStoredPassword(dbPath: string): string | null {
  const db = new Database(dbPath, { readonly: true });
  try {
    const row = db
      .prepare("SELECT value FROM key_value WHERE namespace = 'settings' AND key = 'password'")
      .get() as { value?: string } | undefined;
    if (!row?.value) return null;
    try {
      return JSON.parse(row.value);
    } catch {
      return row.value;
    }
  } finally {
    db.close();
  }
}

function mkHome(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-reset-home-"));
}
function mkDataDir(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-reset-data-"));
}

// #6261: `omniroute reset-password` must be a real subcommand (not "unknown
// command"), routing into bin/reset-password.mjs — and #6258: under piped
// (non-TTY) stdin it must actually apply the reset and print the success line.
test("omniroute reset-password subcommand applies the reset over piped stdin (#6261, #6258)", async () => {
  const dataDir = mkDataDir();
  const home = mkHome();
  try {
    const dbPath = seedDb(dataDir);
    const res = spawnSync("node", [OMNIROUTE_BIN, "reset-password"], {
      env: baseEnv(dataDir, home),
      input: "ChangeMe\nChangeMe\n",
      timeout: 60_000,
      encoding: "utf-8",
    });
    const out = `${res.stdout ?? ""}\n${res.stderr ?? ""}`;
    assert.equal(res.status, 0, `expected exit 0, got ${res.status}. Output:\n${out}`);
    assert.doesNotMatch(
      out,
      /unknown command|unknown option|error: unknown/i,
      `must not be treated as an unknown command:\n${out}`
    );
    assert.match(out, /Password Reset/i, `must enter the reset flow:\n${out}`);
    assert.match(out, /reset successfully/i, `must print the success line:\n${out}`);

    const stored = readStoredPassword(dbPath);
    assert.ok(stored, "a password must be persisted to the DB");
    assert.ok(
      await bcrypt.compare("ChangeMe", stored as string),
      "the stored password must verify against the piped value"
    );
  } finally {
    fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    fs.rmSync(home, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

// #6258: the standalone bin under piped (non-TTY) two-line stdin must not hang;
// it reads both lines, applies the reset, and flushes the success line.
test("omniroute-reset-password applies the reset over piped two-line stdin (#6258)", async () => {
  const dataDir = mkDataDir();
  const home = mkHome();
  try {
    const dbPath = seedDb(dataDir);
    const res = spawnSync("node", [RESET_BIN], {
      env: baseEnv(dataDir, home),
      input: "ChangeMe\nChangeMe\n",
      timeout: 60_000,
      encoding: "utf-8",
    });
    const out = `${res.stdout ?? ""}\n${res.stderr ?? ""}`;
    assert.equal(res.status, 0, `expected exit 0, got ${res.status}. Output:\n${out}`);
    assert.match(out, /reset successfully/i, `must print the success line:\n${out}`);

    const stored = readStoredPassword(dbPath);
    assert.ok(stored, "a password must be persisted to the DB");
    assert.ok(
      await bcrypt.compare("ChangeMe", stored as string),
      "the stored password must verify against the piped value"
    );
  } finally {
    fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    fs.rmSync(home, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

// #6258: the --password-stdin flag reads the entire stdin as the password (no
// confirmation prompt) — for scripted / automated resets.
test("omniroute-reset-password --password-stdin reads the whole stdin as the password (#6258)", async () => {
  const dataDir = mkDataDir();
  const home = mkHome();
  try {
    const dbPath = seedDb(dataDir);
    const res = spawnSync("node", [RESET_BIN, "--password-stdin"], {
      env: baseEnv(dataDir, home),
      input: "ChangeMe\n",
      timeout: 60_000,
      encoding: "utf-8",
    });
    const out = `${res.stdout ?? ""}\n${res.stderr ?? ""}`;
    assert.equal(res.status, 0, `expected exit 0, got ${res.status}. Output:\n${out}`);
    assert.match(out, /reset successfully/i, `must print the success line:\n${out}`);

    const stored = readStoredPassword(dbPath);
    assert.ok(stored, "a password must be persisted to the DB");
    assert.ok(
      await bcrypt.compare("ChangeMe", stored as string),
      "the stored password must verify against the --password-stdin value"
    );
  } finally {
    fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    fs.rmSync(home, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

function readSetting(dbPath: string, key: string): unknown {
  const db = new Database(dbPath, { readonly: true });
  try {
    const row = db
      .prepare("SELECT value FROM key_value WHERE namespace = 'settings' AND key = ?")
      .get(key) as { value?: string } | undefined;
    return row?.value ? JSON.parse(row.value) : null;
  } finally {
    db.close();
  }
}

function readSessionsValidAfter(dbPath: string): unknown {
  return readSetting(dbPath, "sessionsValidAfter");
}

for (const { label, args, input } of [
  { label: "reset-password", args: [RESET_BIN, "--password-stdin"], input: "ChangeMe\n" },
  {
    label: "setup --password",
    args: [OMNIROUTE_BIN, "setup", "--non-interactive", "--password", "a-new-password"],
    input: "",
  },
]) {
  test(`${label} ends the dashboard sessions issued before it`, () => {
    const dataDir = mkDataDir();
    const home = mkHome();
    try {
      const dbPath = seedDb(dataDir);
      const before = Math.floor(Date.now() / 1000);
      const res = spawnSync("node", args, {
        env: baseEnv(dataDir, home),
        input,
        timeout: 60_000,
        encoding: "utf-8",
      });
      assert.equal(res.status, 0, `${res.stdout ?? ""}\n${res.stderr ?? ""}`);
      const cutoff = readSessionsValidAfter(dbPath);
      assert.equal(typeof cutoff, "number");
      assert.ok((cutoff as number) >= before);
    } finally {
      fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
      fs.rmSync(home, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    }
  });
}

// The install guide runs `setup --password` when the container starts, so it repeats.
test("setup --password with the password already in force ends no session", async () => {
  const dataDir = mkDataDir();
  const home = mkHome();
  const setup = (password: string) => {
    const args = [OMNIROUTE_BIN, "setup", "--non-interactive", "--password", password];
    const env = baseEnv(dataDir, home);
    const res = spawnSync("node", args, { env, timeout: 60_000, encoding: "utf-8" });
    assert.equal(res.status, 0, `${res.stdout ?? ""}\n${res.stderr ?? ""}`);
  };
  try {
    const dbPath = seedDb(dataDir);
    const db = new Database(dbPath);
    const save = db.prepare("INSERT INTO key_value VALUES ('settings', ?, ?)");
    save.run("password", JSON.stringify(await bcrypt.hash("a-new-password", 4)));
    save.run("sessionsValidAfter", "1700000000");
    save.run("requireLogin", "false");
    db.close();

    setup("a-new-password");
    assert.equal(readSessionsValidAfter(dbPath), 1_700_000_000);
    assert.equal(await bcrypt.compare("a-new-password", readStoredPassword(dbPath) ?? ""), true);
    assert.equal(readSetting(dbPath, "requireLogin"), true, "it still turns login on");

    setup("another-password");
    assert.ok((readSessionsValidAfter(dbPath) as number) > 1_700_000_000);
    assert.equal(await bcrypt.compare("another-password", readStoredPassword(dbPath) ?? ""), true);
  } finally {
    fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    fs.rmSync(home, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

test("a stored value that is not a hash never matches the new password", async () => {
  const { isStoredPassword } = await import("../../bin/cli/settings-store.mjs");
  const plain = "x".repeat(60); // as long as a bcrypt hash
  for (const stored of [plain, "short", "", null, undefined]) {
    assert.equal(await isStoredPassword(plain, stored), false, String(stored));
  }
  assert.equal(await isStoredPassword("right", await bcrypt.hash("right", 4)), true);
});
