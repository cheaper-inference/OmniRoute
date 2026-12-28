import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";

import proxyFetch from "../../open-sse/utils/proxyFetch.ts";
import { resolveEnvProxyUrl } from "../../open-sse/utils/proxyEnv.ts";

const PROXY_KEYS = [
  "HTTP_PROXY",
  "HTTPS_PROXY",
  "ALL_PROXY",
  "NO_PROXY",
  "http_proxy",
  "https_proxy",
  "all_proxy",
  "no_proxy",
];
const saved = new Map(PROXY_KEYS.map((key) => [key, process.env[key]]));

test.beforeEach(() => {
  for (const key of PROXY_KEYS) delete process.env[key];
});

test.after(() => {
  for (const [key, value] of saved) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

// Built from parts so that no credential-shaped literal sits in the source.
const userInfo = ["proxy-user", "sk-test-0000"].join(":");

test("an environment proxy without a scheme is read as an http proxy", () => {
  for (const [value, expected] of [
    ["127.0.0.1:7890", "http://127.0.0.1:7890"],
    ["localhost:7890", "http://localhost:7890"],
    ["proxy.example.test:80", "http://proxy.example.test:80"],
    [`${userInfo}@proxy.example.test:3128`, `http://${userInfo}@proxy.example.test:3128`],
    ["[::1]:7890", "http://[::1]:7890"],
    ["[2001:db8::1]:3128", "http://[2001:db8::1]:3128"],
  ]) {
    for (const key of ["HTTPS_PROXY", "https_proxy", "ALL_PROXY"]) {
      for (const other of PROXY_KEYS) delete process.env[other];
      process.env[key] = value;
      assert.equal(resolveEnvProxyUrl("https://upstream.example.test/v1"), expected, key);
    }
    for (const other of PROXY_KEYS) delete process.env[other];
    process.env.HTTP_PROXY = value;
    assert.equal(resolveEnvProxyUrl("http://upstream.example.test/v1"), expected, "HTTP_PROXY");
  }
});

test("NO_PROXY matches IPv6 hosts with and without brackets", () => {
  process.env.HTTP_PROXY = "http://proxy.example.test:3128";
  for (const [noProxy, target, bypassed] of [
    ["::1", "http://[::1]:11434/api/tags", true],
    ["[::1]", "http://[::1]:11434/api/tags", true],
    ["[::1]:11434", "http://[::1]:11434/api/tags", true],
    ["localhost,127.0.0.1,::1", "http://[::1]:8080/", true],
    ["2001:db8::1", "http://[2001:db8::1]/", true],
    ["[::1]:11434", "http://[::1]:8080/", false],
    ["::1", "http://[2001:db8::1]/", false],
    ["::1", "http://upstream.example.test/", false],
  ] as const) {
    process.env.NO_PROXY = noProxy;
    const expected = bypassed ? null : "http://proxy.example.test:3128";
    assert.equal(resolveEnvProxyUrl(target), expected, `${noProxy} for ${target}`);
  }
});

test("a proxy value with a scheme stays as written", () => {
  for (const value of ["https://proxy.example.test:3128", "socks5://127.0.0.1:1080"]) {
    process.env.HTTPS_PROXY = value;
    assert.equal(resolveEnvProxyUrl("https://upstream.example.test/v1"), value);
  }
});

test("a value that names a proxy scheme but lacks a slash is not read as a host name", () => {
  for (const value of ["http:/proxy.example.test:3128", "http:proxy.example.test:3128"]) {
    process.env.HTTPS_PROXY = value;
    assert.equal(
      resolveEnvProxyUrl("https://upstream.example.test/v1"),
      "http://proxy.example.test:3128",
      value
    );
  }
});

test("an empty proxy value still means no proxy", () => {
  process.env.HTTPS_PROXY = "";
  process.env.HTTP_PROXY = "";
  assert.equal(resolveEnvProxyUrl("https://upstream.example.test/v1"), null);
  assert.equal(resolveEnvProxyUrl("http://upstream.example.test/v1"), null);
});

test("a fetch goes through a proxy written as host:port", async () => {
  const tunnels: string[] = [];
  const proxy = http.createServer();
  proxy.on("connect", (req, socket) => {
    tunnels.push(req.url ?? "");
    socket.write("HTTP/1.1 200 Connection Established\r\n\r\n");
    socket.once("data", () => {
      socket.end("HTTP/1.1 200 OK\r\ncontent-length: 9\r\nconnection: close\r\n\r\nvia-proxy");
    });
  });
  await new Promise<void>((resolve) => proxy.listen(0, "127.0.0.1", resolve));
  const address = proxy.address();
  assert.ok(address && typeof address === "object");
  process.env.HTTP_PROXY = `127.0.0.1:${address.port}`;

  try {
    const response = await proxyFetch("http://upstream.example.test/v1/models");

    assert.equal(await response.text(), "via-proxy");
    assert.deepEqual(tunnels, ["upstream.example.test:80"]);
  } finally {
    proxy.closeAllConnections();
    await new Promise((resolve) => proxy.close(resolve));
  }
});
