import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fork } from "node:child_process";
import test from "node:test";
import { makeManagementSessionRequest } from "../../helpers/managementSession.ts";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "provider-absent-"));
Object.assign(process.env, {
  DATA_DIR: dataDir,
  JWT_SECRET: "synthetic-provider-import-jwt",
  API_KEY_SECRET: "synthetic-provider-import-encryption",
  INITIAL_PASSWORD: "synthetic-provider-import-password",
  DISABLE_SQLITE_AUTO_BACKUP: "true",
  CLOUD_URL: "http://cloud.example.invalid",
});
// DB modules capture DATA_DIR at load time; import only after the isolated environment is set.
const core = await import("../../../src/lib/db/core.ts");
const providers = await import("../../../src/lib/db/providers.ts");
const settings = await import("../../../src/lib/db/settings.ts");
const api = await import("../../../src/app/api/providers/import/route.ts");
const session = await import("../../../src/app/api/providers/bulk-web-session/route.ts");
const { getProviderAlias } = await import("../../../src/shared/constants/providers.ts");
const { waitForConnectionFollowUps } =
  await import("../../../src/lib/providers/connectionFollowUps.ts");
const originalFetch = globalThis.fetch;
let networkCalls = 0;
const rows = () =>
  JSON.stringify(
    core.getDbInstance().prepare("SELECT * FROM provider_connections ORDER BY id").all()
  );
const entry = (provider = "openai", name = "personal") => ({
  provider,
  name,
  apiKey: "synthetic-personal-key",
});
async function post(route: typeof api | typeof session, body: Record<string, unknown>) {
  const request = await makeManagementSessionRequest("http://localhost/api/providers/import", {
    method: "POST",
    body,
  });
  const response = await route.POST(request);
  return { status: response.status, body: await response.json() };
}

/** A third connection keeps the write lock while both contender processes call the atomic insert. */
async function openWriteLockHolder(): Promise<{ exec(sql: string): unknown; close(): void }> {
  const databasePath = core.SQLITE_FILE ?? path.join(dataDir, "storage.sqlite");
  if (core.getDbInstance().driver === "node:sqlite") {
    const { DatabaseSync } = await import("node:sqlite");
    const holder = new DatabaseSync(databasePath);
    return { exec: (sql) => holder.exec(sql), close: () => holder.close() };
  }
  const { default: BetterSqlite } = await import("better-sqlite3");
  const holder = new BetterSqlite(databasePath);
  return { exec: (sql) => holder.exec(sql), close: () => holder.close() };
}

test.before(async () => {
  globalThis.fetch = async () => {
    networkCalls++;
    throw new Error("Network forbidden in isolated import tests");
  };
  await settings.updateSettings({ requireLogin: true, cloudEnabled: true });
});
test.after(async () => {
  try {
    assert.equal(await waitForConnectionFollowUps(1000), true);
    assert.equal(networkCalls, 0, "imports must not validate, discover, infer, or sync");
  } finally {
    globalThis.fetch = originalFetch;
    core.resetDbInstance();
    fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5 });
  }
});

test("capabilities require authentication even with login disabled", async () => {
  await settings.updateSettings({ requireLogin: false });
  for (const route of [api, session]) {
    const denied = await route.GET(new Request("http://localhost/api/providers/import"));
    assert.ok([401, 403].includes(denied.status));
    const response = await route.GET(
      await makeManagementSessionRequest("http://localhost/api/providers/import")
    );
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
      version: 1,
      atomicCreateIfProviderAbsent: true,
      validation: false,
    });
  }
  await settings.updateSettings({ requireLogin: true });
});

test("API opt-in requires explicit false validation and boolean flag without writing", async () => {
  const before = rows();
  for (const validateKeys of [undefined, true]) {
    assert.equal(
      (await post(api, { entries: [entry()], createIfProviderAbsent: true, validateKeys })).status,
      400
    );
  }
  for (const flag of ["true", 1, null]) {
    assert.equal(
      (await post(api, { entries: [entry()], createIfProviderAbsent: flag, validateKeys: false }))
        .status,
      400
    );
    assert.equal(
      (
        await post(session, {
          provider: "grok-web",
          entries: [{ name: "personal", credential: "sso=synthetic" }],
          createIfProviderAbsent: flag,
        })
      ).status,
      400
    );
  }
  assert.equal(rows(), before);
});

test("API canonical aliases race within a batch, save inactive unknown and never sync", async () => {
  const alias = getProviderAlias("infomaniak");
  assert.notEqual(alias, "infomaniak");
  const first = { ...entry(alias), baseUrl: "https://api.example.invalid/llm" };
  const result = await post(api, {
    entries: [first, { ...first, provider: "infomaniak", name: "second" }],
    createIfProviderAbsent: true,
    validateKeys: false,
  });
  assert.equal(result.status, 200);
  assert.equal(result.body.success, 1);
  assert.equal(result.body.failed, 1);
  assert.equal(result.body.errors[0].code, "PROVIDER_ALREADY_EXISTS");
  const saved = result.body.created[0];
  assert.equal(saved.provider, "infomaniak");
  assert.equal(saved.name, "personal");
  assert.equal(saved.isActive, false);
  assert.equal(saved.testStatus, "unknown");
  assert.equal(saved.apiKey, undefined);
  assert.equal(saved.createIfProviderAbsent, undefined);
  const stored = await providers.getProviderConnectionById(saved.id);
  assert.equal(stored?.isActive, false);
  assert.equal(stored?.testStatus, "unknown");
  const before = rows();
  const retry = await post(api, {
    entries: [{ ...first, apiKey: "synthetic-different" }],
    createIfProviderAbsent: true,
    validateKeys: false,
  });
  assert.equal(retry.body.errors[0].code, "PROVIDER_ALREADY_EXISTS");
  assert.equal(rows(), before);
});

test("web-session canonical alias imports conflict without touching any stored row", async () => {
  const alias = getProviderAlias("grok-web");
  assert.notEqual(alias, "grok-web");
  const result = await post(session, {
    provider: alias,
    entries: [{ name: "personal-web", credential: "sso=synthetic" }],
    createIfProviderAbsent: true,
  });
  assert.equal(result.status, 200);
  assert.equal(result.body.success, 1);
  const saved = result.body.created[0];
  assert.equal(saved.provider, "grok-web");
  assert.equal(saved.name, "personal-web");
  assert.equal(saved.isActive, false);
  assert.equal(saved.testStatus, "unknown");
  const before = rows();
  for (const credential of ["sso=synthetic", "sso=different"]) {
    const retry = await post(session, {
      provider: "grok-web",
      entries: [{ name: "replacement", credential }],
      createIfProviderAbsent: true,
    });
    assert.equal(retry.body.errors[0].code, "PROVIDER_ALREADY_EXISTS");
    assert.equal(rows(), before);
  }
});

test("DB opt-in rejects every auth/status and credential match without reencrypting or reordering", async () => {
  for (const authType of ["apikey", "cookie", "oauth", "access_token", "none"]) {
    for (const testStatus of ["active", "unknown", "failed", "expired", "banned"]) {
      const provider = `atomic-${authType}-${testStatus}`;
      await providers.createProviderConnection({
        provider,
        authType,
        testStatus,
        isActive: testStatus === "active",
        name: "existing",
        apiKey: "synthetic-existing",
        priority: 7,
        providerSpecificData: { cookie: "synthetic-cookie" },
      });
      const before = rows();
      for (const apiKey of ["synthetic-existing", "synthetic-different"]) {
        await assert.rejects(
          providers.createProviderConnection({
            provider,
            authType: "apikey",
            name: "existing",
            apiKey,
            priority: 1,
            createIfProviderAbsent: true,
          }),
          { code: "PROVIDER_ALREADY_EXISTS" }
        );
        assert.equal(rows(), before);
      }
    }
  }
});

test("same-process concurrent contenders produce exactly one insert", async () => {
  const results = await Promise.allSettled(
    Array.from({ length: 4 }, (_, i) =>
      providers.createProviderConnection({
        provider: "atomic-concurrent",
        authType: "apikey",
        name: `contender-${i}`,
        apiKey: `synthetic-${i}`,
        createIfProviderAbsent: true,
      })
    )
  );
  assert.equal(results.filter((result) => result.status === "fulfilled").length, 1);
  for (const result of results)
    if (result.status === "rejected") assert.equal(result.reason.code, "PROVIDER_ALREADY_EXISTS");
});

test("separate SQLite connections serialize contenders under an immediate transaction", async () => {
  const contenders = ["one", "two"].map((name) => {
    const child = fork(new URL("../../helpers/providerAbsentContender.ts", import.meta.url), [], {
      execArgv: ["--import", "tsx/esm"],
      silent: true,
    });
    // Drain the pipe even though the DB startup logs are not needed by this test.
    child.stdout?.resume();
    let stderr = "";
    child.stderr?.on("data", (data) => {
      stderr = (stderr + String(data)).slice(-8192);
    });
    const {
      promise: ready,
      resolve: resolveReady,
      reject: rejectReady,
    } = Promise.withResolvers<void>();
    const {
      promise: started,
      resolve: resolveStarted,
      reject: rejectStarted,
    } = Promise.withResolvers<void>();
    const {
      promise: outcome,
      resolve,
      reject,
    } = Promise.withResolvers<{ id?: string; code?: string }>();
    let result: { id?: string; code?: string };
    let phase = "startup";
    // A real deadline bounds child-process hangs; fake timers cannot drive another process.
    const timer = setTimeout(() => {
      const error = new Error(`contender ${name} timed out during ${phase}: ${stderr}`);
      rejectReady(error);
      rejectStarted(error);
      reject(error);
      child.kill();
    }, 10_000);
    child.on(
      "message",
      (message: { ready?: boolean; started?: boolean; id?: string; code?: string }) => {
        if (message.ready) {
          phase = "contention";
          resolveReady();
        } else if (message.started) {
          phase = "waiting for the write lock";
          resolveStarted();
        } else {
          result = message;
          phase = "exit";
        }
      }
    );
    child.on("error", (error) => {
      rejectReady(error);
      rejectStarted(error);
      reject(error);
    });
    child.on("exit", (code) => {
      clearTimeout(timer);
      if (code === 0 && result) resolve(result);
      else {
        const error = new Error(`contender failed: ${stderr}`);
        rejectReady(error);
        rejectStarted(error);
        reject(error);
      }
    });
    return { child, name, ready, started, outcome, timer };
  });
  let lockHolder: { exec(sql: string): unknown; close(): void } | null = null;
  try {
    await Promise.all(contenders.map((c) => c.ready));
    lockHolder = await openWriteLockHolder();
    lockHolder.exec("BEGIN IMMEDIATE");
    for (const contender of contenders) contender.child.send(contender.name);
    await Promise.all(contenders.map((c) => c.started));
    // Both contenders are now calling createProviderConnection while the parent holds the write
    // lock. Keep holding it briefly so both reach the SQLite lock before it is released; without
    // db.immediate both can read the absence snapshot and then insert, or fail with SQLITE_BUSY.
    await new Promise((resolve) => setTimeout(resolve, 300));
    lockHolder.exec("ROLLBACK");
    lockHolder.close();
    lockHolder = null;
    const results = await Promise.all(contenders.map((c) => c.outcome));
    assert.equal(results.filter((r) => r.id).length, 1);
    assert.equal(results.filter((r) => r.code === "PROVIDER_ALREADY_EXISTS").length, 1);
  } finally {
    if (lockHolder) {
      try {
        lockHolder.exec("ROLLBACK");
      } catch {
        // Best-effort rollback before closing the lock holder.
      }
      lockHolder.close();
    }
    for (const contender of contenders) {
      clearTimeout(contender.timer);
      if (contender.child.exitCode === null) contender.child.kill();
    }
  }
});

test("legacy stored aliases block canonical direct callers without changing stored bytes", async () => {
  await providers.createProviderConnection({
    provider: "moonshot",
    authType: "oauth",
    name: "legacy alias",
    apiKey: "synthetic-alias",
    isActive: false,
  });
  const before = rows();
  for (const provider of ["kimi", "moonshot"]) {
    await assert.rejects(
      providers.createProviderConnection({
        provider,
        authType: "apikey",
        name: "new",
        apiKey: "synthetic-new",
        createIfProviderAbsent: true,
      }),
      { code: "PROVIDER_ALREADY_EXISTS" }
    );
    assert.equal(rows(), before);
  }
});

test("direct opt-in callers store canonical provider ids", async () => {
  const alias = getProviderAlias("deepseek-web");
  assert.notEqual(alias, "deepseek-web");
  const saved = await providers.createProviderConnection({
    provider: alias,
    authType: "cookie",
    name: "direct alias",
    apiKey: "synthetic-direct",
    createIfProviderAbsent: true,
  });
  assert.equal(saved?.provider, "deepseek-web");
  assert.equal((await providers.getProviderConnectionById(saved!.id))?.provider, "deepseek-web");
});

test("legacy routes preserve alias storage with omitted and false switches", async () => {
  await settings.updateSettings({ cloudEnabled: false });
  try {
    for (const createIfProviderAbsent of [undefined, false]) {
      const result = await post(api, {
        entries: [
          {
            ...entry("imk", `legacy-${String(createIfProviderAbsent)}`),
            apiKey: `synthetic-legacy-${String(createIfProviderAbsent)}`,
            baseUrl: "https://api.example.invalid/llm",
          },
        ],
        validateKeys: false,
        createIfProviderAbsent,
      });
      assert.equal(result.body.success, 1);
      assert.equal(result.body.created[0].provider, "imk");
      assert.equal(result.body.created[0].isActive, true);
      const web = await post(session, {
        provider: getProviderAlias("grok-web"),
        entries: [
          {
            name: `legacy-web-${String(createIfProviderAbsent)}`,
            credential: `sso=synthetic-${String(createIfProviderAbsent)}`,
          },
        ],
        createIfProviderAbsent,
      });
      assert.equal(web.body.success, 1);
      assert.equal(web.body.created[0].provider, getProviderAlias("grok-web"));
      assert.equal(web.body.created[0].isActive, true);
    }
  } finally {
    await settings.updateSettings({ cloudEnabled: true });
  }
});

test("legacy DB upsert remains active and omitted or false mode preserves replacement", async () => {
  const first = await providers.createProviderConnection({
    provider: "atomic-legacy",
    authType: "apikey",
    name: "legacy",
    apiKey: "synthetic-legacy",
  });
  const second = await providers.createProviderConnection({
    provider: "atomic-legacy",
    authType: "apikey",
    name: "renamed",
    apiKey: "synthetic-legacy",
    createIfProviderAbsent: false,
  });
  assert.equal(second?.id, first?.id);
  assert.equal(second?.name, "renamed");
  assert.equal(second?.isActive, true);
  assert.equal("createIfProviderAbsent" in second!, false);
  await assert.rejects(
    providers.createProviderConnection({
      provider: "atomic-invalid",
      createIfProviderAbsent: "true",
    }),
    /must be a boolean/
  );
});
