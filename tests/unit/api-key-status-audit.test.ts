// The key editor sends isActive and isBanned on every save. Only a real change of either is an event.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-key-status-audit-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "a".repeat(64);

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const compliance = await import("../../src/lib/compliance/index.ts");
const { PATCH } = await import("../../src/app/api/keys/[id]/route.ts");
const { makeManagementSessionRequest } = await import("../helpers/managementSession.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** Every event of the key after its creation, oldest first. */
function eventsOf(id: string): string[] {
  return compliance
    .getAuditLog({ limit: 100 })
    .filter((e) => e.target === id && e.action !== "apiKey.create")
    .map((e) => e.action)
    .reverse();
}

test("renaming a key from the editor records no status event", async () => {
  const { id } = await apiKeysDb.createApiKey("before", "machine1234567890");

  const response = await PATCH(
    await makeManagementSessionRequest(`http://localhost/api/keys/${id}`, {
      method: "PATCH",
      body: {
        name: "after",
        allowedConnections: [],
        scopes: [],
        isActive: true,
        isBanned: false,
      },
    }),
    { params: Promise.resolve({ id }) }
  );

  assert.equal(response.status, 200);
  assert.equal((await apiKeysDb.getApiKeyById(id))?.name, "after");
  assert.deepEqual(eventsOf(id), []);
});

// updateApiKeyPermissions writes through three branches, picked by the fields that came.
for (const [branch, fields] of [
  ["scopes", { scopes: [] }],
  ["allowed connections", { allowedConnections: [] }],
  ["any other field", { name: "renamed" }],
] as const) {
  test(`each status change records one event, and saving again records none (${branch})`, async () => {
    const { id } = await apiKeysDb.createApiKey(`status-${branch}`, "machine1234567890");
    const save = async (isActive: boolean, isBanned: boolean) => {
      const update = { ...fields, isActive, isBanned };
      assert.equal(await apiKeysDb.updateApiKeyPermissions(id, update as never), true);
      assert.equal(await apiKeysDb.updateApiKeyPermissions(id, update as never), true);
    };

    await save(true, false);
    assert.deepEqual(eventsOf(id), []);

    await save(false, false);
    await save(true, false);
    await save(true, true);
    await save(true, false);
    assert.deepEqual(eventsOf(id), [
      "apiKey.deactivate",
      "apiKey.activate",
      "apiKey.ban",
      "apiKey.unban",
    ]);
  });
}
