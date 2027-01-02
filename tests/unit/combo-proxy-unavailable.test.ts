// A proxy set on a combo carries every request of the providers that combo uses. When that proxy is
// unavailable, the same requests are refused: the guard follows the rule that picks the proxy.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-combo-proxy-down-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-secret";

const core = await import("../../src/lib/db/core.ts");
const proxiesDb = await import("../../src/lib/db/proxies.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const { safeResolveProxy } = await import("../../src/sse/handlers/chatHelpers.ts");
const { resolveProxyForCredentials } = await import("../../src/sse/services/tokenRefresh.ts");

const UNAVAILABLE = { code: "PROXY_ASSIGNED_UNAVAILABLE" };
const DIRECT = { proxy: null, level: "direct", levelId: null };

type Setup = { provider?: string; models?: string[]; status?: string; assign?: boolean };

/** One connection and one combo with its own proxy, assigned by combo id as the dashboard does. */
async function setup({ provider = "openai", models, status = "inactive", assign = true }: Setup) {
  const connection = await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    apiKey: "test-key",
    name: `${provider}-account`,
  });
  const combo = await combosDb.createCombo({
    name: "my-combo",
    strategy: "priority",
    models: models ?? ["openai/gpt-4"],
  });
  const proxy = await proxiesDb.createProxy({
    name: "combo proxy",
    type: "http",
    host: "10.20.30.40",
    port: 8888,
  });
  await proxiesDb.updateProxy(proxy!.id, { status });
  if (assign) await proxiesDb.assignProxyToScope("combo", String(combo.id), proxy!.id);
  return String((connection as { id: string }).id);
}

// Emptying the tables keeps one database for the file: a new one runs every migration again.
function resetData() {
  const db = core.getDbInstance();
  for (const table of ["proxy_assignments", "proxy_registry", "combos", "provider_connections"]) {
    db.prepare(`DELETE FROM ${table}`).run();
  }
}

test.beforeEach(resetData);

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("an available combo proxy carries requests in and out of the combo", async () => {
  const id = await setup({ status: "active" });
  for (const comboName of ["my-combo", undefined]) {
    const resolved = await safeResolveProxy(id, undefined, "openai", comboName);
    assert.equal((resolved?.proxy as { host?: string } | null)?.host, "10.20.30.40");
  }
});

test("an unavailable combo proxy refuses requests in and out of the combo", async () => {
  const id = await setup({});
  await assert.rejects(safeResolveProxy(id, undefined, "openai", "my-combo"), UNAVAILABLE);
  await assert.rejects(safeResolveProxy(id, undefined, "openai"), UNAVAILABLE);
});

test("the callers that know only the connection refuse too", async () => {
  const id = await setup({});
  await assert.rejects(settingsDb.resolveAssignedConnectionProxy(id), /proxy is unavailable/);
  await assert.rejects(resolveProxyForCredentials("openai", { connectionId: id }), UNAVAILABLE);
});

test("explicitly scoped image proxy resolution refuses another covering combo's dead proxy", async () => {
  const id = await setup({});
  const [unavailable] = (await combosDb.getCombos()) as Array<{ id: string }>;
  const other = await combosDb.createCombo({
    name: "other-image-combo",
    strategy: "priority",
    models: ["openai/gpt-4"],
  });

  // Provider-wide assignments carry requests inside and outside their defining combo.
  await assert.rejects(settingsDb.resolveAssignedConnectionProxy(id), /proxy is unavailable/);
  await assert.rejects(
    settingsDb.resolveAssignedConnectionProxy(id, undefined, unavailable.id),
    /proxy pool is unavailable/
  );
  await assert.rejects(
    settingsDb.resolveAssignedConnectionProxy(id, undefined, String(other.id)),
    /proxy (pool )?is unavailable/
  );
  await assert.rejects(
    settingsDb.resolveAssignedConnectionProxy(id, undefined, null),
    /proxy (pool )?is unavailable/
  );
});

test("the rule covers every account of the provider, and combos that are turned off", async () => {
  for (const status of ["active", "inactive"]) {
    resetData();
    const id = await setup({ status });
    const [combo] = (await combosDb.getCombos()) as Array<{ id: string }>;
    await combosDb.updateCombo(combo.id, {
      isActive: false,
      models: [{ model: "openai/gpt-4", connectionId: id }],
    });
    const other = await providersDb.createProviderConnection({
      provider: "openai",
      authType: "apikey",
      apiKey: "other-key",
      name: "account outside the combo",
    });
    const resolve = () => safeResolveProxy(String(other?.id), undefined, "openai");
    if (status === "inactive") await assert.rejects(resolve(), UNAVAILABLE);
    else assert.equal(((await resolve())?.proxy as { host?: string })?.host, "10.20.30.40");
  }
});

test("a combo model that uses the provider alias counts", async () => {
  const id = await setup({ provider: "codex", models: ["cx/gpt-5"] });
  await assert.rejects(safeResolveProxy(id, undefined, "codex"), UNAVAILABLE);
});

test("PROXY_FAIL_OPEN still allows the direct route", async (t) => {
  const saved = process.env.PROXY_FAIL_OPEN;
  process.env.PROXY_FAIL_OPEN = "true";
  t.after(() => {
    if (saved === undefined) delete process.env.PROXY_FAIL_OPEN;
    else process.env.PROXY_FAIL_OPEN = saved;
  });
  const id = await setup({});
  assert.equal(await safeResolveProxy(id, undefined, "openai", "my-combo"), null);
});

test("the direct route stays for whoever the combo proxy never carried", async (t) => {
  await t.test("a combo that uses other providers", async () => {
    const id = await setup({ models: ["anthropic/claude-sonnet-5"] });
    assert.deepEqual(await safeResolveProxy(id, undefined, "openai"), DIRECT);
  });

  await t.test("a combo without a proxy", async () => {
    resetData();
    const id = await setup({ assign: false });
    assert.deepEqual(await safeResolveProxy(id, undefined, "openai"), DIRECT);
  });
});

test("a connection with the proxy turned off keeps the direct route", async () => {
  const id = await setup({});
  await providersDb.updateProviderConnection(id, { proxyEnabled: false });
  assert.equal((await safeResolveProxy(id, undefined, "openai", "my-combo"))?.proxy, null);
});

test("a malformed combo record does not turn the guard off for the others", async () => {
  const id = await setup({});
  core
    .getDbInstance()
    .prepare("INSERT INTO combos (id, name, data, created_at, updated_at) VALUES (?, ?, ?, ?, ?)")
    .run("0-broken", "broken", "{", "2026-01-01", "2026-01-01");
  await assert.rejects(safeResolveProxy(id, undefined, "openai"), UNAVAILABLE);
});
