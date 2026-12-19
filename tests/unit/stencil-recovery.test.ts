import assert from "node:assert/strict";
import fs from "node:fs";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { opaqueTokenFingerprint } from "../../open-sse/utils/opaqueTokenFingerprint.ts";
import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { dir, cleanup } = createTempDataDir("omniroute-stencil-recovery-");
process.env.STORAGE_ENCRYPTION_KEY = "synthetic-recovery-key";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
// Load database modules only after selecting the isolated data directory.
const { getDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection, deleteProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { stencilRecovery } = await import("../../src/lib/db/providers/stencilRecovery.ts");
const { runScheduledCleanupPass } = await import("../../src/lib/db/cleanup.ts");
const { updateDatabaseSettings } = await import("../../src/lib/db/databaseSettings.ts");
updateDatabaseSettings({ retention: { autoCleanupEnabled: false } });
test.after(cleanup);

async function seed(accountId: string) {
  const row = await createProviderConnection({
    provider: "stencil",
    authType: "oauth",
    providerSpecificData: { accountId },
    accessToken: "fixture-access",
    refreshToken: "fixture-refresh",
  });
  const id = String(row.id);
  const replacement = {
    connectionId: id,
    version: "original-grant",
    accessToken: "replacement-access",
    refreshToken: "replacement-refresh",
    expiresAt: "2030-01-01T00:00:00.000Z",
  };
  stencilRecovery.save(replacement);
  const path = join(dir, "stencil-rotations", opaqueTokenFingerprint(id));
  assert.ok(fs.existsSync(path));
  return { id, path, replacement };
}

function refuseRemoval(t: TestContext, path: string) {
  const remove = fs.rmSync;
  return t.mock.method(fs, "rmSync", (target: fs.PathLike, options?: fs.RmOptions) => {
    if (target === path) throw Object.assign(new Error("read-only journal"), { code: "EACCES" });
    remove(target, options);
  });
}

test("a retired record stays hidden while removal fails and is removed once writable", async (t) => {
  const { id, path } = await seed("retirement");
  const denied = refuseRemoval(t, path);
  stencilRecovery.clear(id);
  assert.ok(fs.existsSync(path));
  assert.equal(stencilRecovery.load(id), undefined);
  denied.mock.restore();
  assert.equal(stencilRecovery.load(id), undefined);
  assert.equal(fs.existsSync(path), false);
});

test("retiring one file does not hide or remove a replacement from another process", async (t) => {
  const { id, path } = await seed("replacement");
  const denied = refuseRemoval(t, path);
  stencilRecovery.clear(id);
  denied.mock.restore();
  const temp = `${path}.other`;
  fs.writeFileSync(temp, "unreadable replacement");
  fs.renameSync(temp, path);
  assert.throws(() => stencilRecovery.load(id), /Could not read pending/);
  assert.ok(fs.existsSync(path));
  stencilRecovery.clear(id);
});

test("a journal that was never retired fails closed when unreadable", async () => {
  const { id, path } = await seed("unreadable");
  fs.writeFileSync(path, "not ciphertext");
  assert.throws(() => stencilRecovery.load(id), /Could not read pending/);
  assert.ok(fs.existsSync(path));
  stencilRecovery.clear(id);
});

test("startup and periodic cleanup prune only journals orphaned by a committed delete", async (t) => {
  const live = await seed("still-live");
  const orphan = await seed("interrupted-delete");
  const other = join(dir, "stencil-rotations", "operator-notes");
  fs.writeFileSync(other, "unrelated");
  // Simulate a stop after the SQL commit but before the delete hook runs.
  getDbInstance().prepare("DELETE FROM provider_connections WHERE id = ?").run(orphan.id);
  const denied = refuseRemoval(t, orphan.path);
  await runScheduledCleanupPass("startup");
  assert.ok(fs.existsSync(orphan.path));
  assert.equal(stencilRecovery.load(orphan.id), undefined);
  denied.mock.restore();
  await runScheduledCleanupPass("periodic");
  assert.equal(fs.existsSync(orphan.path), false);
  assert.deepEqual(stencilRecovery.load(live.id), live.replacement);
  assert.ok(fs.existsSync(other));
});

test("a DB outage cannot discard a late rotation before ownership can be checked", async (t) => {
  const { id, replacement, path } = await seed("offline-delete");
  await deleteProviderConnection(id);
  const db = getDbInstance();
  const prepare = db.prepare.bind(db);
  const offline = t.mock.method(db, "prepare", (sql: string) => {
    if (/FROM provider_connections/i.test(sql)) throw new Error("fixture database unavailable");
    return prepare(sql);
  });
  stencilRecovery.save(replacement);
  assert.ok(fs.existsSync(path));
  await runScheduledCleanupPass("periodic");
  assert.ok(fs.existsSync(path), "a failed DB read cannot establish deletion");
  offline.mock.restore();
  await runScheduledCleanupPass("periodic");
  assert.equal(fs.existsSync(path), false);
});

test("a late issuer response cannot publish a new journal for a deleted account", async () => {
  const { id, path, replacement } = await seed("late-issuer");
  await deleteProviderConnection(id);
  stencilRecovery.save(replacement);
  assert.equal(fs.existsSync(path), false);
  assert.equal(stencilRecovery.load(id), undefined);
});
