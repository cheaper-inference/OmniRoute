import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(
  path.join(os.tmpdir(), "omniroute-tencent-aistudio-web-retirement-")
);
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");

const RETIRED_PROVIDER = "tencent-aistudio-web";
const RETIRED_ALIAS = "tasw";
const CONTROL_PROVIDER = "helixmind";
const CONTROL_PROVIDER_IDS = [
  CONTROL_PROVIDER,
  "tencent-aistudio-web-other",
  "tasw-other",
] as const;
const MIGRATION_FILE = "20261219162617_retire_tencent_aistudio_web.sql";
const RETIRED_LAST_ERROR = "Provider integration retired from OmniRoute v3.8.56";
const RETIRED_SOURCE = "migration:retire-tencent-aistudio-web";

type ConnectionState = {
  id: string;
  is_active: number;
  test_status: string;
  error_code: string;
  last_error: string;
  last_error_type: string;
  last_error_source: string;
  last_error_at: string;
  api_key: string | null;
  provider_specific_data: string | null;
  created_at: string;
  updated_at: string;
};

type LeaseState = {
  id: number;
  generation: number;
  state: string;
  ended_at: string | null;
  end_reason: string | null;
};

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("retire-tencent-aistudio-web migration disables stored connections and invalidates leases fail-closed", async () => {
  const db = core.getDbInstance();

  // Recreate a pre-migration fixture even though a fresh test database already
  // applied the migration during startup.
  db.exec(`
    DROP TRIGGER IF EXISTS provider_connections_retire_tencent_aistudio_web_insert;
    DROP TRIGGER IF EXISTS provider_connections_retire_tencent_aistudio_web_update;
    DROP TRIGGER IF EXISTS exclusive_connection_leases_retire_tencent_aistudio_web_insert;
    DROP TRIGGER IF EXISTS exclusive_connection_leases_retire_tencent_aistudio_web_update;
  `);

  // The domain module reconciles API-key policy columns on a fresh database.
  await apiKeysDb.getApiKeys();

  for (const provider of [RETIRED_PROVIDER, RETIRED_ALIAS, ...CONTROL_PROVIDER_IDS]) {
    db.prepare(
      "INSERT INTO provider_connections " +
        "(id, provider, auth_type, name, is_active, api_key, provider_specific_data, " +
        "created_at, updated_at) VALUES (?, ?, 'apikey', ?, 1, ?, ?, " +
        "'1999-01-01T00:00:00.000Z', datetime('now'))"
    ).run(
      `${provider}-connection`,
      provider,
      `${provider}-fixture`,
      `${provider}-secret`,
      JSON.stringify({ fixture: provider })
    );
  }

  db.prepare(
    "UPDATE provider_connections SET test_status = 'active', last_error = 'legacy error', " +
      "last_error_type = 'legacy', last_error_source = 'legacy:test', " +
      "last_error_at = '2000-01-01T00:00:00.000Z', updated_at = '2000-01-01T00:00:00.000Z' " +
      "WHERE provider = ?"
  ).run(RETIRED_PROVIDER);

  const normalizedProviderVariants = [
    { id: "mixed-case-tencent-connection", provider: " TENCENT-AISTUDIO-WEB " },
    { id: "tab-tasw-connection", provider: "\tTasw\n" },
    { id: "nbsp-tencent-connection", provider: "\u00a0tencent-aistudio-web\ufeff" },
    { id: "unicode-tasw-connection", provider: "\u2003TASW\u2029" },
  ];
  for (const { id, provider } of normalizedProviderVariants) {
    db.prepare(
      "INSERT INTO provider_connections " +
        "(id, provider, auth_type, name, is_active, test_status, last_error, " +
        "last_error_type, last_error_source, last_error_at, created_at, updated_at) " +
        "VALUES (?, ?, 'apikey', ?, 1, 'active', 'legacy error', 'legacy', " +
        "'legacy:test', '2000-01-01T00:00:00.000Z', datetime('now'), " +
        "'2000-01-01T00:00:00.000Z')"
    ).run(id, provider, `${id}-fixture`);
  }

  const retiredConnectionId = `${RETIRED_PROVIDER}-connection`;
  db.prepare(
    "INSERT INTO api_keys " +
      "(id, name, key, key_hash, key_prefix, allowed_connections, is_active, created_at) " +
      "VALUES ('restricted-key', 'restricted-key', 'restricted-secret', " +
      "'restricted-hash', 'restrict', ?, 1, datetime('now'))"
  ).run(JSON.stringify([retiredConnectionId]));

  const mixedAllowedConnectionsRaw =
    ' [ "tencent-aistudio-web-connection" , "helixmind-connection" ] ';
  db.prepare(
    "INSERT INTO api_keys " +
      "(id, name, key, key_hash, key_prefix, allowed_connections, is_active, created_at) " +
      "VALUES ('mixed-key', 'mixed-key', 'mixed-secret', " +
      "'mixed-hash', 'mixed', ?, 1, datetime('now'))"
  ).run(mixedAllowedConnectionsRaw);

  // Lease whose provider column names a legacy import, so invalidation must
  // flow through connection_id, not only the lease's own provider column.
  const leaseId = Number(
    db
      .prepare(
        "INSERT INTO exclusive_connection_leases " +
          "(lease_owner_hash, api_key_id, provider, connection_id, generation, state, " +
          "acquired_at, renewed_at, expires_at) VALUES (?, 'restricted-key', ?, ?, 7, " +
          "'ACTIVE', datetime('now'), datetime('now'), datetime('now', '+1 hour'))"
      )
      .run(RETIRED_PROVIDER.padEnd(64, "0"), "legacy-imported-provider", retiredConnectionId)
      .lastInsertRowid
  );

  db.prepare(
    "INSERT INTO usage_history (provider, model, timestamp) " +
      "VALUES (?, 'gpt-oss-120b', datetime('now'))"
  ).run(RETIRED_PROVIDER);
  db.prepare(
    "INSERT INTO call_logs (id, timestamp, provider, model, status) " +
      "VALUES (?, datetime('now'), ?, 'gpt-oss-120b', 200)"
  ).run(`${RETIRED_PROVIDER}-call`, RETIRED_PROVIDER);

  const controlLeaseId = Number(
    db
      .prepare(
        "INSERT INTO exclusive_connection_leases " +
          "(lease_owner_hash, api_key_id, provider, connection_id, generation, state, " +
          "acquired_at, renewed_at, expires_at) VALUES (?, 'mixed-key', ?, ?, 11, " +
          "'ACTIVE', datetime('now'), datetime('now'), datetime('now', '+1 hour'))"
      )
      .run(CONTROL_PROVIDER.padEnd(64, "0"), CONTROL_PROVIDER, `${CONTROL_PROVIDER}-connection`)
      .lastInsertRowid
  );

  const readConnection = (provider: string) =>
    db
      .prepare(
        "SELECT id, is_active, test_status, error_code, last_error, last_error_type, " +
          "last_error_source, last_error_at, api_key, provider_specific_data, created_at, " +
          "updated_at FROM provider_connections " +
          "WHERE provider = ?"
      )
      .get(provider) as ConnectionState;
  const readConnectionById = (id: string) =>
    db
      .prepare(
        "SELECT id, is_active, test_status, error_code, last_error, last_error_type, " +
          "last_error_source, last_error_at, api_key, provider_specific_data, created_at, " +
          "updated_at FROM provider_connections " +
          "WHERE id = ?"
      )
      .get(id) as ConnectionState;
  const readLease = (id: number) =>
    db
      .prepare(
        "SELECT id, generation, state, ended_at, end_reason FROM exclusive_connection_leases " +
          "WHERE id = ?"
      )
      .get(id) as LeaseState;
  const readTotalChanges = () =>
    (db.prepare("SELECT total_changes() AS changes").get() as { changes: number }).changes;

  const sql = fs.readFileSync(
    path.join(process.cwd(), "src/lib/db/migrations", MIGRATION_FILE),
    "utf8"
  );
  db.exec(sql);
  const firstConnection = readConnection(RETIRED_PROVIDER);
  const firstLease = readLease(leaseId);

  const changesBeforeSecondExecution = readTotalChanges();
  db.exec(sql);
  assert.equal(
    readTotalChanges() - changesBeforeSecondExecution,
    0,
    "a second execution must not rewrite any retired connection or lease row"
  );

  const connection = firstConnection;
  const lease = firstLease;
  assert.deepEqual(readConnection(RETIRED_PROVIDER), connection, "timestamps must remain stable");
  assert.deepEqual(readLease(leaseId), lease, "the invalidated lease must remain stable");

  assert.equal(connection.id, retiredConnectionId);
  assert.equal(connection.is_active, 0);
  assert.equal(connection.test_status, "unavailable");
  assert.equal(connection.error_code, "PROVIDER_REMOVED");
  assert.equal(connection.last_error, RETIRED_LAST_ERROR);
  assert.equal(connection.last_error_type, "provider_removed");
  assert.equal(connection.last_error_source, RETIRED_SOURCE);
  assert.notEqual(connection.last_error_at, "2000-01-01T00:00:00.000Z");
  assert.equal(connection.api_key, `${RETIRED_PROVIDER}-secret`);
  assert.equal(connection.provider_specific_data, JSON.stringify({ fixture: RETIRED_PROVIDER }));
  assert.equal(connection.created_at, "1999-01-01T00:00:00.000Z");
  assert.notEqual(connection.updated_at, "2000-01-01T00:00:00.000Z");

  assert.equal(lease.id, leaseId);
  assert.equal(lease.generation, 7);
  assert.equal(lease.state, "INVALIDATED");
  assert.ok(lease.ended_at);
  assert.equal(lease.end_reason, "CONNECTION_INELIGIBLE");

  // Audit history is preserved under the retired provider identity.
  assert.ok(db.prepare("SELECT id FROM usage_history WHERE provider = ?").get(RETIRED_PROVIDER));
  assert.ok(db.prepare("SELECT id FROM call_logs WHERE provider = ?").get(RETIRED_PROVIDER));

  for (const { id } of normalizedProviderVariants) {
    const variant = db
      .prepare(
        "SELECT is_active, test_status, error_code, last_error_type, last_error_source " +
          "FROM provider_connections WHERE id = ?"
      )
      .get(id) as {
      is_active: number;
      test_status: string;
      error_code: string;
      last_error_type: string;
      last_error_source: string;
    };
    assert.deepEqual(variant, {
      is_active: 0,
      test_status: "unavailable",
      error_code: "PROVIDER_REMOVED",
      last_error_type: "provider_removed",
      last_error_source: RETIRED_SOURCE,
    });
  }

  // The alias is matched like the canonical id (qwen-web/qw precedent).
  const aliasConnection = readConnectionById(`${RETIRED_ALIAS}-connection`);
  assert.equal(aliasConnection.is_active, 0);
  assert.equal(aliasConnection.error_code, "PROVIDER_REMOVED");
  assert.equal(aliasConnection.last_error_source, RETIRED_SOURCE);
  assert.equal(aliasConnection.api_key, `${RETIRED_ALIAS}-secret`);

  for (const provider of CONTROL_PROVIDER_IDS) {
    const control = db
      .prepare("SELECT is_active FROM provider_connections WHERE id = ?")
      .get(`${provider}-connection`) as { is_active: number };
    assert.equal(control.is_active, 1, `${provider} must remain active`);
  }

  assert.deepEqual(
    readLease(controlLeaseId),
    {
      id: controlLeaseId,
      generation: 11,
      state: "ACTIVE",
      ended_at: null,
      end_reason: null,
    },
    "an unrelated active lease must not be invalidated"
  );

  const apiKey = db
    .prepare("SELECT is_active, allowed_connections FROM api_keys WHERE id = 'restricted-key'")
    .get() as { is_active: number; allowed_connections: string };
  assert.equal(apiKey.is_active, 1);
  assert.deepEqual(
    JSON.parse(apiKey.allowed_connections),
    [retiredConnectionId],
    "an allowlist containing only the retired id must remain non-empty and fail closed"
  );

  const mixedApiKey = db
    .prepare("SELECT is_active, allowed_connections FROM api_keys WHERE id = 'mixed-key'")
    .get() as { is_active: number; allowed_connections: string };
  assert.equal(mixedApiKey.is_active, 1);
  assert.equal(
    mixedApiKey.allowed_connections,
    mixedAllowedConnectionsRaw,
    "the migration must preserve a mixed allowlist byte-for-byte"
  );

  // Post-migration inserts stay tombstoned by the triggers.
  db.prepare(
    "INSERT INTO provider_connections " +
      "(id, provider, auth_type, name, is_active, test_status, created_at, updated_at) " +
      "VALUES ('post-migration-tasw', 'tasw', 'apikey', 'post migration import', " +
      "1, 'active', datetime('now'), datetime('now'))"
  ).run();
  const postMigrationConnection = readConnectionById("post-migration-tasw");
  assert.equal(postMigrationConnection.is_active, 0);
  assert.equal(postMigrationConnection.test_status, "unavailable");
  assert.equal(postMigrationConnection.error_code, "PROVIDER_REMOVED");
  assert.equal(postMigrationConnection.last_error_type, "provider_removed");
  assert.equal(postMigrationConnection.last_error_source, RETIRED_SOURCE);

  // A direct ACTIVE lease naming the retired provider is invalidated on insert.
  const directRetiredLeaseId = Number(
    db
      .prepare(
        "INSERT INTO exclusive_connection_leases " +
          "(lease_owner_hash, api_key_id, provider, connection_id, generation, state, " +
          "acquired_at, renewed_at, expires_at) VALUES (?, 'post-tencent-key', ?, ?, 1, 'ACTIVE', " +
          "datetime('now'), datetime('now'), datetime('now', '+1 hour'))"
      )
      .run("post-tencent".padEnd(64, "0"), " TASW ", "direct-retired-provider-connection")
      .lastInsertRowid
  );
  assert.equal(readLease(directRetiredLeaseId).state, "INVALIDATED");

  // Reactivation attempts are re-tombstoned by the update trigger.
  db.prepare(
    "UPDATE provider_connections SET is_active = 1, test_status = 'active', " +
      "error_code = NULL, last_error = NULL, last_error_type = NULL, " +
      "last_error_source = NULL, last_error_at = NULL WHERE provider = 'tencent-aistudio-web'"
  ).run();
  const retombstoned = readConnectionById(retiredConnectionId);
  assert.equal(retombstoned.is_active, 0);
  assert.equal(retombstoned.test_status, "unavailable");
  assert.equal(retombstoned.error_code, "PROVIDER_REMOVED");
  assert.equal(retombstoned.last_error_type, "provider_removed");
  assert.equal(retombstoned.last_error_source, RETIRED_SOURCE);
});
