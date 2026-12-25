import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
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
];
const originalEnv = Object.fromEntries(
  [...TARGET_ENV, "DATA_DIR"].map((name) => [name, process.env[name]])
);
process.env.DATA_DIR = dataDir;
const { getBaseUrl, isLocalServer, isServerRunning, localServerPorts } =
  await import("../../bin/cli/api.mjs");

test.beforeEach(() => {
  for (const name of TARGET_ENV) delete process.env[name];
  fs.rmSync(path.join(dataDir, "config.json"), { force: true });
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

test("a server is off only when the connection could not be opened", async () => {
  const system = (code: string, syscall?: string) => ({ code, syscall, message: code });
  const failed = (cause: unknown) => Object.assign(new TypeError("fetch failed"), { cause });
  const localhost = (...codes: string[]) =>
    failed({ code: codes[0], message: "", errors: codes.map((code) => system(code, "connect")) });
  const off = {
    "nothing listens": localhost("ECONNREFUSED", "ECONNREFUSED"),
    "nothing listens, and no IPv6": localhost("EADDRNOTAVAIL", "ECONNREFUSED"),
    "the same, IPv4 first": localhost("ECONNREFUSED", "EADDRNOTAVAIL"),
    "a sandbox without network": failed(system("EPERM", "connect")),
    "nothing listens, in Bun": Object.assign(new Error("Unable to connect"), {
      code: "ConnectionRefused",
    }),
    "a port that fetch() never calls, such as 6000": failed(new Error("bad port")),
  };
  const on = {
    "no answer in time": new DOMException("This operation was aborted", "AbortError"),
    "broken connection": failed(system("ECONNRESET", "read")),
    "closed without an answer": failed(system("UND_ERR_SOCKET")),
    "https with its own certificate": failed(system("DEPTH_ZERO_SELF_SIGNED_CERT")),
    "https called as http": failed(system("HPE_INVALID_CONSTANT")),
    "an answer that sends it elsewhere": failed(new Error("unexpected redirect")),
    "an address with a password, which fetch() rejects": new TypeError("includes credentials"),
  };
  const { fetch } = globalThis;
  try {
    for (const [cases, expected] of [
      [off, false],
      [on, true],
    ] as const) {
      for (const [name, error] of Object.entries(cases)) {
        globalThis.fetch = () => Promise.reject(error);
        assert.equal(await isServerRunning(), expected, name);
      }
    }
  } finally {
    globalThis.fetch = fetch;
  }
});
