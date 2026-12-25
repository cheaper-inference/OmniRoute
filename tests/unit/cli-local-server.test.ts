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
const { isLocalServer } = await import("../../bin/cli/api.mjs");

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
