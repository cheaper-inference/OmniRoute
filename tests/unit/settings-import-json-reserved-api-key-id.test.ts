import assert from "node:assert/strict";
import test from "node:test";

import "../_setup/isolateDataDir.ts";

process.env.OMNIROUTE_DISABLE_REDIS_AUTH_CACHE = "1";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { getApiKeyImportColumns, importApiKeyRecord, ReservedSystemApiKeyImportError } =
  await import("../../src/lib/db/jsonMigration/apiKeysImport.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { POST } = await import("../../src/app/api/settings/import-json/route.ts");

const apiKey = {
  id: "trigger-reserved-id",
  name: "Imported key",
  key: "synthetic-imported-key",
};

test.before(() => {
  getDbInstance().exec(`
    CREATE TRIGGER reserve_api_key_id
    BEFORE INSERT ON api_keys
    WHEN NEW.id = 'trigger-reserved-id'
    BEGIN
      SELECT RAISE(ABORT, 'Reserved system API key ID');
    END;
  `);
});

test.after(() => resetDbInstance());

test("importApiKeyRecord rejects an ID reserved by a database trigger", () => {
  const db = getDbInstance();
  const columns = getApiKeyImportColumns(db);

  assert.throws(() => importApiKeyRecord(db, columns, apiKey), ReservedSystemApiKeyImportError);
});

test("POST /api/settings/import-json returns 400 for an ID reserved by a database trigger", async () => {
  await updateSettings({ requireLogin: false });
  const response = await POST(
    new Request("http://localhost:20128/api/settings/import-json", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ apiKeys: [apiKey] }),
    })
  );

  assert.equal(response.status, 400, await response.clone().text());
  assert.deepEqual(await response.json(), {
    error: "The JSON contains a reserved system API key identity",
  });
});
