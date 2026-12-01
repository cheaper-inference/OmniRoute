/**
 * Upgrade regression for older downstream migration slots. The actual upstream SQL
 * files are staged with synthetic data; no production database is read.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type BetterSqlite3 from "better-sqlite3";
import {
  BETTER_SQLITE3_SKIP_REASON,
  betterSqlite3Available,
} from "./_helpers/betterSqlite3Availability.ts";

const canUseBetterSqlite3 = betterSqlite3Available();
const skip = canUseBetterSqlite3 ? false : BETTER_SQLITE3_SKIP_REASON;
const Database = canUseBetterSqlite3
  ? ((await import("better-sqlite3")).default as typeof BetterSqlite3)
  : (null as unknown as typeof BetterSqlite3);

const source = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../src/lib/db/migrations");
const files = [
  "170_log_export_destinations.sql",
  "194_proxy_logs_attempt_timing.sql",
  "213_api_key_preferred_connections.sql",
  "223_call_logs_queue_wait_ms.sql",
  "224_proxy_logs_egress_ip_families.sql",
];
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-downstream-slots-"));
for (const file of files) fs.copyFileSync(path.join(source, file), path.join(dir, file));
const previous = process.env.OMNIROUTE_MIGRATIONS_DIR;
process.env.OMNIROUTE_MIGRATIONS_DIR = dir;
// The fast test runner shares a module cache. Read the fixture directory through
// a fresh instance, then restore the environment before other test files load.
const runnerUrl = new URL("../../src/lib/db/migrationRunner.ts", import.meta.url).href;
const { runMigrations } = (await import(
  `${runnerUrl}?test=${Date.now()}-${Math.random().toString(16).slice(2)}`
)) as typeof import("../../src/lib/db/migrationRunner.ts");
if (previous === undefined) delete process.env.OMNIROUTE_MIGRATIONS_DIR;
else process.env.OMNIROUTE_MIGRATIONS_DIR = previous;

test.after(() => {
  fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

for (const [preferredVersion, timingVersion] of [
  ["170", "223"],
  ["194", "224"],
  ["194", "900"],
]) {
  for (const completeTiming of [true, false]) {
    test(`reclaims downstream slots ${preferredVersion}/${timingVersion} (complete timing: ${completeTiming})`, { skip }, () => {
      const db = new Database(":memory:");
      try {
        db.exec(`
          CREATE TABLE api_keys (id TEXT PRIMARY KEY, preferred_connections TEXT);
          CREATE TABLE proxy_logs (id TEXT PRIMARY KEY, headers_ms INTEGER);
          CREATE TABLE call_logs (id TEXT PRIMARY KEY);
          CREATE TABLE _omniroute_migrations (
            version TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            applied_at TEXT NOT NULL DEFAULT (datetime('now'))
          );
          INSERT INTO api_keys VALUES ('key-a', '["conn-a"]');
          INSERT INTO proxy_logs VALUES ('proxy-a', 12);
          INSERT INTO call_logs VALUES ('call-a');
        `);
        if (completeTiming) {
          db.exec("ALTER TABLE proxy_logs ADD COLUMN first_chunk_ms INTEGER");
          db.exec("UPDATE proxy_logs SET first_chunk_ms = 21");
        }

        const record = db.prepare("INSERT INTO _omniroute_migrations (version, name) VALUES (?, ?)");
        record.run(preferredVersion, "api_key_preferred_connections");
        record.run(timingVersion, "proxy_logs_attempt_timing");

        // Synthetic fixture intentionally contains only the five relevant SQL files.
        assert.equal(runMigrations(db as never, { isNewDb: true }), files.length);

        const canonical = db.prepare("SELECT name FROM _omniroute_migrations WHERE version = ?");
        for (const file of files) {
          const version = file.slice(0, 3);
          assert.deepEqual(canonical.get(version), { name: file.slice(4, -4) });
        }
        assert.deepEqual(canonical.get(`legacy-${preferredVersion}-api_key_preferred_connections`), {
          name: "api_key_preferred_connections",
        });
        if (timingVersion === "900") {
          // No official migration occupies 900. Keep its historical receipt.
          assert.deepEqual(canonical.get("900"), { name: "proxy_logs_attempt_timing" });
        } else {
          assert.deepEqual(canonical.get(`legacy-${timingVersion}-proxy_logs_attempt_timing`), {
            name: "proxy_logs_attempt_timing",
          });
        }
        assert.deepEqual(db.prepare("SELECT preferred_connections FROM api_keys").get(), {
          preferred_connections: '["conn-a"]',
        });
        assert.deepEqual(
          db.prepare("SELECT headers_ms, first_chunk_ms, egress_ip_v4, egress_ip_v6 FROM proxy_logs").get(),
          { headers_ms: 12, first_chunk_ms: completeTiming ? 21 : null, egress_ip_v4: null, egress_ip_v6: null }
        );
        assert.deepEqual(db.prepare("SELECT queue_wait_ms FROM call_logs").get(), { queue_wait_ms: null });
        assert.ok(db.prepare("SELECT name FROM sqlite_master WHERE name = 'log_export_destinations'").get());
        assert.equal(runMigrations(db as never, { isNewDb: true }), 0, "second startup must be idempotent");
      } finally {
        db.close();
      }
    });
  }
}
