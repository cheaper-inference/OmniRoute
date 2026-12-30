import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { getGlobalDispatcher, MockAgent, setGlobalDispatcher } from "undici";
import {
  clearDispatcherCache,
  createProxyDispatcher,
  proxyConfigToUrl,
} from "../../open-sse/utils/proxyDispatcher.ts";
import { POST as single } from "../../src/app/api/settings/proxy/test/route.ts";
import { POST as batch } from "../../src/app/api/settings/proxies/auto-test/route.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { createProxy, getProxyById, getProxyRegistryGeneration } from "../../src/lib/db/proxies.ts";
import { resolveProbeTarget } from "../../src/lib/proxyHealth/probeTarget.ts";

const echo = "https://api64.ipify.org";
const echoPath = "/?format=json";
const echoEnv = "OMNIROUTE_PROXY_ECHO_URL";
const originalEcho = process.env[echoEnv];
const originalDispatcher = getGlobalDispatcher();
const ip = "2001:4860:4860::8888";
const health = new URL(resolveProbeTarget());

function request(body: unknown) {
  return new Request("http://localhost/api/settings/proxy/test", {
    method: "POST",
    body: JSON.stringify(body),
    headers: { "content-type": "application/json" },
  });
}

function network(t: TestContext, proxy?: { type: string; host: string; port: number }) {
  const agent = new MockAgent();
  agent.disableNetConnect();
  if (proxy) {
    const dispatcher = createProxyDispatcher(proxyConfigToUrl(proxy)!);
    t.mock.method(dispatcher, "dispatch", agent.dispatch.bind(agent));
  } else {
    setGlobalDispatcher(agent);
  }
  t.after(async () => {
    setGlobalDispatcher(originalDispatcher);
    await agent.close();
  });
  return agent;
}

function enableStatusWrites(t: TestContext) {
  const setting = process.env.PROXY_HEALTH_AUTO_DEACTIVATE;
  process.env.PROXY_HEALTH_AUTO_DEACTIVATE = "true";
  t.after(() => {
    if (setting === undefined) delete process.env.PROXY_HEALTH_AUTO_DEACTIVATE;
    else process.env.PROXY_HEALTH_AUTO_DEACTIVATE = setting;
  });
}

test.beforeEach(() => {
  delete process.env[echoEnv];
});
test.afterEach(() => {
  if (originalEcho === undefined) delete process.env[echoEnv];
  else process.env[echoEnv] = originalEcho;
});

test.after(() => {
  clearDispatcherCache();
  resetDbInstance();
});

for (const type of ["http", "https", "socks5"]) {
  test(
    type + " stays reachable in Test All when the location service is unavailable",
    async (t) => {
      process.env[echoEnv] = "https://echo.example/ip";
      const proxy = { type, host: type + "-reachable.example", port: 8080 };
      const saved = await createProxy({ ...proxy, name: "Reachable " + type });
      assert.ok(saved);
      const agent = network(t, proxy);
      agent
        .get(health.origin)
        .intercept({ method: "HEAD", path: health.pathname + health.search })
        .reply(200);
      agent.get("https://echo.example").intercept({ path: "/ip" }).reply(503);
      const all = await (await batch(request({ ids: [saved.id], autoRemove: true }))).json();
      assert.equal(all.results[0].alive, true);
      assert.ok(!all.results[0].publicIp && !all.results[0].country);
      assert.equal(all.inconclusive, 0);
      assert.equal(all.dead, 0);
      assert.equal(all.removed, 0);
      assert.ok(await getProxyById(saved.id));
      agent.assertNoPendingInterceptors();
    }
  );

  test(type + " shows one observed exit from the selected dispatcher", async (t) => {
    const proxy = { type, host: "proxy.example", port: 8080 };
    const agent = network(t, proxy);
    agent.get(echo).intercept({ path: echoPath }).reply(200, { ip });
    const response = await single(request({ proxy }));
    const body = await response.json();
    assert.equal(body.success, true);
    assert.equal(body.publicIp, ip);
    assert.equal(body.country, undefined);
    assert.equal(new Date(body.observedAt).toISOString(), body.observedAt);
    agent.assertNoPendingInterceptors();
  });
}

for (const type of ["cloudflare", "vercel", "deno"]) {
  test(type + " uses the saved relay in Test and Test All", async (t) => {
    const proxy = { type, host: type + ".example", port: 443 };
    const saved = await createProxy({
      ...proxy,
      name: "Relay " + type,
      notes: JSON.stringify({ relayAuth: "synthetic-fixture" }),
    });
    const agent = network(t);
    const relay = agent.get("https://" + proxy.host);
    const headers = {
      "x-relay-auth": "synthetic-fixture",
      "x-relay-target": echo,
      "x-relay-path": echoPath,
    };
    relay.intercept({ path: "/", headers }).reply(
      200,
      { ip, country: "US" },
      {
        headers: { "x-relay-mode": "primary", "x-relay-attempts": "1" },
      }
    );
    relay
      .intercept({
        path: "/",
        method: "HEAD",
        headers: {
          ...headers,
          "x-relay-target": health.origin,
          "x-relay-path": health.pathname + health.search,
        },
      })
      .reply(200);
    relay.intercept({ path: "/", headers }).reply(200, { ip: "203.0.113.16", countryCode: "JP" });

    const result = await (await single(request({ proxyId: saved.id, proxy }))).json();
    assert.equal(result.success, true);
    assert.equal(result.publicIp, ip);
    assert.equal(result.country, "US");
    assert.equal(result.relay.mode, "primary");
    const all = await (await batch(request({ ids: [saved.id] }))).json();
    assert.equal(all.results[0].alive, true);
    assert.equal(all.results[0].publicIp, "203.0.113.16");
    assert.equal(all.results[0].country, "JP");
    assert.ok(Number.isFinite(Date.parse(all.results[0].observedAt)));
    assert.doesNotMatch(JSON.stringify({ all, result }), /synthetic-fixture/);
    agent.assertNoPendingInterceptors();
  });
}

test("a pinned echo stays exclusive and an IP-only result stays usable", async (t) => {
  process.env[echoEnv] = "https://echo.example/custom?fields=ip";
  const proxy = { type: "deno", host: "custom.example", port: 443, password: "fixture" };
  const agent = network(t);
  agent
    .get("https://custom.example")
    .intercept({
      path: "/",
      headers: {
        "x-relay-auth": "fixture",
        "x-relay-target": "https://echo.example",
        "x-relay-path": "/custom?fields=ip",
      },
    })
    .reply(200, "203.0.113.11\n");
  const result = await (await single(request({ proxy }))).json();
  assert.equal(result.publicIp, "203.0.113.11");
  assert.equal(result.country, undefined);
  agent.assertNoPendingInterceptors();
});

test("the IPv4 fallback reports the address it observed", async (t) => {
  const proxy = { type: "http", host: "ipv4.example", port: 80 };
  const agent = network(t, proxy);
  agent
    .get("https://api64.ipify.org")
    .intercept({ path: "/?format=json" })
    .replyWithError(new Error("no route"));
  agent
    .get("https://api4.ipify.org")
    .intercept({ path: "/?format=json" })
    .reply(200, { ip: "8.8.8.8" });
  const result = await (await single(request({ proxy }))).json();
  assert.equal(result.publicIp, "8.8.8.8");
  assert.equal(result.country, undefined);
  agent.assertNoPendingInterceptors();
});

test("an echo failure cannot deactivate or remove a proxy that reached a blocked target", async (t) => {
  process.env[echoEnv] = "https://echo.example/ip";
  const proxy = { type: "http", host: "reachable.example", port: 80 };
  const saved = await createProxy({ name: "Reachable", ...proxy });
  const agent = network(t, proxy);
  agent.get(health.origin).intercept({ method: "HEAD", path: health.pathname }).reply(403);
  agent.get("https://echo.example").intercept({ path: "/ip" }).reply(503, "unavailable");
  const all = await (await batch(request({ ids: [saved.id], autoRemove: true }))).json();
  const [result] = all.results;
  assert.equal(result.alive, true);
  assert.equal(result.blockedByTarget, true);
  assert.ok(!result.publicIp && !result.country);
  assert.equal(all.removed, 0);
  assert.ok(await getProxyById(saved.id));
  agent.assertNoPendingInterceptors();
});

test("a pinned echo can provide the exit country and never displays an invalid IP", async (t) => {
  process.env[echoEnv] = "https://echo.example/ip";
  const proxy = { type: "http", host: "echo-proxy.example", port: 8080 };
  const agent = network(t, proxy);
  const pool = agent.get("https://echo.example");
  pool.intercept({ path: "/ip" }).reply(200, { ip: "::ffff:203.0.113.5", country_code: "nl" });
  pool.intercept({ path: "/ip" }).reply(200, { ip: "not-an-address", country: "DE" });
  pool.intercept({ path: "/ip" }).reply(200, { ip: "203.0.113.7", country: "unknown" });
  const test = async () => (await single(request({ proxy }))).json();
  const first = await test();
  assert.equal(first.publicIp, "203.0.113.5");
  assert.equal(first.country, "NL");
  const second = await test();
  assert.equal(second.success, true);
  assert.equal(second.observedAt, undefined);
  assert.equal(second.publicIp, null);
  assert.equal(second.country, undefined);
  const last = await test();
  assert.equal(last.publicIp, "203.0.113.7");
  assert.equal(last.country, undefined);
  assert.ok(Number.isFinite(Date.parse(last.observedAt)));
  agent.assertNoPendingInterceptors();
});

test("a missing registry ID never falls back to form values", async (t) => {
  const agent = network(t);
  const proxy = { type: "vercel", host: "unused.example", port: 443, password: "fixture" };
  let attempts = 0;
  agent
    .get("https://unused.example")
    .intercept({ path: "/" })
    .reply(() => {
      attempts++;
      return { statusCode: 200, data: JSON.stringify({ ip }) };
    });
  const response = await single(request({ proxyId: "missing-id", proxy }));
  assert.equal(response.status, 404);
  assert.equal(attempts, 0);
});

test("a pinned echo HTTP error leaves a connected tunnel without an observation", async (t) => {
  process.env[echoEnv] = "https://echo.example/one";
  const proxy = { type: "http", host: "live.example", port: 1080 };
  const agent = network(t, proxy);
  for (const status of [403, 503]) {
    agent
      .get("https://echo.example")
      .intercept({ path: "/one" })
      .reply(status, { ip, country: "US" });
    const response = await (await single(request({ proxy }))).json();
    assert.equal(response.success, true);
    assert.equal(response.publicIp, null);
    assert.equal(response.country, undefined);
    assert.equal(response.observedAt, undefined);
  }
  agent.assertNoPendingInterceptors();
});

test("an HTTP response still proves connectivity when the fallback cannot connect", async (t) => {
  const proxy = { type: "https", host: "fallback.example", port: 8443 };
  const agent = network(t, proxy);
  agent.get(echo).intercept({ path: echoPath }).reply(503, "maintenance");
  agent
    .get("https://api4.ipify.org")
    .intercept({ path: echoPath })
    .replyWithError(new Error("no IPv4 route"));
  const body = await (await single(request({ proxy }))).json();
  assert.equal(body.success, true);
  assert.equal(body.publicIp, null);
  agent.assertNoPendingInterceptors();
});

for (const type of ["cloudflare", "vercel", "deno"]) {
  test(
    type + " Test All leaves an unconfirmed denial unresolved and preserves the row",
    async (t) => {
      enableStatusWrites(t);
      const agent = network(t);
      const host = type + "-denied.example";
      const saved = await createProxy({
        type,
        host,
        port: 443,
        status: "inactive",
        name: "denied",
        notes: JSON.stringify({ relayAuth: "fixture" }),
      });
      const pool = agent.get("https://" + host);
      for (const status of [401, 403, 429]) {
        pool.intercept({ method: "HEAD", path: "/" }).reply(status);
        pool.intercept({ method: "GET", path: "/" }).reply(status, { ip, country: "US" });
        const all = await (await batch(request({ ids: [saved.id], autoRemove: true }))).json();
        const [result] = all.results;
        assert.equal(result.alive, false);
        assert.equal(result.blockedByTarget, undefined);
        assert.equal(result.inconclusive, true);
        assert.equal(result.publicIp, null);
        assert.equal(result.country, undefined);
        assert.equal(all.removed, 0);
        assert.equal((await getProxyById(saved.id))?.status, "inactive");
      }
      pool.intercept({ method: "HEAD", path: "/" }).reply(403);
      pool.intercept({ method: "GET", path: "/" }).reply(200, { ip, country: "US" });
      const all = await (await batch(request({ ids: [saved.id] }))).json();
      assert.equal(all.results[0].alive, true);
      assert.equal(all.results[0].blockedByTarget, true);
      assert.equal(all.results[0].publicIp, ip);
      assert.equal((await getProxyById(saved.id))?.status, "active");
      agent.assertNoPendingInterceptors();
    }
  );
}

const loginRedirect = { headers: { location: "https://login.example/access" } };

for (const [type, status, initial] of [
  ["cloudflare", 302, "inactive"],
  ["vercel", 301, "active"],
  ["deno", 303, "inactive"],
  ["cloudflare", 307, "active"],
  ["vercel", 308, "inactive"],
] as const) {
  test(`Test All keeps an ${initial} ${type} relay unchanged after an unconfirmed ${status}`, async (t) => {
    enableStatusWrites(t);
    const agent = network(t);
    const host = `redirect-${status}.example`;
    const saved = await createProxy({
      name: host,
      type,
      host,
      port: 443,
      status: initial,
      notes: JSON.stringify({ relayAuth: "synthetic-fixture" }),
    });
    assert.ok(saved);
    const generation = getProxyRegistryGeneration();
    const relay = agent.get("https://" + host);
    for (const method of ["HEAD", "GET"]) {
      relay.intercept({ method, path: "/" }).reply(status, "", loginRedirect);
    }

    const all = await (await batch(request({ ids: [saved.id], autoRemove: true }))).json();
    const [result] = all.results;
    assert.equal(result.alive, false);
    assert.equal(result.inconclusive, true);
    assert.equal(result.publicIp, null);
    assert.equal(result.country, undefined);
    assert.equal(result.blockedByTarget, undefined);
    assert.equal(all.alive, 0);
    assert.equal(all.inconclusive, 1);
    assert.equal(all.dead, 0);
    assert.equal(all.removed, 0);
    assert.equal((await getProxyById(saved.id))?.status, initial);
    assert.equal(getProxyRegistryGeneration(), generation);
    agent.assertNoPendingInterceptors();
  });
}

test("Test All confirms a relay redirect only after a valid IP arrives through that relay", async (t) => {
  enableStatusWrites(t);
  const agent = network(t);
  const saved = await createProxy({
    name: "Redirect with independent echo",
    type: "deno",
    host: "redirect-echo.example",
    port: 443,
    status: "inactive",
    notes: JSON.stringify({ relayAuth: "synthetic-fixture" }),
  });
  assert.ok(saved);
  const relay = agent.get("https://redirect-echo.example");
  const probe = async () => {
    relay.intercept({ method: "HEAD", path: "/" }).reply(302, "", loginRedirect);
    return (await batch(request({ ids: [saved.id], autoRemove: true }))).json();
  };
  const echoRequest = {
    method: "GET" as const,
    path: "/",
    headers: { "x-relay-target": echo, "x-relay-path": echoPath },
  };

  relay.intercept(echoRequest).reply(200, { ip: "invalid", country: "US" });
  const invalid = await probe();
  assert.equal(invalid.results[0].inconclusive, true);
  assert.equal(invalid.results[0].publicIp, null);
  assert.equal((await getProxyById(saved.id))?.status, "inactive");

  relay.intercept(echoRequest).replyWithError(new Error("echo unavailable"));
  const unavailable = await probe();
  assert.equal(unavailable.results[0].inconclusive, true);
  assert.equal((await getProxyById(saved.id))?.status, "inactive");

  relay.intercept(echoRequest).reply(200, { ip, country: "US" });
  const confirmed = await probe();
  assert.equal(confirmed.alive, 1);
  assert.equal(confirmed.inconclusive, 0);
  assert.equal(confirmed.results[0].alive, true);
  assert.equal(confirmed.results[0].blockedByTarget, undefined);
  assert.equal(confirmed.results[0].publicIp, ip);
  assert.equal(confirmed.results[0].country, "US");
  assert.equal((await getProxyById(saved.id))?.status, "active");
  agent.assertNoPendingInterceptors();
});

test("both test modes keep a saved relay with no credential off the network", async (t) => {
  const agent = network(t);
  const proxy = { type: "deno", host: "no-credential.example", port: 443 };
  const saved = await createProxy({ name: "missing", ...proxy });
  let calls = 0;
  for (const method of ["GET", "HEAD"]) {
    agent
      .get("https://" + proxy.host)
      .intercept({ method, path: "/" })
      .reply(() => {
        calls++;
        return { statusCode: 200, data: JSON.stringify({ ip }) };
      })
      .persist();
  }
  const one = await (await single(request({ proxyId: saved.id, proxy }))).json();
  assert.equal(one.success, false);
  const all = await (await batch(request({ ids: [saved.id], autoRemove: true }))).json();
  assert.equal(all.results[0].alive, false);
  assert.equal(all.removed, 0);
  assert.equal(calls, 0);
});
