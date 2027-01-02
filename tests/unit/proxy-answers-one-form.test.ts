import test from "node:test";
import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";

import { getDbInstance, resetDbInstance } from "../../src/lib/db/core.ts";
import { assignProxyToScope, createProxy } from "../../src/lib/db/proxies.ts";
import { createProviderConnection } from "../../src/lib/db/providers.ts";
import { resolveProxyForConnection } from "../../src/lib/db/settings.ts";
import { clearProxyLogs, logProxyEvent } from "../../src/lib/proxyLogger.ts";
import { redactProxyUrl, redactProxyValue } from "../../src/shared/utils/proxySecrets.ts";
import { POST } from "../../src/app/api/proxy-fallback/test/route.ts";
import { GET as getAssignments } from "../../src/app/api/settings/proxies/assignments/route.ts";
import { GET as getManagedAssignments } from "../../src/app/api/v1/management/proxies/assignments/route.ts";
import { GET as getProxyLogs } from "../../src/app/api/usage/proxy-logs/route.ts";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

const TARGET = "http://api.example.com/v1/models";
const USER = "sample-user";
const PASSWORD = "sample-pass";
const PROXY_ENV = ["HTTP_PROXY", "http_proxy", "ALL_PROXY", "all_proxy", "NO_PROXY", "no_proxy"];
const savedEnv = new Map(PROXY_ENV.map((name) => [name, process.env[name]]));

type TestResponse = {
  results: Array<{ proxyUrl: string; ok: boolean; latencyMs: number | null }>;
  summary: { total: number; working: number; failed: number };
};

let server: Server;
let port = 0;
let seenAuth: Array<string | undefined> = [];

async function runTest(body: Record<string, unknown> = {}) {
  const response = await POST(
    await makeManagementSessionRequest("http://localhost/api/proxy-fallback/test", {
      method: "POST",
      body: { targetUrl: TARGET, ...body },
    })
  );
  const text = await response.text();
  assert.equal(response.status, 200, text);
  return { text, data: JSON.parse(text) as TestResponse };
}

test.before(async () => {
  // A local proxy: it answers every tunnel request and keeps the sign-in it received.
  server = createServer();
  server.on("connect", (request, socket) => {
    seenAuth.push(request.headers["proxy-authorization"]);
    socket.end("HTTP/1.1 502 Bad Gateway\r\n\r\n");
  });
  server.on("request", (request, response) => {
    seenAuth.push(request.headers["proxy-authorization"]);
    response.end();
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  port = (server.address() as AddressInfo).port;
});

test.beforeEach(() => {
  for (const name of PROXY_ENV) delete process.env[name];
  getDbInstance().exec("DELETE FROM proxy_assignments; DELETE FROM proxy_registry;");
  seenAuth = [];
});

test.after(async () => {
  for (const [name, value] of savedEnv) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
  resetDbInstance();
  await new Promise<void>((resolve) => {
    server.close(() => resolve());
    server.closeAllConnections();
  });
});

test("a saved proxy is tested with its sign-in and shown without it", async () => {
  await createProxy({
    name: "saved",
    type: "http",
    host: "127.0.0.1",
    port,
    username: USER,
    password: PASSWORD,
  });

  const { text, data } = await runTest();

  assert.deepEqual(
    data.results.map((result) => result.proxyUrl),
    [`http://***:***@127.0.0.1:${port}`]
  );
  assert.equal(text.includes(PASSWORD), false);
  assert.equal(text.includes(USER), false);
  assert.equal(data.summary.total, 1);
  assert.deepEqual(seenAuth, [`Basic ${Buffer.from(`${USER}:${PASSWORD}`).toString("base64")}`]);
});

test("a proxy from the environment is shown without its sign-in", async () => {
  process.env.HTTP_PROXY = `http://${USER}:${PASSWORD}@127.0.0.1:${port}`;

  const { text, data } = await runTest();

  assert.equal(data.results.length, 1);
  assert.match(data.results[0].proxyUrl, /^http:\/\/\*\*\*:\*\*\*@127\.0\.0\.1:\d+\/?$/);
  assert.equal(text.includes(PASSWORD), false);
  assert.equal(text.includes(USER), false);
});

test("a saved proxy whose address is not a valid URL is shown without its sign-in", async () => {
  await createProxy({
    name: "unbracketed",
    type: "http",
    host: "2001:db8::1",
    port,
    username: USER,
    password: PASSWORD,
  });

  const { text, data } = await runTest();

  assert.equal(data.results.length, 1);
  assert.equal(data.results[0].ok, false);
  assert.equal(text.includes(PASSWORD), false);
  assert.equal(text.includes(USER), false);
});

test("a proxy without a sign-in keeps its address as it is", async () => {
  await createProxy({ name: "open", type: "http", host: "127.0.0.1", port });

  const { data } = await runTest();

  assert.deepEqual(
    data.results.map((result) => result.proxyUrl),
    [`http://127.0.0.1:${port}`]
  );
});

const RESOLVE_ROUTES = [
  ["settings", getAssignments, "settings/proxies/assignments?resolveConnectionId="],
  ["management", getManagedAssignments, "v1/management/proxies/assignments?resolve_connection_id="],
] as const;

for (const [name, GET, route] of RESOLVE_ROUTES) {
  test(`the ${name} assignments route shows the proxy of an account without its sign-in`, async () => {
    const connection = await createProviderConnection({
      provider: "openai",
      authType: "apikey",
      name: `${name} account`,
      apiKey: "sk-sample",
    });
    const proxy = await createProxy({
      name: "assigned",
      type: "http",
      host: "127.0.0.1",
      port,
      username: USER,
      password: PASSWORD,
    });
    await assignProxyToScope("account", connection.id, proxy.id);

    const response = await GET(
      await makeManagementSessionRequest(`http://localhost/api/${route}${connection.id}`)
    );
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.level, "account");
    assert.equal(body.proxy.host, "127.0.0.1");
    assert.equal(body.proxy.username, "***");
    assert.equal(body.proxy.password, "***");
    // The answer is a copy: requests of the account keep signing in.
    const used = await resolveProxyForConnection(connection.id);
    assert.equal(used.proxy.username, USER);
    assert.equal(used.proxy.password, PASSWORD);
  });
}

test("a proxy log row stores only the type, address and name of the proxy", async () => {
  clearProxyLogs();
  const proxy = {
    id: "proxy-1",
    type: "vercel",
    host: "relay.example",
    port: 443,
    name: "logged",
    username: USER,
    password: PASSWORD,
    relayAuth: "sample-relay",
  };
  logProxyEvent({ proxy, provider: "openai", level: "account" });

  const response = await getProxyLogs(new Request("http://localhost/api/usage/proxy-logs"));
  const rows = await response.json();
  clearProxyLogs();

  assert.equal(rows.length, 1);
  assert.deepEqual(rows[0].proxy, {
    type: "vercel",
    host: "relay.example",
    port: 443,
    name: "logged",
  });
});

test("redactProxyValue hides every credential of a proxy object", () => {
  const proxy = { type: "vercel", host: "relay.example", relayAuth: "sample-relay", username: "" };
  assert.deepEqual(redactProxyValue(proxy), { ...proxy, relayAuth: "***" });
  assert.equal(proxy.relayAuth, "sample-relay");
  assert.equal(redactProxyValue("http://user:pass@host:1"), "http://***:***@host:1");
  assert.equal(redactProxyValue(null), null);
});

test("redactProxyUrl hides only the sign-in part of an address", () => {
  const cases: Array<[string, string]> = [
    ["http://user:pass@host.example:8080", "http://***:***@host.example:8080"],
    ["socks5://user@host.example:1080", "socks5://***@host.example:1080"],
    ["http://:pass@host.example:8080", "http://:***@host.example:8080"],
    ["http://user::pass@host.example:8080", "http://***:***@host.example:8080"],
    ["user:pass@host.example:8080", "***:***@host.example:8080"],
    ["http://us@er:p@ss/word@host.example:8080", "http://***:***@host.example:8080"],
    ["http://user:pass@2001:db8::1:8080", "http://***:***@2001:db8::1:8080"],
    ["user:x://pass@host.example:8080", "***:***@host.example:8080"],
    ["user:pass@http://host.example:8080", "***:***@http://host.example:8080"],
    ["http://host.example:8080", "http://host.example:8080"],
    ["host.example:8080", "host.example:8080"],
    ["unknown", "unknown"],
    ["", ""],
  ];
  for (const [address, shown] of cases) assert.equal(redactProxyUrl(address), shown);
});
