// The proxy test routes connect to a host the caller names: the proxies listed in
// POST /api/proxy-fallback/test and the relay host in POST /api/settings/proxy/test.
// The host guard judges the name AND the addresses it resolves to, so a public-looking
// name that resolves to a private address is refused like the address itself:
//   - proxy-fallback/test: private proxies refused unless OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
//   - settings/proxy/test, relay branch (vercel/deno/cloudflare): private relay hosts refused;
//   - settings/proxy/test, http/https/socks5 branch: a LAN proxy is the feature and stays
//     allowed, only cloud-metadata hosts are refused.
import test from "node:test";
import assert from "node:assert/strict";
import dns from "node:dns";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-proxy-host-guard-"));
const ORIGINAL_ENV = {
  DATA_DIR: process.env.DATA_DIR,
  OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS: process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS,
};
process.env.DATA_DIR = TEST_DATA_DIR;
delete process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;

const core = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { isBlockedProxyHost } = await import("../../src/shared/network/proxyHostGuard.ts");
const fallbackTestRoute = await import("../../src/app/api/proxy-fallback/test/route.ts");
const proxyTestRoute = await import("../../src/app/api/settings/proxy/test/route.ts");

// Login off: the routes run for any caller, which is the reach this guard has to hold for.
await updateSettings({ setupComplete: true, requireLogin: false });

const REBIND_HOST = "rebind.proxy-guard.test";
const servers: net.Server[] = [];

/** A local TCP listener that only counts connections: a hit means the route reached it. */
async function canary(): Promise<{ port: number; hits: () => number }> {
  let hits = 0;
  const server = net.createServer((socket) => {
    hits++;
    socket.destroy();
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", () => resolve()));
  servers.push(server);
  return { port: (server.address() as net.AddressInfo).port, hits: () => hits };
}

/** Make REBIND_HOST resolve to 127.0.0.1 for every lookup API the routes may use. */
function resolveRebindHostToLoopback(t: test.TestContext): void {
  const loopback = [{ address: "127.0.0.1", family: 4 }];
  const realPromiseLookup = dns.promises.lookup;
  t.mock.method(dns.promises, "lookup", ((hostname: string, options: unknown) =>
    hostname === REBIND_HOST
      ? Promise.resolve(loopback)
      : (realPromiseLookup as (h: string, o: unknown) => Promise<unknown>)(
          hostname,
          options
        )) as typeof dns.promises.lookup);
  const realLookup = dns.lookup;
  t.mock.method(dns, "lookup", ((hostname: string, options: unknown, callback: unknown) => {
    const cb = (typeof options === "function" ? options : callback) as (...args: unknown[]) => void;
    const opts = (typeof options === "function" ? {} : options) as { all?: boolean };
    if (hostname !== REBIND_HOST) {
      return (realLookup as (...args: unknown[]) => void)(hostname, options, callback);
    }
    if (opts?.all) return process.nextTick(() => cb(null, loopback));
    process.nextTick(() => cb(null, "127.0.0.1", 4));
  }) as typeof dns.lookup);
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 200));

function post(url: string, body: unknown): Request {
  return new Request(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

test.after(() => {
  for (const server of servers) server.close();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  for (const [key, value] of Object.entries(ORIGINAL_ENV)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

test("isBlockedProxyHost judges the resolved addresses, not only the name", async () => {
  const to =
    (...addresses: string[]) =>
    async () =>
      addresses.map((address) => ({ address, family: address.includes(":") ? 6 : 4 }));
  const fails = async () => {
    throw Object.assign(new Error("ENOTFOUND"), { code: "ENOTFOUND" });
  };

  assert.equal(await isBlockedProxyHost("127.0.0.1", "public-only"), true);
  assert.equal(await isBlockedProxyHost("[::1]", "public-only"), true);
  assert.equal(await isBlockedProxyHost("relay.example", "public-only", to("10.1.2.3")), true);
  assert.equal(
    await isBlockedProxyHost("relay.example", "public-only", to("93.184.216.34", "127.0.0.1")),
    true,
    "one private answer among public ones is enough to refuse"
  );
  assert.equal(
    await isBlockedProxyHost("relay.example", "public-only", to("93.184.216.34")),
    false
  );
  assert.equal(await isBlockedProxyHost("", "public-only"), true);

  assert.equal(await isBlockedProxyHost("192.168.1.20", "block-metadata"), false);
  assert.equal(await isBlockedProxyHost("169.254.169.254", "block-metadata"), true);
  assert.equal(
    await isBlockedProxyHost("proxy.lan", "block-metadata", to("169.254.169.254")),
    true
  );
  assert.equal(await isBlockedProxyHost("proxy.lan", "block-metadata", to("192.168.1.20")), false);

  // A name that does not resolve is not a reachable target: the connection fails on its own.
  assert.equal(await isBlockedProxyHost("relay.example", "public-only", fails), false);
});

test("proxy-fallback/test refuses a proxy whose name resolves to a private address", async (t) => {
  resolveRebindHostToLoopback(t);
  const target = await canary();

  const response = await fallbackTestRoute.POST(
    post("http://localhost/api/proxy-fallback/test", {
      targetUrl: "https://example.com/",
      proxyUrls: [`http://${REBIND_HOST}:${target.port}`],
    })
  );
  await settle();

  assert.equal(response.status, 400);
  assert.equal(target.hits(), 0, "the route must not connect to the private address");
});

test("proxy-fallback/test still reaches a private proxy when the operator opted in", async (t) => {
  t.after(() => delete process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS);
  process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = "true";
  const target = await canary();

  const response = await fallbackTestRoute.POST(
    post("http://localhost/api/proxy-fallback/test", {
      targetUrl: "https://example.com/",
      proxyUrls: [`http://127.0.0.1:${target.port}`],
    })
  );
  await settle();

  assert.equal(response.status, 200);
  assert.equal(target.hits(), 1);
});

test("settings/proxy/test refuses a relay host on a private address", async (t) => {
  resolveRebindHostToLoopback(t);
  for (const host of ["127.0.0.1", REBIND_HOST]) {
    const target = await canary();
    const response = await proxyTestRoute.POST(
      post("http://localhost/api/settings/proxy/test", {
        proxy: {
          type: "vercel",
          host: `${host}:${target.port}`,
          port: 443,
          password: "relay-credential",
        },
      })
    );
    await settle();

    assert.equal(response.status, 400, host);
    assert.equal(target.hits(), 0, `the relay branch must not connect to ${host}`);
  }
});

test("settings/proxy/test refuses a cloud-metadata proxy host, however the host is written", async () => {
  const hosts = ["169.254.169.254", "2852039166", "user@169.254.169.254", "u:p@169.254.169.254"];
  for (const type of ["http", "https", "socks5"]) {
    for (const host of hosts) {
      const response = await proxyTestRoute.POST(
        post("http://localhost/api/settings/proxy/test", { proxy: { type, host, port: 80 } })
      );
      assert.equal(response.status, 400, `${type} ${host}`);
    }
  }
});

test("settings/proxy/test still connects to an http proxy on the local network", async () => {
  const target = await canary();
  const response = await proxyTestRoute.POST(
    post("http://localhost/api/settings/proxy/test", {
      proxy: { type: "http", host: "127.0.0.1", port: target.port },
    })
  );
  await settle();

  assert.equal(response.status, 200);
  assert.ok(target.hits() >= 1, "a LAN proxy is the feature: the probe must reach it");
});
