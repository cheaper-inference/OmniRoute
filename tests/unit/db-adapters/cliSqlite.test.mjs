import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";

import { isServerRunning } from "../../../bin/cli/api.mjs";
import { upsertApiKeyProviderConnection } from "../../../bin/cli/provider-store.mjs";
import {
  backupSqliteFile,
  normalizeBunSqliteParams,
  normalizePragmaStatement,
  openOmniRouteDb,
} from "../../../bin/cli/sqlite.mjs";

test("CLI Bun SQLite parameter normalization preserves binary values", () => {
  const typedArray = new Uint8Array([1, 2, 3]);
  const buffer = Buffer.from([4, 5, 6]);

  assert.deepEqual(normalizeBunSqliteParams([typedArray]), [typedArray]);
  assert.deepEqual(normalizeBunSqliteParams([buffer]), [buffer]);
});

test("CLI Bun SQLite parameter normalization expands named object keys", () => {
  assert.deepEqual(normalizeBunSqliteParams([{ id: 7 }]), [{ "@id": 7, ":id": 7, $id: 7 }]);
});

test("CLI Bun SQLite rejects PRAGMA separators and non-literal arguments", () => {
  for (const valid of [
    "user_version",
    "user_version = 1",
    "cache_size = -20000",
    "optimize = 0x10002",
    "wal_checkpoint(TRUNCATE)",
    "table_info(items)",
    "table_info(items, type)",
  ]) {
    assert.equal(normalizePragmaStatement(` ${valid} `), valid);
  }

  for (const invalid of [
    "user_version = 1; DROP TABLE items",
    "table_info(items); DELETE FROM items",
    "user_version = 1 -- comment",
    "user_version = 1 /* comment */",
    "journal_mode = 'WAL'",
    "table_info((SELECT sql FROM sqlite_master))",
    "user_version = 1 OR 1=1",
  ]) {
    assert.throws(
      () => normalizePragmaStatement(invalid),
      /Invalid PRAGMA/,
      `must reject unsafe PRAGMA: ${invalid}`
    );
  }
});

test("CLI Bun SQLite backs up physical files without serializing them", async (t) => {
  if (!process.versions.bun) {
    t.skip("bun:sqlite is only available under Bun");
    return;
  }

  const sourcePath = path.join(os.tmpdir(), `cli-bun-sqlite-source-${Date.now()}.sqlite`);
  const destinationPath = path.join(os.tmpdir(), `cli-bun-sqlite-destination-${Date.now()}.sqlite`);
  t.after(() => {
    for (const filePath of [sourcePath, destinationPath]) {
      try {
        fs.unlinkSync(filePath);
      } catch {}
    }
  });

  const { Database } = await import("bun:sqlite");
  const source = new Database(sourcePath);
  source.exec("CREATE TABLE items (value TEXT); INSERT INTO items VALUES ('copied')");
  source.close();

  await backupSqliteFile(sourcePath, destinationPath);

  const destination = new Database(destinationPath, { readonly: true });
  assert.equal(destination.query("SELECT value FROM items").get().value, "copied");
  destination.close();
});

// Bun and Node report a refused connection in different ways.
test("CLI Bun SQLite takes over only when the server is off", async () => {
  const server = http.createServer((_req, res) => res.end());
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const baseUrl = `http://127.0.0.1:${server.address().port}`;
    assert.equal(await isServerRunning({ baseUrl }), true);
    assert.equal(await isServerRunning({ baseUrl: "http://localhost:2" }), false);
  } finally {
    server.close();
  }
});

test("CLI Bun SQLite creates a connection when the proxy default was never saved", async (t) => {
  if (!process.versions.bun) {
    t.skip("bun:sqlite is only available under Bun");
    return;
  }

  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-bun-sqlite-proxy-default-"));
  const previousDataDir = process.env.DATA_DIR;
  process.env.DATA_DIR = dataDir;
  const { db } = await openOmniRouteDb();
  t.after(() => {
    db.close();
    if (previousDataDir === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = previousDataDir;
    fs.rmSync(dataDir, { recursive: true, force: true });
  });

  const connection = upsertApiKeyProviderConnection(db, {
    provider: "openai",
    name: "Bun synthetic",
    apiKey: "sk-bun-synthetic",
  });

  assert.equal(connection.proxyEnabled, true);
  assert.equal(
    db.prepare("SELECT proxy_enabled FROM provider_connections WHERE id = ?").get(connection.id)
      .proxy_enabled,
    1
  );
});
