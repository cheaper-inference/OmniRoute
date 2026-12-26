/**
 * #23817: the standalone AgentBridge proxy reads the model mappings from the OmniRoute database.
 * It must not keep the file open: a kept connection blocks a restore on Windows, and on the other
 * systems it keeps answering from the database that the restore replaced. This runs the real
 * server.cjs against a loopback router stub. Without a mapping the proxy would forward the chat to
 * the provider, so name resolution is closed in its process: the test then fails on this machine.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import https from "node:https";
import { createRequire } from "node:module";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { spawn, type ChildProcess } from "node:child_process";
import Database from "better-sqlite3";

const require = createRequire(import.meta.url);
const routing = require("../../src/mitm/_internal/standaloneRouting.cjs");
const aliasConfigShim = require("../../src/mitm/_internal/aliasConfig.cjs");

const serverPath = path.resolve(import.meta.dirname, "../../src/mitm/server.cjs");
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mitm-restore-"));
const dbFile = path.join(dataDir, "storage.sqlite");
const statsFile = path.join(dataDir, "mitm", "stats.json");
const closedDnsFile = path.join(dataDir, "closed-dns.cjs");
const TARGET_HOST = "daily-cloudcode-pa.googleapis.com";

const routedModels: string[] = [];
let child: ChildProcess | null = null;
let port = 0;
let proxyErrors = "";

// Loopback stand-in for the OmniRoute router: it records the model of each chat request.
const router = http.createServer((req, res) => {
  const chunks: Buffer[] = [];
  req.on("data", (chunk: Buffer) => chunks.push(chunk));
  req.on("end", () => {
    if (req.url === "/v1/antigravity") {
      routedModels.push(JSON.parse(Buffer.concat(chunks).toString()).model);
    }
    res.writeHead(500).end("stub");
  });
});

async function listen(server: http.Server): Promise<number> {
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  return (server.address() as net.AddressInfo).port;
}

async function freePort(): Promise<number> {
  const probe = http.createServer();
  const port = await listen(probe);
  await new Promise((resolve) => probe.close(resolve));
  return port;
}

function writeMapping(file: string, target: string) {
  const db = new Database(file);
  db.pragma("journal_mode = WAL");
  db.exec("CREATE TABLE key_value (namespace TEXT, key TEXT, value TEXT)");
  db.prepare("INSERT INTO key_value VALUES ('mitmAlias', 'antigravity', ?)").run(
    JSON.stringify({ "gemini-x": target })
  );
  db.close();
}

async function startProxy(): Promise<number> {
  const routerPort = await listen(router);
  const proxyPort = await freePort();
  fs.writeFileSync(
    closedDnsFile,
    `require("node:dns").Resolver.prototype.resolve4 = (_host, done) =>
      done(Object.assign(new Error("closed by the test"), { code: "ECLOSEDBYTEST" }));`
  );
  child = spawn(process.execPath, ["--require", closedDnsFile, serverPath], {
    env: {
      ...process.env,
      DATA_DIR: dataDir,
      ROUTER_API_KEY: "test-router-key",
      INSPECTOR_INTERNAL_INGEST_TOKEN: "test-ingest-token",
      OMNIROUTE_BASE_URL: `http://127.0.0.1:${routerPort}`,
      MITM_LOCAL_PORT: String(proxyPort),
      MITM_CERT_MODE: "root-ca",
      MITM_VERBOSE: "0",
    },
    stdio: ["ignore", "ignore", "pipe"],
  });
  child.stderr!.on("data", (chunk: Buffer) => (proxyErrors = (proxyErrors + chunk).slice(-4096)));
  const deadline = Date.now() + 30_000;
  while (!fs.existsSync(statsFile)) {
    if (child.exitCode !== null || Date.now() > deadline) {
      throw new Error(`the proxy did not start: ${proxyErrors}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  return proxyPort;
}

function chat(): Promise<void> {
  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        host: "127.0.0.1",
        port,
        method: "POST",
        path: "/v1beta/models/gemini-x:generateContent",
        headers: { host: TARGET_HOST, "content-type": "application/json" },
        servername: TARGET_HOST,
        ca: fs.readFileSync(path.join(dataDir, "mitm", "ca.crt")),
        agent: false,
      },
      (res) => void res.resume().on("end", resolve)
    );
    req.on("error", reject);
    req.end(JSON.stringify({ model: "gemini-x", request: { contents: [{ role: "user" }] } }));
  });
}

test.after(async () => {
  if (child && child.exitCode === null) {
    const closed = new Promise((resolve) => child!.once("close", resolve));
    child.kill("SIGTERM");
    await closed;
  }
  await new Promise((resolve) => router.close(resolve));
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// Reads the mappings the way the proxy does, from `rows`, until the test makes the database fail.
function mappingReader(rows: Record<string, string>) {
  const lastMappings = new Map();
  const reader = {
    readable: true,
    target: (model: string, agentId: string): string | undefined =>
      routing.resolveMappedOverride(model, agentId, {
        fs,
        dbFile: path.join(dataDir, "no-legacy-file.json"),
        aliasConfigShim,
        lastMappings,
        getSqliteDb: () => {
          if (!reader.readable) throw new Error("unable to open database file");
          return { prepare: () => ({ get: (key: string) => rows[key] && { value: rows[key] } }) };
        },
      })?.model,
  };
  return reader;
}

test.before(async () => {
  fs.mkdirSync(path.join(dataDir, "mitm"), { recursive: true });
  writeMapping(dbFile, "openai/before-restore");
  port = await startProxy();
});

test("the proxy uses the mappings of a database that was replaced under it", async () => {
  await chat();

  // The same step as a restore: the new file is renamed over the live one.
  const restored = path.join(dataDir, "restored.sqlite");
  writeMapping(restored, "openai/after-restore");
  for (const sidecar of ["-wal", "-shm"]) fs.rmSync(dbFile + sidecar, { force: true });
  fs.renameSync(restored, dbFile);
  await chat();

  assert.deepEqual(routedModels, ["openai/before-restore", "openai/after-restore"]);
});

test("the proxy keeps the last mappings while the database cannot be opened", async () => {
  // If the last mappings were lost, this old file would answer, so no request leaves this machine.
  const legacy = { mitmAlias: { antigravity: { "gemini-x": "openai/legacy-file" } } };
  fs.writeFileSync(path.join(dataDir, "db.json"), JSON.stringify(legacy));
  routedModels.length = 0;
  await chat();

  // A folder in the place of the file makes every open fail.
  fs.renameSync(dbFile, `${dbFile}.away`);
  fs.mkdirSync(dbFile);
  await chat();
  await chat();

  assert.deepEqual(routedModels, Array(3).fill("openai/after-restore"));
  const notices = proxyErrors.split("\n").filter((line) => line.includes("model mappings"));
  assert.equal(notices.length, 1, "one line for the whole failure, not one for each request");
  assert.equal(proxyErrors.includes(dataDir), false, "the log must not show the database path");
});

test("a deleted mapping is forgotten, also when the database fails later", () => {
  const rows: Record<string, string> = { antigravity: '{"gemini-x":"openai/saved"}' };
  const reader = mappingReader(rows);
  assert.equal(reader.target("gemini-x", "antigravity"), "openai/saved");

  delete rows.antigravity;
  assert.equal(reader.target("gemini-x", "antigravity"), undefined);
  reader.readable = false;
  assert.equal(reader.target("gemini-x", "antigravity"), undefined);
});

test("the last mappings of one agent or model are not used for another", () => {
  const reader = mappingReader({
    antigravity: '{"gemini-x":"openai/saved"}',
    kiro: '{"gemini-x":"openai/kiro"}',
  });
  assert.equal(reader.target("gemini-x", "antigravity"), "openai/saved");

  reader.readable = false;
  assert.equal(reader.target("gemini-x", "antigravity"), "openai/saved");
  assert.equal(reader.target("gemini-y", "antigravity"), undefined);
  assert.equal(reader.target("gemini-x", "kiro"), undefined);
});
