// The machine token signs the CLI in to the server of this machine. The running server writes the
// ports it is on, so the CLI recognises it on any port, whatever started it.

import { after, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const HEADER = "x-omniroute-cli-token";
const PORT_VARS = ["PORT", "DASHBOARD_PORT", "API_PORT", "OMNIROUTE_PORT"];
const CLI_VARS = ["OMNIROUTE_CLI_TOKEN", "OMNIROUTE_BASE_URL", "OMNIROUTE_CONTEXT"];
const saved = { ...process.env };
const dataDir = mkdtempSync(join(tmpdir(), "cli-token-local-server-"));
process.env.DATA_DIR = dataDir;
const portsFile = join(dataDir, "server", ".ports");

const { buildHeaders, isLocalServer } = await import("../../bin/cli/api.mjs");
const { getCliToken } = await import("../../bin/cli/utils/cliToken.mjs");
const { checkMachineTokenAuth } = await import("../../bin/cli/commands/doctor.mjs");
const { recordServerPorts } = await import("../../src/lib/runtime/serverPortsFile.ts");

beforeEach(() => {
  for (const name of [...PORT_VARS, ...CLI_VARS]) delete process.env[name];
  rmSync(portsFile, { force: true });
});

after(() => {
  for (const name of [...PORT_VARS, ...CLI_VARS, "DATA_DIR"]) {
    if (saved[name] === undefined) delete process.env[name];
    else process.env[name] = saved[name];
  }
  rmSync(dataDir, { recursive: true, force: true });
});

async function tokenSentTo(destinationUrl: string, opts = {}): Promise<string | null> {
  return (await buildHeaders({ ...opts, destinationUrl })).get(HEADER);
}

/** The server writes its ports, and the shell of the CLI does not have its variables. */
function serverIsOn(env: Record<string, string>) {
  Object.assign(process.env, env);
  recordServerPorts();
  for (const name of PORT_VARS) delete process.env[name];
}

function writeRecord(content: string) {
  mkdirSync(dirname(portsFile), { recursive: true });
  writeFileSync(portsFile, content);
}

test("the server on the default port gets the token", async () => {
  const token = await getCliToken();
  assert.match(token, /^[0-9a-f]{64}$/);
  for (const host of ["localhost", "127.0.0.1", "[::1]"]) {
    assert.equal(await tokenSentTo(`http://${host}:20128/api/settings`), token, host);
  }
});

test("the server on the ports of the environment gets the token", async () => {
  Object.assign(process.env, { PORT: "3000", DASHBOARD_PORT: "3001", API_PORT: "3002" });
  for (const port of [3000, 3001, 3002]) {
    assert.ok(await tokenSentTo(`http://localhost:${port}/api/settings`), String(port));
  }
});

test("another port of this machine does not get the token", async () => {
  for (const url of ["http://localhost:3000", "http://[::1]:20129", "https://127.0.0.1"]) {
    assert.equal(await tokenSentTo(`${url}/api/settings`), null, url);
  }
});

test("a server on another port gets the token while it runs", async () => {
  serverIsOn({ OMNIROUTE_PORT: "3000", PORT: "3001", DASHBOARD_PORT: "3001", API_PORT: "3002" });
  assert.ok(await tokenSentTo("http://localhost:3001/api/settings"));
  assert.ok(await tokenSentTo("http://127.0.0.1:3002/v1/models"));
  assert.equal(isLocalServer({ baseUrl: "http://localhost:3001" }), true);
  assert.equal(await tokenSentTo("http://localhost:3000/api/settings"), null, "nothing listens");
  assert.equal(await tokenSentTo("http://localhost:3003/api/settings"), null);
  assert.equal(await tokenSentTo("http://192.168.0.10:3001/api/settings"), null);
});

test("the ports of a server that is gone do not count", async () => {
  const gone = spawnSync(process.execPath, ["--version"]).pid;
  writeRecord(JSON.stringify({ pid: gone, ports: [3001] }));
  assert.equal(await tokenSentTo("http://localhost:3001/api/settings"), null);
});

test("a record that cannot be read does not count", async () => {
  const records = ["", "{", "null", "[]", '{"pid":0,"ports":[3001]}', '{"pid":-1,"ports":[3001]}'];
  records.push(JSON.stringify({ pid: process.pid, ports: "3001" }));
  for (const record of records) {
    writeRecord(record);
    assert.equal(await tokenSentTo("http://localhost:3001/api/settings"), null, record);
    assert.ok(await tokenSentTo("http://localhost:20128/api/settings"), record);
  }
});

test("servers that share DATA_DIR do not take the record of each other", async () => {
  const entry = new URL("../../src/lib/runtime/serverPortsFile.ts", import.meta.url).href;
  const script = `const { recordServerPorts } = await import(${JSON.stringify(entry)});
    recordServerPorts(); console.log("on"); process.stdin.once("data", () => process.exit(0));`;
  const start = async (port: string) => {
    const args = ["--import", "tsx/esm", "--input-type=module", "-e", script];
    const server = spawn(process.execPath, args, {
      env: { ...process.env, PORT: port },
      stdio: ["pipe", "pipe", "inherit"],
    });
    await once(server.stdout, "data");
    return server;
  };
  const stop = async (server: ReturnType<typeof spawn>) => {
    server.stdin?.write("stop\n");
    await once(server, "exit");
  };
  const signsIn = async (port: string) =>
    (await tokenSentTo(`http://localhost:${port}/api/settings`)) !== null;

  const first = await start("3001");
  assert.equal(await signsIn("3001"), true);
  const failed = await start("3001");
  await stop(failed);
  assert.equal(await signsIn("3001"), true, "the first one is still on");
  const later = await start("3002");
  await stop(first);
  assert.equal(await signsIn("3002"), true, "the later one is on");
  await stop(later);
  assert.equal(await signsIn("3001"), false);
  assert.equal(await signsIn("3002"), false);
});

test("a token that somebody sets goes to any port of this machine, and only there", async () => {
  process.env.OMNIROUTE_CLI_TOKEN = "set-by-hand";
  assert.equal(await tokenSentTo("http://localhost:3000/api/settings"), "set-by-hand");
  assert.equal(await tokenSentTo("https://omniroute.example.test/api/settings"), null);
  delete process.env.OMNIROUTE_CLI_TOKEN;
  const cliToken = "from-the-caller";
  assert.equal(await tokenSentTo("http://localhost:3000/api/settings", { cliToken }), cliToken);
});

test("doctor tries the token only on the server of this machine", async () => {
  const originalFetch = globalThis.fetch;
  const asked: string[] = [];
  globalThis.fetch = (async (input: string | URL | Request) => {
    asked.push(String(input));
    return new Response("{}", { status: 200 });
  }) as typeof fetch;
  try {
    const options = { livenessUrl: "http://127.0.0.1:3001/api/health/degradation" };
    assert.equal((await checkMachineTokenAuth(options)).status, "warn");
    assert.deepEqual(asked, []);
    serverIsOn({ PORT: "3001" });
    assert.equal((await checkMachineTokenAuth(options)).status, "ok");
    assert.deepEqual(asked, ["http://127.0.0.1:3001/api/cli/whoami"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
