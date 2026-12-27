import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { makeManagementSessionRequest } from "../../helpers/managementSession.ts";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "provider-absent-sqljs-"));
Object.assign(process.env, {
  DATA_DIR: dataDir,
  JWT_SECRET: "synthetic-provider-sqljs-jwt",
  API_KEY_SECRET: "synthetic-provider-sqljs-encryption",
  DISABLE_SQLITE_AUTO_BACKUP: "true",
  OMNIROUTE_PACK_BOOT_SMOKE: "1",
  OMNIROUTE_PACK_BOOT_FORCE_SQLJS: "1",
});
// The real driver must initialize after the isolated environment and forced-driver flags.
const core = await import("../../../src/lib/db/core.ts");
await core.ensureDbInitialized();
const providers = await import("../../../src/lib/db/providers.ts");
const api = await import("../../../src/app/api/providers/import/route.ts");
const session = await import("../../../src/app/api/providers/bulk-web-session/route.ts");
const originalFetch = globalThis.fetch;
let networkCalls = 0;
test.before(() => {
  globalThis.fetch = async () => {
    networkCalls++;
    throw new Error("Network forbidden in driver tests");
  };
});
test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5 });
});

test("sql.js capabilities refuse atomic mode and both routes and DB leave rows unchanged", async () => {
  assert.equal(core.getDbInstance().driver, "sql.js");
  await providers.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "legacy",
    apiKey: "synthetic-existing",
  });
  const before = JSON.stringify(
    core.getDbInstance().prepare("SELECT * FROM provider_connections ORDER BY id").all()
  );
  for (const route of [api, session]) {
    const response = await route.GET(
      await makeManagementSessionRequest("http://localhost/api/providers/import")
    );
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
      version: 1,
      atomicCreateIfProviderAbsent: false,
      validation: false,
    });
  }
  await assert.rejects(
    providers.createProviderConnection({
      provider: "anthropic",
      authType: "apikey",
      name: "blocked",
      apiKey: "synthetic-blocked",
      createIfProviderAbsent: true,
    }),
    { code: "ATOMIC_PROVIDER_CREATION_UNSUPPORTED" }
  );
  for (const [route, body] of [
    [
      api,
      {
        entries: [{ provider: "anthropic", name: "blocked", apiKey: "synthetic-blocked" }],
        validateKeys: false,
        createIfProviderAbsent: true,
      },
    ],
    [
      session,
      {
        provider: "grok-web",
        entries: [{ name: "blocked", credential: "sso=synthetic" }],
        createIfProviderAbsent: true,
      },
    ],
  ] as const) {
    const response = await route.POST(
      await makeManagementSessionRequest("http://localhost/api/providers/import", {
        method: "POST",
        body,
      })
    );
    assert.equal(response.status, 200);
    const result = await response.json();
    assert.equal(result.success, 0);
    assert.equal(result.failed, 1);
    assert.equal(result.created.length, 0);
  }
  assert.equal(
    JSON.stringify(
      core.getDbInstance().prepare("SELECT * FROM provider_connections ORDER BY id").all()
    ),
    before
  );
  assert.equal(networkCalls, 0);
});
