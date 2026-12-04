"use strict";
/**
 * Runs INSIDE the Fly machine (uploaded and started by scripts/ops/fly-offsite-backup.sh over
 * `fly ssh console`). Writes a consistent copy of OmniRoute's data into one folder that the
 * script then downloads with `fly ssh sftp get`:
 *
 *   storage.sqlite  VACUUM INTO copy: one read transaction, so it is consistent while the
 *                   server keeps writing, and it carries no -wal/-shm sidecars
 *   server.env      the secrets OmniRoute generated on first boot, when present
 *   *.json          the small settings files at the top of DATA_DIR
 *   secrets.env     the keys needed to read the copy back, taken from the server's environment
 *                   (Fly secrets): without STORAGE_ENCRYPTION_KEY the provider credentials in
 *                   the copy cannot be decrypted after the Fly app is gone
 *   manifest.json   what was copied, PRAGMA quick_check of the copy, a key fingerprint
 *
 * Usage: node fly-offsite-backup-export.cjs [dataDir] [outDir] [better-sqlite3 module path]
 * Prints one line `OMNIROUTE_EXPORT_FILES <name> <name> …` on success.
 */
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const RESTORE_KEYS = [
  "STORAGE_ENCRYPTION_KEY",
  "STORAGE_ENCRYPTION_KEY_VERSION",
  "JWT_SECRET",
  "API_KEY_SECRET",
  "MACHINE_ID_SALT",
  "OMNIROUTE_WS_BRIDGE_SECRET",
];
const TOP_LEVEL_FILE = /^(server\.env|[A-Za-z0-9._-]+\.json)$/;

function parseEnviron(environ) {
  const vars = {};
  for (const entry of environ.split("\0")) {
    const eq = entry.indexOf("=");
    if (eq > 0) vars[entry.slice(0, eq)] = entry.slice(eq + 1);
  }
  return vars;
}

function readServerEnvironment() {
  const found = {};
  for (const key of RESTORE_KEYS) {
    if (process.env[key]) found[key] = process.env[key];
  }
  if (found.STORAGE_ENCRYPTION_KEY) return found;
  // An ssh session may not inherit the machine's secrets; the server process has them.
  let pids = [];
  try {
    pids = fs.readdirSync("/proc").filter((name) => /^\d+$/.test(name));
  } catch {
    return found;
  }
  for (const pid of pids) {
    let environ;
    try {
      environ = fs.readFileSync(`/proc/${pid}/environ`, "utf8");
    } catch {
      continue; // another user's process, or gone
    }
    const vars = parseEnviron(environ);
    if (!vars.STORAGE_ENCRYPTION_KEY) continue;
    for (const key of RESTORE_KEYS) {
      if (!found[key] && vars[key]) found[key] = vars[key];
    }
    break;
  }
  return found;
}

function copyDatabase(Database, source, target) {
  const db = new Database(source, { fileMustExist: true });
  try {
    db.pragma("busy_timeout = 30000");
    db.prepare("VACUUM INTO ?").run(target);
  } finally {
    db.close();
  }
  const copy = new Database(target, { readonly: true });
  try {
    return copy.pragma("quick_check", { simple: true });
  } finally {
    copy.close();
  }
}

function main() {
  const dataDir = process.argv[2] || "/data";
  const outDir = process.argv[3] || process.env.OMNIROUTE_OFFSITE_OUT || "/tmp/omniroute-offsite";
  const sqliteModule =
    process.argv[4] ||
    process.env.OMNIROUTE_OFFSITE_SQLITE_MODULE ||
    "/app/node_modules/better-sqlite3";

  const source = path.join(dataDir, "storage.sqlite");
  if (!fs.existsSync(source)) throw new Error(`no database at ${source}`);

  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true, mode: 0o700 });

  const quickCheck = copyDatabase(
    require(sqliteModule),
    source,
    path.join(outDir, "storage.sqlite")
  );
  if (quickCheck !== "ok") throw new Error(`quick_check of the copy failed: ${quickCheck}`);

  for (const name of fs.readdirSync(dataDir)) {
    if (!TOP_LEVEL_FILE.test(name)) continue;
    const from = path.join(dataDir, name);
    if (fs.statSync(from).isFile()) fs.copyFileSync(from, path.join(outDir, name));
  }

  const secrets = readServerEnvironment();
  const secretNames = Object.keys(secrets);
  if (secretNames.length > 0) {
    const body = secretNames.map((key) => `${key}=${secrets[key]}`).join("\n") + "\n";
    fs.writeFileSync(path.join(outDir, "secrets.env"), body, { mode: 0o600 });
  }

  const key = secrets.STORAGE_ENCRYPTION_KEY;
  const manifest = {
    createdAt: new Date().toISOString(),
    dataDir,
    quickCheck,
    secrets: secretNames,
    // Same form as src/lib/db/backup.ts: safe to print, cannot be turned back into the key.
    keyFingerprint: key
      ? `sha256:${crypto.createHash("sha256").update(key).digest("hex").slice(0, 16)}`
      : null,
    files: [...fs.readdirSync(outDir), "manifest.json"].sort(),
  };
  fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

  const files = fs.readdirSync(outDir).sort();
  for (const name of files) fs.chmodSync(path.join(outDir, name), 0o600);
  process.stdout.write(`OMNIROUTE_EXPORT_FILES ${files.join(" ")}\n`);
}

try {
  main();
} catch (error) {
  process.stderr.write(`omniroute offsite export failed: ${error && error.message}\n`);
  process.exit(1);
}
