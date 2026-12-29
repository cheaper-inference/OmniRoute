import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-dead-providers-migration-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");

const RETIRED_IDS = [
  "clarifai",
  "lambda-ai",
  "lambda",
  "galadriel",
  "crof",
  "playht",
  "gitlawb-gmi",
  "glb-gmi",
] as const;
// `gitlawb` stays live: only its duplicate entry is retired.
const CONTROL_IDS = ["gitlawb", "freebuff", "helixmind", "crof-other", "lambda-other"] as const;
// Ids wrapped in the whitespace the runtime tombstone trims, in any casing.
const WRAPPED_IDS = [" CLARIFAI ", "\tLambda\n", "\u00a0playht\ufeff", "\u2003GLB-GMI\u2029"];

const MIGRATION_SQL = fs.readFileSync(
  path.join(process.cwd(), "src/lib/db/migrations/20261225225634_retire_dead_providers.sql"),
  "utf8"
);
const TOMBSTONE = {
  is_active: 0,
  test_status: "unavailable",
  error_code: "PROVIDER_REMOVED",
  last_error: "Provider integration retired from OmniRoute v3.8.57",
  last_error_type: "provider_removed",
  last_error_source: "migration:retire-dead-providers",
};
const OLD_DATE = "2000-01-01T00:00:00.000Z";

type Row = Record<string, unknown>;

const db = core.getDbInstance();

function snapshotTables(): Record<string, unknown[]> {
  const tables = db
    .prepare(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND sql NOT LIKE 'CREATE VIRTUAL%' ORDER BY name"
    )
    .all() as Array<{ name: string }>;
  return Object.fromEntries(
    tables.map(({ name }) => [name, db.prepare(`SELECT * FROM "${name}"`).all()])
  );
}

function insertConnection(id: string, provider: string): void {
  db.prepare(
    "INSERT INTO provider_connections " +
      "(id, provider, auth_type, name, is_active, test_status, api_key, provider_specific_data, " +
      "last_error, created_at, updated_at) " +
      "VALUES (?, ?, 'apikey', ?, 1, 'active', ?, ?, 'legacy error', ?, ?)"
  ).run(id, provider, id, `${id}-secret`, JSON.stringify({ fixture: id }), OLD_DATE, OLD_DATE);
}

function insertLease(owner: string, provider: string, connectionId: string): number {
  const result = db
    .prepare(
      "INSERT INTO exclusive_connection_leases " +
        "(lease_owner_hash, api_key_id, provider, connection_id, generation, state, " +
        "acquired_at, renewed_at, expires_at) VALUES (?, ?, ?, ?, 7, 'ACTIVE', " +
        "datetime('now'), datetime('now'), datetime('now', '+1 hour'))"
    )
    .run(owner.padEnd(64, "0"), `${owner}-key`, provider, connectionId);
  return Number(result.lastInsertRowid);
}

const readConnection = (id: string) =>
  db.prepare("SELECT * FROM provider_connections WHERE id = ?").get(id) as Row;
const readLease = (id: number) =>
  db.prepare("SELECT * FROM exclusive_connection_leases WHERE id = ?").get(id) as Row;

function assertTombstoned(id: string): Row {
  const connection = readConnection(id);
  assert.ok(connection, `${id} must stay in the database`);
  for (const [column, expected] of Object.entries(TOMBSTONE)) {
    assert.equal(connection[column], expected, `${id}.${column}`);
  }
  return connection;
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("stored connections are disabled, kept, and lose their leases", async () => {
  // The domain module reconciles API-key policy columns on a fresh database.
  await apiKeysDb.getApiKeys();
  // A fresh database already ran the migration: drop its triggers to rebuild the state before it.
  db.exec(`
    DROP TRIGGER IF EXISTS provider_connections_retire_dead_providers_insert;
    DROP TRIGGER IF EXISTS provider_connections_retire_dead_providers_update;
    DROP TRIGGER IF EXISTS exclusive_connection_leases_retire_dead_providers_insert;
    DROP TRIGGER IF EXISTS exclusive_connection_leases_retire_dead_providers_update;
  `);

  for (const id of [...RETIRED_IDS, ...CONTROL_IDS]) insertConnection(`${id}-connection`, id);
  WRAPPED_IDS.forEach((provider, index) => insertConnection(`wrapped-${index}`, provider));

  // One lease names the retired provider, the other only points at its connection.
  const retiredLeases = [
    insertLease("direct", "crof", "unknown-connection"),
    insertLease("by-connection", "legacy-imported-provider", "playht-connection"),
  ];
  const controlLease = insertLease("control", "gitlawb", "gitlawb-connection");

  const allowlists = {
    "only-retired": '["crof-connection"]',
    mixed: ' [ "crof-connection" , "gitlawb-connection" ] ',
  };
  for (const [id, allowedConnections] of Object.entries(allowlists)) {
    db.prepare(
      "INSERT INTO api_keys " +
        "(id, name, key, key_hash, key_prefix, allowed_connections, is_active, created_at) " +
        "VALUES (?, ?, ?, ?, ?, ?, 1, datetime('now'))"
    ).run(id, id, `${id}-secret`, `${id}-hash`, id.slice(0, 8), allowedConnections);
  }

  db.prepare(
    "INSERT INTO usage_history (provider, model, timestamp) VALUES ('crof', 'crof/glm-5', ?)"
  ).run(OLD_DATE);
  db.prepare(
    "INSERT INTO call_logs (id, timestamp, provider, model, status) " +
      "VALUES ('crof-call', ?, 'crof', 'crof/glm-5', 200)"
  ).run(OLD_DATE);

  const before = snapshotTables();
  db.exec(MIGRATION_SQL);
  const after = snapshotTables();

  for (const id of RETIRED_IDS) {
    const connection = assertTombstoned(`${id}-connection`);
    assert.equal(connection.provider, id);
    assert.equal(connection.api_key, `${id}-connection-secret`);
    assert.equal(
      connection.provider_specific_data,
      JSON.stringify({ fixture: `${id}-connection` })
    );
    assert.equal(connection.created_at, OLD_DATE);
    assert.notEqual(connection.updated_at, OLD_DATE);
    assert.ok(connection.last_error_at);
  }
  WRAPPED_IDS.forEach((_, index) => assertTombstoned(`wrapped-${index}`));

  for (const id of retiredLeases) {
    const lease = readLease(id);
    assert.equal(lease.state, "INVALIDATED");
    assert.equal(lease.end_reason, "CONNECTION_INELIGIBLE");
    assert.equal(lease.generation, 7);
    assert.ok(lease.ended_at);
  }

  // Everything else is byte for byte what it was: controls, history and key allowlists.
  const controlRows = (tables: Record<string, unknown[]>) => ({
    ...tables,
    provider_connections: (tables.provider_connections as Row[]).filter((row) =>
      CONTROL_IDS.some((id) => row.provider === id)
    ),
    exclusive_connection_leases: (tables.exclusive_connection_leases as Row[]).filter(
      (row) => row.id === controlLease
    ),
  });
  assert.equal(controlRows(after).provider_connections.length, CONTROL_IDS.length);
  assert.equal(readLease(controlLease).state, "ACTIVE");
  assert.deepEqual(controlRows(after), controlRows(before));
});

test("a second execution changes no row in any table", () => {
  const readTotalChanges = () =>
    (db.prepare("SELECT total_changes() AS changes").get() as { changes: number }).changes;
  const before = snapshotTables();
  const changesBefore = readTotalChanges();

  db.exec(MIGRATION_SQL);

  assert.equal(readTotalChanges() - changesBefore, 0);
  assert.deepEqual(snapshotTables(), before);
});

test("rows restored or reactivated later stay disabled", () => {
  for (const id of RETIRED_IDS) {
    insertConnection(`restored-${id}`, id);
    assertTombstoned(`restored-${id}`);

    db.prepare(
      "UPDATE provider_connections SET is_active = 1, test_status = 'active', error_code = NULL, " +
        "last_error = NULL, last_error_type = NULL, last_error_source = NULL, " +
        "last_error_at = NULL WHERE id = ?"
    ).run(`${id}-connection`);
    assertTombstoned(`${id}-connection`);

    const lease = insertLease(`late-${id}`, ` ${id.toUpperCase()} `, "unknown-connection");
    assert.equal(readLease(lease).state, "INVALIDATED", id);
  }

  insertConnection("restored-control", "gitlawb");
  assert.equal(readConnection("restored-control").is_active, 1);
});
