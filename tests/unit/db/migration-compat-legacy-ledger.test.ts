import assert from "node:assert/strict";
import test from "node:test";
import Database from "better-sqlite3";

import { createBetterSqliteAdapter } from "../../../src/lib/db/adapters/betterSqliteAdapter.ts";
import {
  detectNameMismatches,
  hasLedgerRepairCandidates,
  rehomeLegacyVersionSlotMigrations,
} from "../../../src/lib/db/migrationRunner/schemaState.ts";

test("reused migration slots are freed once without replacing an existing legacy record", (t) => {
  const db = createBetterSqliteAdapter(new Database(":memory:"));
  t.after(() => db.close());
  db.exec(`
    CREATE TABLE _omniroute_migrations (version TEXT PRIMARY KEY, name TEXT, applied_at TEXT);
    INSERT INTO _omniroute_migrations VALUES
      ('028', 'evals_tables', 'first'),
      ('029', 'webhooks_templates', 'duplicate'),
      ('legacy-029-webhooks_templates', 'webhooks_templates', 'original'),
      ('030', 'mcp_scopes_api_keys', 'unchanged');
  `);
  const files = [
    { version: "028", name: "create_files_and_batches" },
    { version: "029", name: "provider_connection_max_concurrent" },
    { version: "030", name: "mcp_scopes_api_keys" },
  ].map(({ version, name }) => ({ version, name, path: version + "_" + name + ".sql" }));
  const read = () =>
    db
      .prepare<{ version: string; name: string; applied_at: string }>(
        "SELECT version, name, applied_at FROM _omniroute_migrations ORDER BY version"
      )
      .all();

  assert.deepEqual(detectNameMismatches(read(), files), [
    { version: "028", appliedName: "evals_tables", diskName: "create_files_and_batches" },
    {
      version: "029",
      appliedName: "webhooks_templates",
      diskName: "provider_connection_max_concurrent",
    },
  ]);
  assert.equal(hasLedgerRepairCandidates(db, files), true);
  assert.equal(rehomeLegacyVersionSlotMigrations(db, files), true);
  const repaired = read();
  assert.deepEqual(repaired, [
    { version: "030", name: "mcp_scopes_api_keys", applied_at: "unchanged" },
    { version: "legacy-028-evals_tables", name: "evals_tables", applied_at: "first" },
    {
      version: "legacy-029-webhooks_templates",
      name: "webhooks_templates",
      applied_at: "original",
    },
  ]);
  assert.deepEqual(detectNameMismatches(repaired, files), []);
  assert.equal(hasLedgerRepairCandidates(db, files), false);
  assert.equal(rehomeLegacyVersionSlotMigrations(db, files), false);
  assert.deepEqual(read(), repaired);
});
