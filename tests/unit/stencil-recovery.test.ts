import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import fs from "node:fs";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { opaqueTokenFingerprint } from "../../open-sse/utils/opaqueTokenFingerprint.ts";
import { recoverStencilRotation } from "../../open-sse/services/tokenRefresh/stencilRotation.ts";
import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { dir, cleanup } = createTempDataDir("omniroute-stencil-recovery-");
process.env.STORAGE_ENCRYPTION_KEY = "synthetic-recovery-key";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
// Load database modules only after selecting the isolated data directory.
const { getDbInstance } = await import("../../src/lib/db/core.ts");
const {
  createProviderConnection,
  deleteProviderConnection,
  getProviderConnectionById,
  updateProviderConnection,
} = await import("../../src/lib/db/providers.ts");
const { stencilRecovery } = await import("../../src/lib/db/providers/stencilRecovery.ts");
const { runScheduledCleanupPass } = await import("../../src/lib/db/cleanup.ts");
const { updateDatabaseSettings } = await import("../../src/lib/db/databaseSettings.ts");
updateDatabaseSettings({ retention: { autoCleanupEnabled: false } });
test.after(cleanup);

function journalFiles(id: string) {
  const directory = join(dir, "stencil-rotations");
  const prefix = opaqueTokenFingerprint(id);
  return fs
    .readdirSync(directory)
    .filter((name) => name.startsWith(prefix))
    .map((name) => join(directory, name));
}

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
    version: opaqueTokenFingerprint(JSON.stringify(["fixture-access", "fixture-refresh"])),
    accessToken: "replacement-access",
    refreshToken: "replacement-refresh",
    expiresAt: "2030-01-01T00:00:00.000Z",
  };
  stencilRecovery.save(replacement);
  const files = journalFiles(id);
  assert.equal(files.length, 1);
  return { id, path: files[0], replacement };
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

test("a second process publishing after the retirement check cannot lose its replacement", async (t) => {
  const { id, path, replacement } = await seed("publish-during-remove");
  const denied = refuseRemoval(t, path);
  stencilRecovery.clear(id);
  denied.mock.restore();

  const remove = fs.rmSync;
  let published = false;
  t.mock.method(fs, "rmSync", (target: fs.PathLike, options?: fs.RmOptions) => {
    if (target === path && !published) {
      // Interleave a real publisher between the last identity check and unlink.
      const publish = `
        import { stencilRecovery } from "./src/lib/db/providers/stencilRecovery.ts";
        stencilRecovery.save({
          connectionId: process.argv[2], version: "later-grant",
          accessToken: "later-access", refreshToken: "later-refresh",
          expiresAt: "2030-01-01T00:00:00.000Z"
        });
      `;
      execFileSync(
        process.execPath,
        ["--import", "tsx/esm", "--input-type=module", "-e", publish, fileURLToPath(import.meta.url), id],
        { cwd: new URL("../../", import.meta.url), timeout: 30_000 }
      );
      published = true;
    }
    remove(target, options);
  });

  const next = stencilRecovery.load(id);
  assert.equal(published, true);
  assert.equal(next?.refreshToken, "later-refresh");
  stencilRecovery.clear(id, replacement.version);
  assert.equal(stencilRecovery.load(id)?.version, "later-grant");
  stencilRecovery.clear(id);
});

test("delayed reconnect cleanup retires only the superseded pair, not its new rotation", async (t) => {
  const { id, replacement } = await seed("reconnect-race");
  const login = { accessToken: "reconnected", refreshToken: "new-login" };
  const successor = {
    ...replacement,
    version: opaqueTokenFingerprint(JSON.stringify([login.accessToken, login.refreshToken])),
    accessToken: "rotated-login",
    refreshToken: "rotated-refresh",
  };
  const clear = stencilRecovery.clear;
  const delayedClear = t.mock.method(
    stencilRecovery,
    "clear",
    (connectionId: string, version?: string) => {
      // The reconnect committed, but another process published its rotation before cleanup ran.
      stencilRecovery.save(successor);
      clear(connectionId, version);
    }
  );
  await updateProviderConnection(id, login, { relogin: true });
  delayedClear.mock.restore();
  assert.equal((await getProviderConnectionById(id))?.refreshToken, login.refreshToken);
  assert.deepEqual(stencilRecovery.load(id), successor);
  assert.equal(journalFiles(id).length, 1);
  stencilRecovery.clear(id);
});

test("reconnecting with the same pair does not retire its pending replacement", async () => {
  const { id, replacement } = await seed("same-pair");
  await updateProviderConnection(
    id,
    { accessToken: "fixture-access", refreshToken: "fixture-refresh" },
    { relogin: true }
  );
  assert.deepEqual(stencilRecovery.load(id), replacement);
  stencilRecovery.clear(id);
});

test("unreadable generations remain blocked without preventing verified retirement", async () => {
  const { id, path, replacement } = await seed("unreadable-neighbor");
  const broken = join(dir, "stencil-rotations", opaqueTokenFingerprint(id));
  fs.writeFileSync(broken, "incomplete");
  stencilRecovery.clear(id, replacement.version);
  assert.equal(fs.existsSync(path), false);
  assert.ok(fs.existsSync(broken));
  assert.throws(() => stencilRecovery.load(id), /Could not read pending/);
  await deleteProviderConnection(id);
});

test("successful successor recovery retires the committed predecessor but keeps a later grant", async () => {
  const { id, replacement } = await seed("recover-successor");
  const { accessToken, refreshToken } = replacement;
  await updateProviderConnection(id, { accessToken, refreshToken });
  const successor = {
    ...replacement,
    version: opaqueTokenFingerprint(JSON.stringify([accessToken, refreshToken])),
    accessToken: "next-access",
    refreshToken: "next-refresh",
  };
  stencilRecovery.save(successor);
  const later = {
    ...replacement,
    version: opaqueTokenFingerprint(JSON.stringify([successor.accessToken, successor.refreshToken])),
    accessToken: "later-access",
    refreshToken: "later-refresh",
  };
  await recoverStencilRotation(id, async (tokens) => {
    await updateProviderConnection(id, tokens);
    stencilRecovery.save(later);
  });
  assert.deepEqual(stencilRecovery.load(id), later);
  await recoverStencilRotation(id, async (tokens) => {
    await updateProviderConnection(id, tokens);
  });
  assert.equal((await getProviderConnectionById(id))?.refreshToken, later.refreshToken);
  assert.equal(await recoverStencilRotation(id), undefined);
  assert.deepEqual(journalFiles(id), []);
});

test("recovery owns an encrypted staging file left by a crash before publication", async () => {
  const { id, path, replacement } = await seed("crashed-publisher");
  fs.renameSync(path, `${path}.tmp`);
  const result = await recoverStencilRotation(id, async (tokens) => {
    await updateProviderConnection(id, tokens);
  });
  assert.equal(result?.refreshToken, replacement.refreshToken);
  assert.equal((await getProviderConnectionById(id))?.accessToken, replacement.accessToken);
  assert.deepEqual(journalFiles(id), []);
});

test("recovery follows an in-flight staging rename without missing the grant", async (t) => {
  const { id, path, replacement } = await seed("finishing-publisher");
  const staged = `${path}.tmp`;
  fs.renameSync(path, staged);
  const read = fs.readFileSync;
  t.mock.method(fs, "readFileSync", (target: fs.PathOrFileDescriptor, options?: BufferEncoding) => {
    if (target === staged) fs.renameSync(staged, path);
    return read(target, options);
  });
  assert.deepEqual(stencilRecovery.load(id), replacement);
  assert.ok(fs.existsSync(path));
  stencilRecovery.clear(id);
});

test("failed recovery retains the predecessor and pending successor until commit", async () => {
  const { id, replacement } = await seed("uncommitted-successor");
  const { accessToken, refreshToken } = replacement;
  await updateProviderConnection(id, { accessToken, refreshToken });
  const successor = {
    ...replacement,
    version: opaqueTokenFingerprint(JSON.stringify([accessToken, refreshToken])),
    accessToken: "next-access",
    refreshToken: "next-refresh",
  };
  stencilRecovery.save(successor);
  await assert.rejects(
    recoverStencilRotation(id, async () => {
      throw new Error("write failed");
    }),
    /Could not commit/
  );
  assert.equal(journalFiles(id).length, 2);
  assert.deepEqual(stencilRecovery.load(id), successor);
  stencilRecovery.clear(id);
});

test("deletion and reconciliation remove interrupted staging files, not unrelated files", async () => {
  const deleted = await seed("delete-staged");
  const orphan = await seed("orphan-staged");
  const live = await seed("live-staged");
  for (const { path } of [deleted, orphan, live]) fs.renameSync(path, `${path}.tmp`);
  const unrelated = `${orphan.path}.operator.tmp`;
  fs.writeFileSync(unrelated, "operator file");
  await deleteProviderConnection(deleted.id);
  assert.equal(fs.existsSync(`${deleted.path}.tmp`), false);
  getDbInstance().prepare("DELETE FROM provider_connections WHERE id = ?").run(orphan.id);
  await runScheduledCleanupPass("startup");
  assert.equal(fs.existsSync(`${orphan.path}.tmp`), false);
  assert.ok(fs.existsSync(unrelated));
  assert.deepEqual(stencilRecovery.load(live.id), live.replacement);
  stencilRecovery.clear(live.id);
});

test("a partial staging file does not block reconnect or refresh and expires only after an hour", async () => {
  const { id, path } = await seed("partial-staging");
  const staged = `${path}.tmp`;
  fs.renameSync(path, staged);
  fs.truncateSync(staged, 40);
  assert.equal(stencilRecovery.load(id), undefined);
  await runScheduledCleanupPass("periodic");
  assert.ok(fs.existsSync(staged), "a live publisher could still be writing");

  const stale = new Date(Date.now() - 61 * 60_000);
  fs.utimesSync(staged, stale, stale);
  await updateProviderConnection(
    id,
    { accessToken: "reconnected", refreshToken: "reconnected-refresh" },
    { relogin: true }
  );
  assert.equal(await recoverStencilRotation(id), undefined);
  assert.deepEqual(journalFiles(id), []);
});

test("periodic cleanup prunes stale partial staging files but preserves complete ones", async () => {
  const complete = await seed("complete-old");
  const partial = await seed("partial-old");
  const stale = new Date(Date.now() - 61 * 60_000);
  for (const { path } of [complete, partial]) {
    fs.renameSync(path, `${path}.tmp`);
    if (path === partial.path) fs.truncateSync(`${path}.tmp`, 5);
    fs.utimesSync(`${path}.tmp`, stale, stale);
  }
  await runScheduledCleanupPass("periodic");
  assert.deepEqual(journalFiles(partial.id), []);
  assert.deepEqual(stencilRecovery.load(complete.id), complete.replacement);
  stencilRecovery.clear(complete.id);
});

test("a pending successor wins over its committed legacy journal regardless of file order", async () => {
  const { id, path, replacement } = await seed("legacy-and-successor");
  const legacy = join(dir, "stencil-rotations", opaqueTokenFingerprint(id));
  fs.renameSync(path, legacy);
  assert.deepEqual(stencilRecovery.load(id), replacement);
  const { accessToken, refreshToken } = replacement;
  await updateProviderConnection(id, { accessToken, refreshToken });
  const successor = {
    ...replacement,
    version: opaqueTokenFingerprint(JSON.stringify([accessToken, refreshToken])),
    accessToken: "new-access",
    refreshToken: "new-refresh",
  };
  stencilRecovery.save(successor);
  assert.deepEqual(stencilRecovery.load(id), successor);
  stencilRecovery.clear(id, replacement.version);
  assert.equal(fs.existsSync(legacy), false);
  assert.deepEqual(stencilRecovery.load(id), successor);
  stencilRecovery.clear(id);
});

test("conflicting replacements of the same credential are not selected by directory order", async () => {
  const { id } = await seed("conflicting-grants");
  const version = opaqueTokenFingerprint(JSON.stringify(["fixture-access", "fixture-refresh"]));
  for (const refreshToken of ["replacement-A", "replacement-B"]) {
    stencilRecovery.save({
      connectionId: id,
      version,
      accessToken: "new-access",
      refreshToken,
      expiresAt: "2030-01-01T00:00:00.000Z",
    });
  }
  assert.throws(() => stencilRecovery.load(id), /Conflicting OMP Pass rotations/);
  stencilRecovery.clear(id);
});

test("startup without background services cleans orphan journals and retains live grants", async () => {
  const orphan = await seed("orphan-at-boot");
  const live = await seed("live-at-boot");
  const legacy = await seed("old-format-at-boot");
  const legacyPath = join(dir, "stencil-rotations", opaqueTokenFingerprint(legacy.id));
  fs.renameSync(legacy.path, legacyPath);
  getDbInstance().prepare("DELETE FROM provider_connections WHERE id = ?").run(legacy.id);
  getDbInstance().prepare("DELETE FROM provider_connections WHERE id = ?").run(orphan.id);
  const boot = `
    import { ensureDbReadyForBoot } from "./src/instrumentation-node.ts";
    await ensureDbReadyForBoot();
  `;
  execFileSync(
    process.execPath,
    ["--import", "tsx/esm", "--input-type=module", "-e", boot, fileURLToPath(import.meta.url)],
    {
      cwd: new URL("../../", import.meta.url),
      env: { ...process.env, OMNIROUTE_DISABLE_BACKGROUND_SERVICES: "true" },
      timeout: 30_000,
    }
  );
  assert.equal(fs.existsSync(orphan.path), false);
  assert.equal(fs.existsSync(legacyPath), false);
  assert.deepEqual(stencilRecovery.load(live.id), live.replacement);
  stencilRecovery.clear(live.id);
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
  const { id, replacement } = await seed("offline-delete");
  await deleteProviderConnection(id);
  const db = getDbInstance();
  const prepare = db.prepare.bind(db);
  const offline = t.mock.method(db, "prepare", (sql: string) => {
    if (/FROM provider_connections/i.test(sql)) throw new Error("fixture database unavailable");
    return prepare(sql);
  });
  stencilRecovery.save(replacement);
  const pending = journalFiles(id);
  assert.equal(pending.length, 1);
  await runScheduledCleanupPass("periodic");
  assert.deepEqual(journalFiles(id), pending, "a failed DB read cannot establish deletion");
  offline.mock.restore();
  await runScheduledCleanupPass("periodic");
  assert.deepEqual(journalFiles(id), []);
});

test("a late issuer response cannot publish a new journal for a deleted account", async () => {
  const { id, replacement } = await seed("late-issuer");
  await deleteProviderConnection(id);
  stencilRecovery.save(replacement);
  assert.deepEqual(journalFiles(id), []);
  assert.equal(stencilRecovery.load(id), undefined);
});
