import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";

import { installFakeAgy } from "./agy-acp-fake.ts";

const fake = installFakeAgy();
const root = dirname(fake.path);
const script = join(root, "agy.mjs");
const first = "http://first.invalid:8080";
const second = "https://second.invalid:443";
const account = (id: string) => ({
  id,
  provider: "agy-acp",
  providerSpecificData: { agyHome: id, agyStorage: "file" },
});
const a = account("aaaaaaaa");
const b = account("bbbbbbbb");

// The child checks its own route without writing proxy values to stdout or a log.
const { default: sharp } = await import("sharp");
const png = await sharp({ create: { width: 2, height: 2, channels: 3, background: "red" } })
  .png()
  .toBuffer();
const checkRoute = `
import { basename } from "node:path";
import { writeFileSync } from "node:fs";
const command = process.argv[2];
const expected = basename(process.env.HOME) === "aaaaaaaa" ? ${JSON.stringify(first)} : ${JSON.stringify(second)};
for (const name of ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "http_proxy", "https_proxy", "all_proxy"]) {
  const url = process.env[name];
  if (command === "acp" && expected === ${JSON.stringify(first)}
    ? !url?.endsWith("@first.invalid:8080")
    : url !== expected) process.exit(40);
}
if (command === "--version") writeFileSync(1, "agy 1.5.30");
else if (command === "models") writeFileSync(1, "gemini-3.8-flash\\tFlash");
else if (command === "usage") writeFileSync(1, JSON.stringify({ command: { data: { groups: [{
  name: "Gemini Models", buckets: [{ id: "gemini-weekly", window: "weekly", remaining_fraction: 0.9 }]
}] } } }));
else if (command === "-p") writeFileSync("out.png", Buffer.from(${JSON.stringify(png.toString("base64"))}, "base64"));
if (command !== "acp") process.exit(0);
`;
writeFileSync(script, checkRoute + readFileSync(script, "utf8"), "utf8");
const fixtureEnv = {
  DATA_DIR: root,
  AGY_CLI_ACCOUNTS_DIR: join(root, "homes"),
  AGY_PATH: fake.path,
  OMNIROUTE_AGY_AUTOINSTALL: "0",
};
const saved = Object.keys(fixtureEnv).map((key) => [key, process.env[key]] as const);
Object.assign(process.env, fixtureEnv);
const { connectionProxyTestOverride } =
  await import("../../open-sse/services/connectionProxyFetch.ts");
const { connectionProxyEnv, executeViaAgyCli } =
  await import("../../open-sse/executors/agyCliExecutor.ts");
const { agyProcessKeys, shutdownAgyPool } = await import("../../open-sse/services/agyCliAcp.ts");
const { readAgyCliModels } = await import("../../open-sse/services/agyCliModels.ts");
const { getAgyCliUsage } = await import("../../open-sse/services/usage/agyCli.ts");
const { testAgyAcpConnection } =
  await import("../../src/app/api/providers/[id]/test/agyAcpHealth.ts");
const { handleAgyCliImageGeneration } =
  await import("../../open-sse/handlers/imageGeneration/providers/agyCliImage.ts");
const { runWithDirectFetchContext, runWithoutProxyContext, runWithProxyContext } =
  await import("../../open-sse/utils/proxyFetch.ts");

test.afterEach(() => {
  connectionProxyTestOverride.resolveProxyForConnection = null;
});
test.after(async () => {
  await shutdownAgyPool();
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  resetDbInstance();
  for (const [key, value] of saved) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  fake.cleanup();
});

test("the pinned attempt wins without advancing the connection pool, even on direct", async () => {
  let lookups = 0;
  connectionProxyTestOverride.resolveProxyForConnection = async () => {
    lookups++;
    return { proxy: first };
  };
  const [pinned, direct] = await Promise.all([
    runWithProxyContext(second, () => connectionProxyEnv(a.id), { noFastFail: true }),
    runWithDirectFetchContext(() => connectionProxyEnv(b.id)),
  ]);
  assert.equal(lookups, 0);
  assert.equal(pinned.https_proxy, second);
  for (const key of [
    "HTTP_PROXY",
    "HTTPS_PROXY",
    "ALL_PROXY",
    "http_proxy",
    "https_proxy",
    "all_proxy",
  ]) {
    assert.equal(direct[key], "");
  }
  connectionProxyTestOverride.resolveProxyForConnection = async () => ({
    proxy: null,
    directBy: "connection-disabled",
  });
  assert.deepEqual(await connectionProxyEnv(a.id), direct);
});

test("a resolved unassigned ACP attempt does not rotate again or inherit another account's route", async () => {
  const lookups: string[] = [];
  connectionProxyTestOverride.resolveProxyForConnection = async (id) => {
    lookups.push(id);
    return { proxy: second };
  };
  await runWithDirectFetchContext(async () => {
    await runWithoutProxyContext(async () => {
      assert.deepEqual(await connectionProxyEnv(a.id), {});
      const independent = await connectionProxyEnv(b.id, undefined, "account");
      assert.equal(independent.HTTPS_PROXY, second);
    });
    assert.equal((await connectionProxyEnv(a.id)).HTTPS_PROXY, "");
  });
  assert.deepEqual(lookups, [b.id]);
});

test("only the selected account's proxy reaches usage, discovery, health and images", async () => {
  const lookups: string[] = [];
  connectionProxyTestOverride.resolveProxyForConnection = async (id) => {
    lookups.push(id);
    return { proxy: id === a.id ? first : second };
  };
  const before = process.env.HTTPS_PROXY;
  const [usage, catalog, health, image] = await runWithDirectFetchContext(() =>
    Promise.all([
      getAgyCliUsage({ ...a, id: undefined, connectionId: a.id }),
      readAgyCliModels({ ...b, connectionId: b.id }),
      testAgyAcpConnection(b, { proxyDecision: { proxy: second } }),
      handleAgyCliImageGeneration({
        provider: "agy-acp",
        model: "gemini-3.1-flash-image",
        body: { prompt: "a red square", n: 2 },
        peerLocality: "loopback",
        credentials: { connectionId: a.id, providerSpecificData: a.providerSpecificData },
      }),
    ])
  );
  assert.ok(usage.quotas.gemini_weekly);
  assert.equal(catalog.models[0]?.id, "gemini-3.8-flash");
  assert.equal(health?.valid, true);
  assert.equal(image.success, true);
  assert.deepEqual(lookups.sort(), [a.id, a.id, b.id]);
  assert.ok(before === process.env.HTTPS_PROXY);
});

test("a background refresh reads a CLI-owned connection and retains its clock on failure", async (t) => {
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  const quota = await import("../../src/domain/quotaCache.ts");
  const row = await createProviderConnection({
    provider: a.provider,
    authType: "none",
    isActive: true,
    name: "Background fixture",
    providerSpecificData: a.providerSpecificData,
  });
  const id = String(row.id);
  const original = Date.now() - 360_000;
  quota.setQuotaCache(
    id,
    a.provider,
    { gemini_weekly: { remainingPercentage: 25 } },
    {},
    {
      readStartedAt: original,
    }
  );
  const lookups: string[] = [];
  let unavailable = true;
  connectionProxyTestOverride.resolveProxyForConnection = async (key) => {
    lookups.push(key);
    if (unavailable) throw new Error("offline");
    return { proxy: first };
  };
  const timer = t.mock.method(globalThis, "setInterval");
  try {
    quota.startBackgroundRefresh();
    const tick = timer.mock.calls[0].arguments[0];
    quota.stopBackgroundRefresh();
    assert.equal(typeof tick, "function");
    await tick();
    assert.equal(quota.getQuotaCache(id)?.fetchedAt, original);
    unavailable = false;
    await tick();
    assert.deepEqual(lookups, [id, id]);
    assert.equal(quota.getQuotaCache(id)?.quotas.gemini_weekly.remainingPercentage, 90);
    assert.ok((quota.getQuotaCache(id)?.fetchedAt ?? 0) > original);
  } finally {
    quota.stopBackgroundRefresh();
    quota.__clearForTests();
  }
});

test("a changed proxy credential cannot reuse a warm chat worker or appear in its key", async () => {
  let password = "fixture-one";
  connectionProxyTestOverride.resolveProxyForConnection = async () => ({
    proxy: { host: "first.invalid", port: 8080, type: "http", username: "fixture", password },
  });
  const turn = () =>
    executeViaAgyCli({
      model: "gemini-3.8-flash",
      provider: a.provider,
      credentials: { connectionId: a.id, providerSpecificData: a.providerSpecificData },
      body: { request: { cwd: root, contents: [{ role: "user", parts: [{ text: "hi" }] }] } },
      stream: false,
      conversationId: "same-conversation",
    });
  try {
    assert.equal((await turn()).response.status, 200);
    const [key] = agyProcessKeys();
    assert.match(key, /^[0-9a-f]{64}$/);
    password = "fixture-two";
    assert.equal((await turn()).response.status, 200);
    assert.ok(agyProcessKeys().some((other) => other !== key));
  } finally {
    await shutdownAgyPool();
  }
});

test("a new route on the same home bypasses the old usage backoff and catalog", async () => {
  let proxy = first;
  connectionProxyTestOverride.resolveProxyForConnection = async () => ({ proxy });
  const run = async ({ args, env }: { args: string[]; env?: NodeJS.ProcessEnv }) => {
    if (args[0] === "--version") return "1.5.30";
    if (args[0] === "models") return env?.HTTPS_PROXY === first ? "before\tBefore" : "after\tAfter";
    if (env?.HTTPS_PROXY === first) throw new Error("unavailable");
    return JSON.stringify({ _meta: { plan: "new route" } });
  };
  const opts = { ...a, connectionId: a.id, run, binary: fake.path };
  assert.match((await getAgyCliUsage(a, opts)).message ?? "", /unavailable/);
  assert.equal((await readAgyCliModels(opts)).models[0]?.id, "before");
  proxy = second;
  assert.equal((await getAgyCliUsage(a, opts)).reportedPlan, "new route");
  assert.equal((await readAgyCliModels(opts)).models[0]?.id, "after");
});

test("an inactive account proxy never falls back to a direct child", async () => {
  const proxies = await import("../../src/lib/db/proxies.ts");
  const proxy = await proxies.createProxy({
    name: "offline",
    type: "http",
    host: "127.0.0.1",
    port: 9137,
  });
  assert.ok(proxy);
  await proxies.updateProxy(proxy.id, { status: "inactive" });
  await proxies.assignProxyToScope("account", "inactive", proxy.id);
  await assert.rejects(connectionProxyEnv("inactive"), /assigned proxy is unavailable/i);
});

test("a dead ACP account pool blocks a healthy provider proxy", async (t) => {
  const { createProviderConnection, updateProviderConnection } =
    await import("../../src/lib/db/providers.ts");
  const { createProxy, createProxyAndAssign, addProxyToScopePool, assignProxyToScope } =
    await import("../../src/lib/db/proxies.ts");
  const provider = "agy-acp";
  const row = await createProviderConnection({ provider, authType: "none", name: "Pinned" });
  const id = String(row.id);
  await createProxyAndAssign(
    { name: "Provider", type: "http", host: "first.invalid", port: 8080 },
    { scope: "provider", scopeId: provider }
  );
  t.after(async () => {
    await assignProxyToScope("provider", provider, null);
  });
  assert.equal((await connectionProxyEnv(id)).HTTPS_PROXY, first);
  await createProxyAndAssign(
    { name: "Offline", type: "http", host: "offline.invalid", port: 8080, status: "inactive" },
    { scope: "account", scopeId: id }
  );
  await assert.rejects(connectionProxyEnv(id), /assigned proxy is unavailable/i);
  await updateProviderConnection(id, { proxyEnabled: false });
  assert.equal((await connectionProxyEnv(id)).HTTPS_PROXY, "");
  await updateProviderConnection(id, { proxyEnabled: true });
  const sibling = await createProxy({
    name: "Sibling",
    type: "https",
    host: "second.invalid",
    port: 443,
  });
  assert.ok(sibling);
  await addProxyToScopePool("account", id, sibling.id);
  assert.equal((await connectionProxyEnv(id)).HTTPS_PROXY, second);
});

test("both ACP reconnect paths look up the existing account before probing its tier", async () => {
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  const { persistAgyAcpConnection, persistAgyAcpOAuthConnection } =
    await import("../../src/lib/oauth/utils/agyAcpAccounts.ts");
  const { newHome, writeAccountToken } = await import("../../open-sse/services/agyCliPlatform.ts");
  const email = "reconnect@example.test";
  const row = await createProviderConnection({ provider: "agy-acp", authType: "none", email });
  const lookups: string[] = [];
  connectionProxyTestOverride.resolveProxyForConnection = async (id) => {
    lookups.push(id);
    throw new Error("unavailable");
  };
  const { id: homeId, home } = newHome();
  writeAccountToken(home, {});
  const cli = await persistAgyAcpConnection({ email, homeId });
  const oauth = await persistAgyAcpOAuthConnection({ binary: fake.path, tokenData: { email } });
  assert.equal(cli.id, row.id);
  assert.equal(oauth.id, row.id);
  assert.deepEqual(lookups, [row.id, row.id]);
});

test("a malformed assignment or failed lookup blocks commands without exposing the proxy", async () => {
  let calls = 0;
  const run = async () => {
    calls++;
    return "unexpected";
  };
  for (const proxy of [
    { host: "" },
    { type: "deno", host: "relay.invalid" },
    "bad-scheme://fixture.invalid",
  ]) {
    connectionProxyTestOverride.resolveProxyForConnection = async () => ({ proxy });
    await assert.rejects(connectionProxyEnv(a.id), /assigned proxy is unavailable/i);
  }
  connectionProxyTestOverride.resolveProxyForConnection = async () => {
    throw new Error("private fixture detail");
  };
  const usage = await getAgyCliUsage(a, { run });
  const catalog = await readAgyCliModels({ ...a, connectionId: a.id, run });
  const health = await testAgyAcpConnection(a);
  assert.equal(calls, 0);
  assert.match(usage.message ?? "", /assigned proxy is unavailable/i);
  assert.match(catalog.failure ?? "", /assigned proxy is unavailable/i);
  assert.equal(health?.skipped, true);
  assert.notEqual(health?.diagnosis.code, "agy_acp_cli_signed_out");
  assert.doesNotMatch(JSON.stringify([usage, catalog, health]), /private fixture detail/);
});
