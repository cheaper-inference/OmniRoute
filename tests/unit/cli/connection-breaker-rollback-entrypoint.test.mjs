import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";
import { spawnSync } from "node:child_process";
import test from "node:test";
import {
  CONNECTION_BREAKER_MIGRATION_VERSION as version,
  CONNECTION_BREAKER_MIGRATION_NAME as name,
} from "../../../bin/cli/connectionBreakerDowngrade.mjs";

const script = fileURLToPath(new URL("../../../bin/rollback.sh", import.meta.url));
const tool = fileURLToPath(
  new URL("../../../bin/cli/connectionBreakerRollback.mjs", import.meta.url)
);
const marker = `${version}_${name}.sql`;
const oldKey = "openai::conn::account";
const newKey =
  "v2:conn:u16:" +
  ["openai", "account"].map((f) => Buffer.from(f, "utf16le").toString("base64url")).join(":");

const mock = `#!/usr/bin/env node
const fs = require("node:fs"), p = require("node:path"), cp = require("node:child_process");
const [command, ...a] = process.argv.slice(1);
const root = process.env.FIXTURE, data = p.join(root, "data");
const source = "sha256:" + "a".repeat(64), target = "sha256:" + "b".repeat(64);
const file = x => p.join(root, x);
const stopped = () => fs.existsSync(file("stopped"));
const stop = () => { if (!process.env.WONT_STOP) fs.writeFileSync(file("stopped"), ""); };
const log = (...m) => fs.appendFileSync(file("steps"), m.join(" ") + "\\n");
const artifact = (v, marker) => JSON.stringify({ name:"omniroute", version:v, marker, uid:1000, gid:1000 });
const out = x => console.log(x);
const assertReversed = () => {
  const db=new (require("node:sqlite").DatabaseSync)(file("data/storage.sqlite"),{readOnly:true});
  try {
    if(db.prepare("SELECT state FROM domain_circuit_breakers WHERE name = 'openai::conn::account'").get()?.state!=="OPEN" ||
       db.prepare("SELECT count(*) AS n FROM _omniroute_migrations").get().n!==0) process.exit(26);
  } finally { db.close(); }
};
if (p.basename(command) === "pm2") {
  if (a[0] === "jlist") out(JSON.stringify([{ name:"omniroute", pid:stopped()?0:321,
    pm2_env:{ pm_exec_path:file("global/omniroute/bin/omniroute.mjs"), DATA_DIR:process.env.WRONG_STORE?file("decoy"):data, status:stopped()?"stopped":"online" } }]));
  else if (a[0] === "stop") { log("stop"); stop(); }
  else if (a[0] === "restart") { if (!stopped()) process.exit(20); log("start"); }
  else process.exit(90);
} else if (p.basename(command) === "npm") {
  if (a[0] === "root") out(file("global"));
  else if (a[0] === "pack") {
    const dest = a[a.indexOf("--pack-destination")+1];
    fs.copyFileSync(file("target.tgz"), p.join(dest, "omniroute-3.8.55.tgz"));
  } else if (a[0] === "install") {
    if (!stopped() || p.basename(a[2])!=="omniroute-3.8.55.tgz") process.exit(21);
    assertReversed();
    log("install");
    if (!process.env.WRONG_INSTALLED) {
      fs.writeFileSync(file("global/omniroute/package.json"), artifact("3.8.55", false));
      for (const f of fs.readdirSync(file("global/omniroute/src/lib/db/migrations"))) {
        fs.unlinkSync(file("global/omniroute/src/lib/db/migrations/"+f));
      }
    }
  }
  else process.exit(91);
} else if (p.basename(command) === "docker") {
  if (a[0] === "compose") {
    if (a.includes("ps")) out("a".repeat(12));
    else if (a.includes("config")) out(JSON.stringify({services:{"omniroute-prod":{
      image:"omniroute:prod",environment:{DATA_DIR:"/app/data"},
      volumes:[{type:"volume",source:"prod",target:"/app/data"}]}},volumes:{prod:{name:process.env.WRONG_STORE?"other-data":"prod-data"}}}));
    else if (a.includes("stop")) { log("stop"); stop(); }
    else if (a.includes("up")) { if (!stopped()) process.exit(22); log("start"); }
    else process.exit(92);
  } else if (a[0] === "inspect") {
    const f = a[a.indexOf("--format")+1];
    if (f.includes("Mounts")) out(JSON.stringify([{Destination:"/app/data",Type:"volume",RW:true,Name:"prod-data"}]));
    else if (f.includes("Env")) out("DATA_DIR=/app/data");
    else if (f.includes("Running")) out(stopped() ? "false" : "true");
    else if (f.includes(".Image")) out(source);
    else if (f.includes("Config.User")) out("node");
    else process.exit(93);
  } else if (a[0] === "image") out(a.includes("{{.Config.User}}") ? "node" : target);
  else if (a[0] === "ps") { if (process.env.PEER_RUNNING) out("b".repeat(12)); }
  else if (a[0] === "tag") {
    if (!stopped() || a[1]!==target) process.exit(23);
    assertReversed();
    log("tag");
  }
  else if (a[0] === "run") {
    if (a.includes("-e")) out(a.includes(source) ? artifact("3.8.56",true) : artifact(process.env.WRONG_TARGET ? "3.8.54" : "3.8.55",false));
    else if (a.includes("snapshot") || a.includes("reverse")) {
      if (!stopped() || !a.includes("type=volume,source=prod-data,target=/app/data") ||
         !a.includes(source) || !a.includes("/app/bin/cli/connectionBreakerRollback.mjs")) process.exit(24);
      const operation = a.includes("snapshot") ? "snapshot" : "reverse";
      log(operation);
      if (operation === "snapshot" && process.env.FAIL_SNAPSHOT) process.exit(31);
      const child = cp.spawnSync(process.execPath,[process.env.TOOL,operation,file("data/storage.sqlite"),...a.slice(-2)],{ stdio:"inherit" });
      process.exit(child.status ?? 25);
    } else process.exit(94);
  } else process.exit(95);
} else process.exit(96);
`;

function fixture(t, collision) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "omni-rollback-entrypoint-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const make = (name) => fs.mkdirSync(path.join(root, name), { recursive: true });
  for (const dir of [
    "mocks",
    "data",
    "decoy",
    "global/omniroute/bin",
    "global/omniroute/src/lib/db/migrations",
    "target/package/src/lib/db/migrations",
  ])
    make(dir);
  const write = (name, body, opts) => fs.writeFileSync(path.join(root, name), body, opts);
  write("mocks/control", mock, { mode: 0o700 });
  // Fail only the mock npm orchestration's snapshot command when requested.
  // The normal path still executes the actual Node CLI.
  write(
    "mocks/node",
    '#!/usr/bin/env bash\nif [[ "${1:-}" = "$TOOL" && "${2:-}" = "snapshot" ]]; then\n  echo snapshot >> "$FIXTURE/steps"\n  if [[ -n "${FAIL_SNAPSHOT:-}" ]]; then exit 31; fi\nfi\nexec "$REAL_NODE" "$@"\n',
    { mode: 0o700 }
  );
  for (const cmd of ["npm", "pm2", "docker"])
    fs.symlinkSync("control", path.join(root, "mocks", cmd));
  write("global/omniroute/package.json", JSON.stringify({ name: "omniroute", version: "3.8.56" }));
  write("global/omniroute/bin/omniroute.mjs", "");
  write("global/omniroute/src/lib/db/migrations/" + marker, "");
  write("target/package/package.json", JSON.stringify({ name: "omniroute", version: "3.8.55" }));
  write("target/package/src/lib/db/migrations/001_initial.sql", "");
  const archived = spawnSync("tar", [
    "-czf",
    path.join(root, "target.tgz"),
    "-C",
    path.join(root, "target"),
    "package",
  ]);
  assert.equal(archived.status, 0, archived.stderr?.toString());
  const filename = path.join(root, "data/storage.sqlite");
  const db = new DatabaseSync(filename);
  db.exec(`
    CREATE TABLE _omniroute_migrations (version TEXT PRIMARY KEY, name TEXT NOT NULL);
    CREATE TABLE domain_circuit_breakers (name TEXT PRIMARY KEY, state TEXT NOT NULL, failure_count INTEGER, last_failure_time INTEGER, options TEXT);
    CREATE TABLE provider_connections (id TEXT PRIMARY KEY, provider TEXT NOT NULL);
    CREATE TABLE provider_nodes (id TEXT PRIMARY KEY);
  `);
  db.prepare("INSERT INTO _omniroute_migrations VALUES (?,?)").run(version, name);
  db.prepare("INSERT INTO domain_circuit_breakers VALUES (?,'OPEN',5,19,'{}')").run(newKey);
  if (collision)
    db.prepare("INSERT INTO domain_circuit_breakers VALUES (?,'CLOSED',0,0,'{}')").run(oldKey);
  db.close();
  const decoy = path.join(root, "decoy", "storage.sqlite");
  fs.mkdirSync(path.dirname(decoy), { recursive: true });
  fs.copyFileSync(filename, decoy);
  return { root, filename, decoy };
}

function run(f, method, overrides = {}) {
  return spawnSync(
    "bash",
    [
      script,
      "3.8.55",
      "--yes",
      "--method",
      method,
      ...(method === "npm" ? ["--data-dir", path.join(f.root, "data")] : []),
    ],
    {
      encoding: "utf8",
      env: {
        // Keep the running interpreter reachable alongside the fixture command wrappers.
        PATH: [path.join(f.root, "mocks"), path.dirname(process.execPath), "/usr/bin", "/bin"].join(
          ":"
        ),
        HOME: f.root,
        DATA_DIR: path.dirname(f.decoy),
        FIXTURE: f.root,
        TOOL: tool,
        REAL_NODE: process.execPath,
        ...overrides,
      },
    }
  );
}

function readBack(f) {
  const db = new DatabaseSync(f.filename, { readOnly: true });
  try {
    return [
      db
        .prepare("SELECT name,state FROM domain_circuit_breakers ORDER BY name")
        .all()
        .map((x) => [x.name, x.state]),
      db.prepare("SELECT count(*) AS n FROM _omniroute_migrations").get().n,
    ];
  } finally {
    db.close();
  }
}

function snapshotBack(f) {
  const data = path.dirname(f.filename);
  const directories = fs
    .readdirSync(data)
    .filter((entry) => entry.startsWith("breaker-rollback-snapshot-"));
  assert.equal(directories.length, 1, "exactly one retained snapshot");
  const directory = path.join(data, directories[0]);
  const snapshot = path.join(directory, "storage.sqlite");
  assert.equal(fs.statSync(directory).mode & 0o777, 0o700);
  assert.equal(fs.statSync(snapshot).mode & 0o777, 0o600);
  return readBack({ filename: snapshot });
}

function steps(f) {
  const file = path.join(f.root, "steps");
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8").trim().split("\n") : [];
}

for (const method of ["npm", "docker"]) {
  test(`${method} entrypoint stops, reverses real disposable SQLite, and starts only after commit`, (t) => {
    const f = fixture(t, false);
    const result = run(f, method);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /"status":"reversed"/);
    assert.deepEqual(readBack(f), [[[oldKey, "OPEN"]], 0]);
    assert.deepEqual(readBack({ filename: f.decoy }), [[[newKey, "OPEN"]], 1]);
    assert.deepEqual(snapshotBack(f), [[[newKey, "OPEN"]], 1]);
    assert.deepEqual(
      steps(f),
      method === "npm"
        ? ["stop", "snapshot", "install", "start"]
        : ["stop", "snapshot", "reverse", "tag", "start"]
    );
  });
  test(`${method} entrypoint never installs, retags or starts after a rejected conversion`, (t) => {
    const f = fixture(t, true);
    const before = readBack(f);
    const result = run(f, method);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /overwrite/);
    assert.deepEqual(readBack(f), before);
    assert.deepEqual(snapshotBack(f), before);
    assert.deepEqual(
      steps(f),
      method === "npm" ? ["stop", "snapshot"] : ["stop", "snapshot", "reverse"]
    );
  });
  test(`${method} aborts without conversion when snapshot creation fails`, (t) => {
    const f = fixture(t, false);
    const before = readBack(f);
    const result = run(f, method, { FAIL_SNAPSHOT: "1" });
    assert.notEqual(result.status, 0);
    assert.deepEqual(readBack(f), before);
    assert.deepEqual(readBack({ filename: f.decoy }), before);
    assert.deepEqual(steps(f), ["stop", "snapshot"]);
  });
  test(`${method} entrypoint refuses to touch SQLite if the service stays running`, (t) => {
    const f = fixture(t, false);
    const before = readBack(f);
    const result = run(f, method, { WONT_STOP: "1" });
    assert.notEqual(result.status, 0);
    assert.deepEqual(readBack(f), before);
    assert.deepEqual(steps(f), ["stop"]);
  });
}
test("Docker verifies target artifact version before stopping the service", (t) => {
  const f = fixture(t, false);
  const result = run(f, "docker", { WRONG_TARGET: "1" });
  assert.notEqual(result.status, 0);
  assert.deepEqual(steps(f), []);
});
test("Docker refuses reversal when another running container mounts the data volume", (t) => {
  const f = fixture(t, false);
  const before = readBack(f);
  const result = run(f, "docker", { PEER_RUNNING: "1" });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /another running container/);
  assert.deepEqual(readBack(f), before);
  assert.deepEqual(steps(f), ["stop"]);
});

test("npm never restarts if install does not materialize the verified target", (t) => {
  const f = fixture(t, false);
  const result = run(f, "npm", { WRONG_INSTALLED: "1" });
  assert.notEqual(result.status, 0);
  assert.deepEqual(steps(f), ["stop", "snapshot", "install"]);
  assert.deepEqual(snapshotBack(f), [[[newKey, "OPEN"]], 1]);
  assert.deepEqual(readBack(f), [[[oldKey, "OPEN"]], 0]);
});

for (const method of ["npm", "docker"]) {
  test(`${method} refuses when the runtime and selected rollback stores differ`, (t) => {
    const f = fixture(t, false);
    const before = readBack(f);
    const result = run(f, method, { WRONG_STORE: "1" });
    assert.notEqual(result.status, 0);
    assert.deepEqual(steps(f), []);
    assert.deepEqual(readBack(f), before);
    assert.deepEqual(readBack({ filename: f.decoy }), before);
  });
}

test("the CLI accepts the migration ledger already present in 3.8.56", (t) => {
  const f = fixture(t, false);
  const db = new DatabaseSync(f.filename);
  try {
    db.prepare("INSERT INTO _omniroute_migrations VALUES (?,?)").run(
      "20261216183000",
      "persistent_responses"
    );
  } finally {
    db.close();
  }
  const result = spawnSync(process.execPath, [tool, "reverse", f.filename, "3.8.57", "3.8.56"], {
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(readBack(f), [[[oldKey, "OPEN"]], 1]);
});

test("snapshot contains committed SQLite WAL state without modifying the source", (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "omni-rollback-snapshot-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const filename = path.join(root, "storage.sqlite");
  const db = new DatabaseSync(filename);
  try {
    db.exec("PRAGMA journal_mode=WAL; PRAGMA wal_autocheckpoint=0;");
    db.exec("CREATE TABLE example (value TEXT); INSERT INTO example VALUES ('committed');");
    assert.ok(fs.statSync(filename + "-wal").size > 0);
    const result = spawnSync(process.execPath, [tool, "snapshot", filename, "3.8.56", "3.8.55"], {
      encoding: "utf8",
    });
    assert.equal(result.status, 0, result.stderr);
    const directory = fs
      .readdirSync(root)
      .find((entry) => entry.startsWith("breaker-rollback-snapshot-"));
    assert.ok(directory);
    const snapshot = new DatabaseSync(path.join(root, directory, "storage.sqlite"), {
      readOnly: true,
    });
    try {
      assert.equal(snapshot.prepare("SELECT value FROM example").get().value, "committed");
      assert.equal(db.prepare("SELECT value FROM example").get().value, "committed");
    } finally {
      snapshot.close();
    }
  } finally {
    db.close();
  }
});
