import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";

const migration = readFileSync(
  new URL(
    "../../../src/lib/db/migrations/20261212213853_playground_connection_revisions.sql",
    import.meta.url
  ),
  "utf8"
);

test("rolling back a Playground upgrade leaves existing connections and triggers unchanged", (t) => {
  const db = new DatabaseSync(":memory:");
  t.after(() => db.close());
  db.exec(`CREATE TABLE provider_connections (
    id TEXT PRIMARY KEY, provider TEXT, auth_type TEXT, email TEXT, project_id TEXT,
    api_key TEXT, access_token TEXT, refresh_token TEXT, id_token TEXT, provider_specific_data TEXT
  );
  INSERT INTO provider_connections(id,provider,provider_specific_data)
  VALUES ('one','openai','{}'),('two','codex','{}');
  CREATE TRIGGER previous_update AFTER UPDATE ON provider_connections BEGIN SELECT 1; END;`);
  const snapshot = () => ({
    schema: db.prepare("SELECT name,sql FROM sqlite_schema ORDER BY name").all(),
    rows: db.prepare("SELECT * FROM provider_connections ORDER BY id").all(),
  });
  const before = snapshot();
  db.exec("BEGIN");
  db.exec(migration);
  const revisions = () => db.prepare("SELECT * FROM playground_connection_revisions").all();
  assert.deepEqual(
    revisions().map((row) => row.connection_id),
    ["one"]
  );
  db.exec("ROLLBACK");
  assert.deepEqual(snapshot(), before);

  db.exec(migration);
  const original = revisions();
  assert.match(String(original[0].revision), /^[a-f0-9]{32}$/);
  db.exec(migration);
  assert.deepEqual(revisions(), original);
  db.exec("BEGIN");
  db.exec(`UPDATE provider_connections
           SET provider_specific_data='{"chatgptUserId":"another"}' WHERE id='one'`);
  assert.notDeepEqual(revisions(), original);
  db.exec("ROLLBACK");
  assert.deepEqual(revisions(), original);
  assert.deepEqual(snapshot().rows, before.rows);
});
