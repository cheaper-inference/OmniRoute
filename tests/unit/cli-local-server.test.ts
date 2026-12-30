import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import type { AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";

// A command may continue on this machine's database only when it was talking to this machine's
// server. Another server must never count as this one.

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-local-server-"));
const TARGET_ENV = [
  "PORT",
  "DASHBOARD_PORT",
  "API_PORT",
  "OMNIROUTE_BASE_URL",
  "OMNIROUTE_CONTEXT",
  "OMNIROUTE_API_KEY",
];
const originalEnv = Object.fromEntries(
  [...TARGET_ENV, "DATA_DIR"].map((name) => [name, process.env[name]])
);
process.env.DATA_DIR = dataDir;
const { apiFetch, getBaseUrl, isLocalServer, isServerRunning, localServerPorts } =
  await import("../../bin/cli/api.mjs");
const { fetch } = globalThis;

test.beforeEach(() => {
  for (const name of TARGET_ENV) delete process.env[name];
  fs.rmSync(path.join(dataDir, "config.json"), { force: true });
  globalThis.fetch = fetch;
});

test.after(() => {
  for (const [name, value] of Object.entries(originalEnv)) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("the server of this machine is local, on every loopback name", () => {
  assert.equal(isLocalServer(), true);
  for (const baseUrl of [
    "http://localhost:20128",
    "http://127.0.0.1:20128/",
    "http://[::1]:20128",
    "https://localhost:20128",
  ]) {
    assert.equal(isLocalServer({ baseUrl }), true, baseUrl);
  }
});

test("another host is not local, whichever way it was chosen", () => {
  assert.equal(isLocalServer({ baseUrl: "https://omniroute.example.com" }), false);
  assert.equal(isLocalServer({ baseUrl: "http://192.168.0.10:20128" }), false);

  process.env.OMNIROUTE_BASE_URL = "http://192.168.0.10:20128";
  assert.equal(isLocalServer(), false);
  delete process.env.OMNIROUTE_BASE_URL;

  const contexts = {
    default: { baseUrl: "http://localhost:20128" },
    prod: { baseUrl: "https://omniroute.example.com" },
  };
  const config = path.join(dataDir, "config.json");
  fs.writeFileSync(config, JSON.stringify({ version: 1, currentContext: "prod", contexts }));
  assert.equal(isLocalServer(), false);
  assert.equal(isLocalServer({ context: "default" }), true);
});

test("a space after the port, which `set PORT=3000 && omniroute` leaves on Windows, is ignored", () => {
  process.env.PORT = "3000 ";
  assert.equal(getBaseUrl(), "http://localhost:3000");
  assert.equal(isLocalServer(), true);
  assert.equal(isLocalServer({ baseUrl: "http://localhost:3000" }), true);
});

test("a port that `omniroute serve` rejects is not this machine's server", () => {
  for (const port of ["99999", "0", "-1", "abc"]) {
    process.env.PORT = port;
    process.env.API_PORT = port;
    assert.deepEqual(localServerPorts(), ["20128"], port);
  }
});

test("a loopback address on a port this machine's server does not use is not local", () => {
  // It can be a tunnel, such as `ssh -L 20129:localhost:20128 prod`.
  assert.equal(isLocalServer({ baseUrl: "http://localhost:20129" }), false);
  assert.equal(isLocalServer({ baseUrl: "http://localhost" }), false);

  process.env.PORT = "3000";
  assert.equal(isLocalServer(), true);
  assert.equal(isLocalServer({ baseUrl: "http://localhost:3000" }), true);
  assert.equal(isLocalServer({ baseUrl: "http://localhost:20128" }), false);

  process.env.DASHBOARD_PORT = "3001";
  process.env.API_PORT = "3002";
  assert.equal(isLocalServer({ baseUrl: "http://localhost:3001" }), true);
  assert.equal(isLocalServer({ baseUrl: "http://localhost:3002" }), true);

  process.env.PORT = "80";
  assert.equal(isLocalServer({ baseUrl: "http://localhost" }), true);
  assert.equal(isLocalServer({ baseUrl: "https://localhost" }), false);
});

const system = (code: string, syscall?: string) => ({ code, syscall, message: code });
const failed = (cause: unknown) => Object.assign(new TypeError("fetch failed"), { cause });
/** What fetch() throws for a name with several addresses. The reasons are in `errors`. */
const localhost = (...codes: string[]) =>
  failed({ code: codes[0], message: "", errors: codes.map((code) => system(code, "connect")) });

/** The error of Bun has no cause and no syscall. */
const inBun = (code: string) => Object.assign(new TypeError("Unable to connect"), { code });

test("a server is off only when the connection could not be opened", async () => {
  const off = {
    "nothing listens": localhost("ECONNREFUSED", "ECONNREFUSED"),
    "nothing listens, and no IPv6": localhost("EADDRNOTAVAIL", "ECONNREFUSED"),
    "the same, IPv4 first": localhost("ECONNREFUSED", "EADDRNOTAVAIL"),
    "a sandbox without network": failed(system("EPERM", "connect")),
    "nothing listens, in Bun": inBun("ECONNREFUSED"),
    "nothing listens, in an older Bun": inBun("ConnectionRefused"),
    "a port that fetch() never calls, such as 6000": failed(new Error("bad port")),
  };
  const on = {
    "no answer in time": new DOMException("This operation was aborted", "AbortError"),
    "broken connection": failed(system("ECONNRESET", "read")),
    "connection broken as it opens": failed(system("ECONNRESET", "connect")),
    "the same, on one address of two": localhost("ECONNRESET", "ECONNREFUSED"),
    "broken connection, in Bun": inBun("ECONNRESET"),
    "closed without an answer": failed(system("UND_ERR_SOCKET")),
    "https with its own certificate": failed(system("DEPTH_ZERO_SELF_SIGNED_CERT")),
    "https called as http": failed(system("HPE_INVALID_CONSTANT")),
  };
  for (const [cases, expected] of [
    [off, false],
    [on, true],
  ] as const) {
    for (const [name, error] of Object.entries(cases)) {
      globalThis.fetch = () => Promise.reject(error);
      assert.equal(await isServerRunning(), expected, name);
    }
  }
});

test("a server that sends the health check to one that is off is on", async () => {
  const headers = { location: "http://localhost:2/" };
  const server = http.createServer((_req, res) => res.writeHead(307, headers).end());
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const { port } = server.address() as AddressInfo;
    assert.equal(await isServerRunning({ baseUrl: `http://127.0.0.1:${port}` }), true);
  } finally {
    server.close();
  }
});

test("the error of a request says why nobody answered", async () => {
  globalThis.fetch = () => Promise.reject(localhost("EADDRNOTAVAIL", "ECONNREFUSED"));
  const request = apiFetch("/api/combos", { retry: false });
  await assert.rejects(request, { message: "fetch failed: ECONNREFUSED" });
});

test("a request without an answer in time exits with 124, and one that its caller stops does not", async () => {
  const server = http.createServer(() => {});
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const { port } = server.address() as AddressInfo;
    const request = { baseUrl: `http://127.0.0.1:${port}`, retry: false };
    await assert.rejects(apiFetch("/", { ...request, timeout: 100 }), { exitCode: 124 });
    await assert.rejects(apiFetch("/", { ...request, signal: AbortSignal.abort() }), {
      exitCode: 1,
    });
  } finally {
    server.closeAllConnections();
    server.close();
  }
});

test("a key or a password that a request cannot carry does not make a server look on", async () => {
  assert.equal(await isServerRunning({ baseUrl: "http://me:s3nh4@localhost:2" }), false);
  process.env.OMNIROUTE_API_KEY = "sk-one\nsk-two";
  assert.equal(await isServerRunning({ baseUrl: "http://localhost:2" }), false);
});
