// #23970: POST /api/db-backups/import deleted the live database before copying the upload
// over it. A copy that failed (full disk, write limit) left no database at all, and the
// next request created an empty one. The upload must be staged next to the live file and
// only renamed over it once it is complete.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createManagementSessionHeaders } from "../helpers/managementSession.ts";
import { CURRENT_PASSWORD_HEADER } from "../../src/shared/constants/currentPasswordHeader.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-db-import-23970-"));
const ORIGINAL_ENV = {
  DATA_DIR: process.env.DATA_DIR,
  API_KEY_SECRET: process.env.API_KEY_SECRET,
  JWT_SECRET: process.env.JWT_SECRET,
  INITIAL_PASSWORD: process.env.INITIAL_PASSWORD,
};

process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "db-import-23970-api-key-secret";
process.env.JWT_SECRET = "db-import-23970-jwt-secret";
process.env.INITIAL_PASSWORD = "db-import-23970-password";

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const importRoute = await import("../../src/app/api/db-backups/import/route.ts");

const LIVE_SENTINEL = "live-sentinel-key";
const CANDIDATE_MARKER = "candidate-only-key";
const LIVE_FILE = core.SQLITE_FILE as string;

await updateSettings({ requireLogin: true });
await apiKeysDb.createApiKey(CANDIDATE_MARKER, "machine-import");
const CANDIDATE_PATH = path.join(TEST_DATA_DIR, "candidate.sqlite");
core.getDbInstance().exec(`VACUUM INTO '${CANDIDATE_PATH.replace(/'/g, "''")}'`);
const CANDIDATE_BYTES = fs.readFileSync(CANDIDATE_PATH);
core.getDbInstance().prepare("DELETE FROM api_keys WHERE name = ?").run(CANDIDATE_MARKER);
await apiKeysDb.createApiKey(LIVE_SENTINEL, "machine-import");

test.after(() => {
  apiKeysDb.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  for (const [key, value] of Object.entries(ORIGINAL_ENV)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

function apiKeyNames(): string[] {
  const rows = core.getDbInstance().prepare("SELECT name FROM api_keys").all() as Array<{
    name: string;
  }>;
  return rows.map((row) => row.name);
}

async function importCandidate() {
  const headers = await createManagementSessionHeaders({
    "content-type": "application/octet-stream",
    [CURRENT_PASSWORD_HEADER]: "db-import-23970-password",
  });
  const response = await importRoute.POST(
    new Request("http://localhost:20128/api/db-backups/import", {
      method: "POST",
      headers,
      body: new Uint8Array(CANDIDATE_BYTES),
    })
  );
  return { status: response.status, body: await response.json() };
}

function assertLiveDatabaseKept(res: { status: number; body: { error?: string } }) {
  assert.equal(res.status, 500, JSON.stringify(res.body));
  // Checked before any getDbInstance() call, which would create an empty database.
  assert.ok(fs.existsSync(LIVE_FILE), "the live database file is gone");
  const names = apiKeyNames();
  assert.ok(names.includes(LIVE_SENTINEL), "the previous rows must still be live");
  assert.ok(!names.includes(CANDIDATE_MARKER), "the upload must not be live");

  const safetyCopy = /db_[\w-]+_pre-import\.sqlite/.exec(res.body.error ?? "")?.[0];
  assert.ok(safetyCopy, `error does not name the safety copy: ${res.body.error}`);
  assert.ok(fs.existsSync(path.join(TEST_DATA_DIR, "db_backups", safetyCopy)));
  assert.deepEqual(
    fs.readdirSync(TEST_DATA_DIR).filter((name) => name.endsWith(".tmp")),
    [],
    "a staged copy was left behind"
  );
}

/** Replace the copy onto (or next to) the live file with `write`; other copies are real. */
async function importWithCopy(write: (source: fs.PathLike, target: string) => void) {
  const realCopy = fs.copyFileSync;
  let intercepted = 0;
  fs.copyFileSync = ((source: fs.PathLike, target: fs.PathLike, mode?: number) => {
    if (!String(target).startsWith(LIVE_FILE)) return realCopy(source, target, mode);
    intercepted += 1;
    write(source, String(target));
  }) as typeof fs.copyFileSync;
  try {
    const res = await importCandidate();
    assert.equal(intercepted, 1, "the database copy was not intercepted");
    return res;
  } finally {
    fs.copyFileSync = realCopy;
  }
}

test("#23970: a copy that fails leaves the live database in place", async () => {
  const res = await importWithCopy((_source, target) => {
    fs.writeFileSync(target, CANDIDATE_BYTES.subarray(0, 4096));
    throw Object.assign(new Error("EFBIG: file too large, copyfile"), { code: "EFBIG" });
  });
  assert.match(res.body.error, /file too large/);
  assertLiveDatabaseKept(res);
});

test("#23970: a short copy is not swapped in", async () => {
  const res = await importWithCopy((_source, target) => {
    fs.writeFileSync(target, CANDIDATE_BYTES.subarray(0, 4096));
  });
  assert.match(res.body.error, /incomplete/);
  assertLiveDatabaseKept(res);
});

// Runs last: it really replaces the database.
test("#23970: a successful import still replaces the live database", async () => {
  const res = await importCandidate();

  assert.equal(res.status, 200, JSON.stringify(res.body));
  const names = apiKeyNames();
  assert.ok(names.includes(CANDIDATE_MARKER));
  assert.ok(!names.includes(LIVE_SENTINEL));
  assert.deepEqual(
    fs.readdirSync(TEST_DATA_DIR).filter((name) => name.endsWith(".tmp")),
    []
  );
});
