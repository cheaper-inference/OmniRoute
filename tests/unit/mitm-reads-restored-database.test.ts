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
import { stopTestProcess } from "../_helpers/stopTestProcess.ts";

const require = createRequire(import.meta.url);
const routing = require("../../src/mitm/_internal/standaloneRouting.cjs");
const aliasConfigShim = require("../../src/mitm/_internal/aliasConfig.cjs");

const serverPath = path.resolve(import.meta.dirname, "../../src/mitm/server.cjs");
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mitm-restore-"));
const dbFile = path.join(dataDir, "storage.sqlite");
const statsFile = path.join(dataDir, "mitm", "stats.json");
const closedDnsFile = path.join(dataDir, "closed-dns.cjs");
const ANTIGRAVITY = {
  host: "daily-cloudcode-pa.googleapis.com",
  path: "/v1beta/models/gemini-x:generateContent",
  userAgent: "antigravity",
  body: { model: "gemini-x", request: { contents: [{ role: "user" }] } },
};
// Without a mapping of its own, Claude Code uses the ones of Kiro: the proxy reads both agents.
const CLAUDE_CODE = {
  host: "api.anthropic.com",
  path: "/v1/messages",
  userAgent: "claude-cli/2.0",
  body: { model: "claude-x", messages: [{ role: "user", content: "hi" }] },
};

const routedModels: string[] = [];
let child: ChildProcess | null = null;
let port = 0;
let proxyErrors = "";

// Loopback stand-in for the OmniRoute router: it records the model of each chat request.
const router = http.createServer((req, res) => {
  const chunks: Buffer[] = [];
  req.on("data", (chunk: Buffer) => chunks.push(chunk));
  req.on("end", () => {
    if (req.url === "/v1/antigravity" || req.url === "/v1/messages") {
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

const TABLES = `
  CREATE TABLE key_value (namespace TEXT, key TEXT, value TEXT);
  CREATE TABLE agent_bridge_mappings (agent_id TEXT, source_model TEXT, target_model TEXT);`;

function saveCopy(db: Database.Database, agent: string, model: string, target: string) {
  const value = JSON.stringify({ [model]: target });
  db.prepare("INSERT INTO key_value VALUES ('mitmAlias', ?, ?)").run(agent, value);
}

function saveOnScreen(db: Database.Database, agent: string, model: string, target: string) {
  db.prepare("INSERT INTO agent_bridge_mappings VALUES (?, ?, ?)").run(agent, model, target);
}

function writeMapping(file: string, target: string) {
  const db = new Database(file);
  db.pragma("journal_mode = WAL");
  db.exec(TABLES);
  saveCopy(db, "antigravity", "gemini-x", target);
  saveOnScreen(db, "kiro", "claude-x", target);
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
    if (child.exitCode !== null || child.signalCode !== null || Date.now() > deadline) {
      throw new Error(`the proxy did not start: ${proxyErrors}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  return proxyPort;
}

function chat(from = ANTIGRAVITY): Promise<void> {
  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        host: "127.0.0.1",
        port,
        method: "POST",
        path: from.path,
        headers: {
          host: from.host,
          "content-type": "application/json",
          "user-agent": from.userAgent,
        },
        servername: from.host,
        ca: fs.readFileSync(path.join(dataDir, "mitm", "ca.crt")),
        agent: false,
      },
      (res) => void res.resume().on("end", resolve)
    );
    req.on("error", reject);
    req.end(JSON.stringify(from.body));
  });
}

/** The same step as a restore: the new file is renamed over the live one. */
function restoreOver(target: string) {
  const restored = path.join(dataDir, "restored.sqlite");
  writeMapping(restored, target);
  for (const sidecar of ["-wal", "-shm"]) fs.rmSync(dbFile + sidecar, { force: true });
  fs.renameSync(restored, dbFile);
}

/** The database files that the proxy process has open now, also the ones already deleted. */
function openDatabaseFiles(): string[] {
  const fds = `/proc/${child!.pid}/fd`;
  const databasePath = path.join(fs.realpathSync(dataDir), "storage.sqlite");
  return fs.readdirSync(fds).flatMap((fd) => {
    try {
      const file = fs.readlinkSync(path.join(fds, fd));
      return file.startsWith(databasePath) ? [path.basename(file)] : [];
    } catch {
      return []; // Closed between the two calls.
    }
  });
}

test.after(async () => {
  if (child) await stopTestProcess(child);
  await new Promise((resolve) => router.close(resolve));
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// Reads the mappings the way the proxy does, until the test makes the database fail.
function databaseReader(db: unknown) {
  const lastMappings = new Map();
  const reader = {
    db,
    readable: true,
    target: (model: string, agentId: string): string | undefined =>
      routing.resolveMappedOverride(model, agentId, {
        fs,
        dbFile: path.join(dataDir, "no-legacy-file.json"),
        aliasConfigShim,
        lastMappings,
        getSqliteDb: () => {
          if (!reader.readable) throw new Error("unable to open database file");
          return reader.db;
        },
      })?.model,
  };
  return reader;
}

const mappingReader = (rows: Record<string, string>) =>
  databaseReader({
    prepare: () => ({ get: (key: string) => rows[key] && { value: rows[key] } }),
  });

function memoryDatabase(t: test.TestContext, tables = TABLES) {
  const db = new Database(":memory:");
  t.after(() => db.close());
  db.exec(tables);
  return db;
}

test.before(async () => {
  fs.mkdirSync(path.join(dataDir, "mitm"), { recursive: true });
  writeMapping(dbFile, "openai/before-restore");
  const targets = [{ id: "kiro", hosts: [CLAUDE_CODE.host] }];
  fs.writeFileSync(path.join(dataDir, "mitm", "targets.json"), JSON.stringify({ targets }));
  port = await startProxy();
});

test.beforeEach(() => {
  routedModels.length = 0;
});

test(
  "the proxy leaves no database file open after a chat",
  { skip: process.platform !== "linux" && "reads /proc" },
  async () => {
    await chat();
    assert.deepEqual(openDatabaseFiles(), []);
    await chat(CLAUDE_CODE);
    assert.deepEqual(openDatabaseFiles(), []);
    assert.deepEqual(routedModels, Array(2).fill("openai/before-restore"));
  }
);

test("the proxy uses the mappings of a database that was replaced under it", async () => {
  await chat();

  restoreOver("openai/after-restore");
  await chat();

  assert.deepEqual(routedModels, ["openai/before-restore", "openai/after-restore"]);
});

test("the proxy keeps the last mappings while the database cannot be opened", async () => {
  // If the last mappings were lost, this old file would answer, so no request leaves this machine.
  const legacy = {
    mitmAlias: {
      antigravity: { "gemini-x": "openai/legacy-file" },
      kiro: { "claude-x": "openai/legacy-file" },
    },
  };
  fs.writeFileSync(path.join(dataDir, "db.json"), JSON.stringify(legacy));
  restoreOver("openai/after-restore");
  await chat();
  await chat(CLAUDE_CODE);

  // A folder in the place of the file makes every open fail.
  fs.renameSync(dbFile, `${dbFile}.away`);
  fs.mkdirSync(dbFile);
  await chat();
  await chat();
  await chat(CLAUDE_CODE);

  assert.deepEqual(routedModels, Array(5).fill("openai/after-restore"));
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

test("the mappings saved on the Agent Bridge screen outlive a failed read too", (t) => {
  const db = memoryDatabase(t);
  saveCopy(db, "codex", "gpt-x", "openai/copy");
  saveOnScreen(db, "codex", "gpt-x", "openai/screen");
  saveOnScreen(db, "kiro", "claude-x", "openai/kiro-screen");
  const reader = databaseReader(db);
  const targets = () => [reader.target("gpt-x", "codex"), reader.target("claude-x", "claude-code")];
  const saved = ["openai/screen", "openai/kiro-screen"];
  assert.deepEqual(targets(), saved);

  reader.readable = false;
  assert.deepEqual(targets(), saved);

  // A file that has no tables yet says nothing about the mappings.
  reader.readable = true;
  reader.db = memoryDatabase(t, "");
  assert.deepEqual(targets(), saved);
});

test("a mapping deleted on the Agent Bridge screen is forgotten", (t) => {
  const db = memoryDatabase(t);
  saveCopy(db, "codex", "gpt-x", "openai/copy");
  saveOnScreen(db, "codex", "gpt-x", "openai/screen");
  const reader = databaseReader(db);
  assert.equal(reader.target("gpt-x", "codex"), "openai/screen");

  db.exec("DELETE FROM agent_bridge_mappings");
  assert.equal(reader.target("gpt-x", "codex"), "openai/copy");
  reader.readable = false;
  assert.equal(reader.target("gpt-x", "codex"), "openai/copy");
});

test("a restored database from before the Agent Bridge has no mapping on that screen", (t) => {
  const db = memoryDatabase(t);
  saveCopy(db, "codex", "gpt-x", "openai/copy");
  saveOnScreen(db, "codex", "gpt-x", "openai/screen");
  const reader = databaseReader(db);
  assert.equal(reader.target("gpt-x", "codex"), "openai/screen");

  db.exec("DROP TABLE agent_bridge_mappings");
  assert.equal(reader.target("gpt-x", "codex"), "openai/copy");
  reader.readable = false;
  assert.equal(reader.target("gpt-x", "codex"), "openai/copy");
});

test("a failed read does not give Claude Code the Kiro model when it has its own", (t) => {
  const db = memoryDatabase(t);
  saveOnScreen(db, "kiro", "claude-x", "openai/kiro");
  saveOnScreen(db, "claude-code", "claude-x", "openai/claude-code");
  const reader = databaseReader(db);
  assert.equal(reader.target("claude-x", "kiro"), "openai/kiro");
  reader.readable = false;
  assert.equal(reader.target("claude-x", "claude-code"), "openai/claude-code");
});

test("a table that cannot be read does not hide the other one", (t) => {
  const db = memoryDatabase(t);
  saveOnScreen(db, "codex", "gpt-x", "openai/screen");
  db.exec("DROP TABLE key_value");
  assert.equal(databaseReader(db).target("gpt-x", "codex"), "openai/screen");
});

test("each failure writes one line to the log", (t) => {
  const warn = t.mock.method(console, "warn", () => {});
  const reader = mappingReader({ antigravity: JSON.stringify({ "gemini-x": "openai/saved" }) });
  for (const readable of [true, false, false, true, false]) {
    reader.readable = readable;
    assert.equal(reader.target("gemini-x", "antigravity"), "openai/saved");
  }
  assert.equal(warn.mock.callCount(), 2);
});
