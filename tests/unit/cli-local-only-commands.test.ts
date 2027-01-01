// Commands that can only act on this machine. With another server typed on the command line they
// must refuse. With one that comes from the environment or from the current context they act here,
// as they always did, and say so: otherwise nobody could start their own server or recover the
// password with a remote context on.
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  capture,
  createProgram,
  dataDir,
  fakeServer,
  off,
  omniroute,
  startOver,
  useContext,
} from "./_helpers/cliSandbox.ts";

const { openOmniRouteDb, readManagementPasswordState } = await import("../../bin/cli/sqlite.mjs");
const { upsertApiKeyProviderConnection } = await import("../../bin/cli/provider-store.mjs");
const { runResetEncryptedColumns } =
  await import("../../bin/cli/commands/reset-encrypted-columns.mjs");
const { writePidFile } = await import("../../bin/cli/utils/pid.mjs");

const here = await fakeServer();
const there = await fakeServer("elsewhere.test");

test.beforeEach(() => startOver(here, there));
test.after(async () => {
  await Promise.all([here.close(), there.close()]);
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const COMMANDS = [
  "serve",
  "stop",
  "restart",
  "setup",
  "providers list",
  "providers test x",
  "providers test-all",
  "providers validate",
  "auth export",
  "backup",
  "backup create",
  "backup auto enable",
  "backup auto disable",
  "backup auto status",
  "restore x",
  "update",
  "uninstall",
  "doctor",
  "status",
];

/** Runs the command line with the command's own action replaced: `acted` says if it was reached. */
async function attempt(line: string, ...options: string[]) {
  const program = createProgram();
  const args = line.split(" ").filter(Boolean);
  const command = (args.length ? args : ["serve"]).reduce(
    (parent, name) => parent.commands.find((child) => child.name() === name) ?? parent,
    program
  );
  let acted = false;
  command.action(() => {
    acted = true;
  });
  const result = await capture(() =>
    program.parseAsync(["node", "omniroute", ...args, ...options])
  );
  assert.deepEqual([...here.requests, ...there.requests], []);
  const { code, out, err } = result;
  return { acted, code, out, err };
}

/** Runs `body` with a server that nobody typed, in each way the CLI can inherit one. */
async function inherited(body: (how: string) => Promise<void>) {
  useContext(there.url);
  await body("current context");
  useContext(there.url, "default");
  process.env.OMNIROUTE_CONTEXT = "prod";
  await body("OMNIROUTE_CONTEXT");
  delete process.env.OMNIROUTE_CONTEXT;
  useContext(null);
  process.env.OMNIROUTE_BASE_URL = there.url;
  await body("OMNIROUTE_BASE_URL");
  delete process.env.OMNIROUTE_BASE_URL;
}

for (const line of ["", ...COMMANDS]) {
  const command = line.replace(/ x$/, "") || "serve";

  test(`omniroute ${line}: refuses another server typed on the command line`, async () => {
    useContext(there.url, "default");
    for (const target of [
      ["--context", "prod"],
      ["--base-url", there.url],
      [`--base-url=${there.url}`],
    ]) {
      const { acted, code, out, err } = await attempt(line, ...target);
      const message = `${target.join(" ")}: ${err}`;
      assert.equal(acted, false, message);
      assert.equal(code, 2, message);
      assert.equal(out, "", message);
      assert.ok(err.includes(`\`omniroute ${command}\``) && err.includes(there.url), message);
      assert.ok(err.includes(`--base-url http://localhost:${here.port}`), message);
    }
  });

  test(`omniroute ${line}: acts here, and says so, when nobody typed the other server`, async () => {
    await inherited(async (how) => {
      const { acted, code, err } = await attempt(line);
      assert.equal(acted, true, how);
      assert.equal(code, 0, how);
      assert.equal(err.split("\n").length, 1, `${how}: one line, got ${err}`);
      assert.ok(
        err.includes(`\`omniroute ${command}\``) && err.includes(there.url),
        `${how}: ${err}`
      );
    });
  });

  test(`omniroute ${line}: says nothing when the target is this machine`, async () => {
    const thisMachine = ["--base-url", `http://localhost:${here.port}`];
    assert.deepEqual(await attempt(line), { acted: true, code: 0, out: "", err: "" });
    await inherited(async (how) => {
      assert.deepEqual(
        await attempt(line, ...thisMachine),
        { acted: true, code: 0, out: "", err: "" },
        how
      );
    });
  });
}

test("a typed context that does not exist stops them all", async () => {
  useContext(there.url, "default");
  for (const line of COMMANDS) {
    const { acted, code, err } = await attempt(line, "--context", "nope");
    assert.equal(acted, false, line);
    assert.notEqual(code, 0, line);
    assert.match(err, /No such context: nope/, line);
  }
  const { code, out, err } = await capture(() =>
    runResetEncryptedColumns(["reset-encrypted-columns", "--force", "--context", "nope"])
  );
  assert.equal(code, 2);
  assert.equal(out, "");
  assert.match(err, /^No such context: nope[^\n]*$/);
  useContext(null);
});

test("omniroute setup opencode keeps its own use of --base-url", async () => {
  const { acted, code, err } = await attempt("setup opencode", "--base-url", there.url);
  assert.deepEqual({ acted, code, err }, { acted: true, code: 0, err: "" });
});

test("a typed context wins over the environment", async () => {
  useContext(there.url, "default");
  process.env.OMNIROUTE_BASE_URL = `http://localhost:${here.port}`;
  process.env.OMNIROUTE_CONTEXT = "prod";
  const typed = ["--context", "prod"];
  const reset = await capture(() =>
    runResetEncryptedColumns(["reset-encrypted-columns", "--force", ...typed])
  );
  assert.equal(reset.code, 2, reset.all);
  for (const line of COMMANDS) {
    const { acted, code, err } = await attempt(line, ...typed);
    assert.deepEqual({ acted, code }, { acted: false, code: 2 }, line);
    assert.ok(err.includes(there.url), `${line}: ${err}`);
  }
});

test("the command suggested for the other server goes to the same one", async () => {
  const suggestion = ({ err }: { err: string }) => /For that server, run: `(.+)`/.exec(err)?.[1];
  const removeKey = ["keys", "remove", "openai", "--yes"];
  const url = `--base-url ${there.url}`;
  useContext(there.url, "default");
  for (const typed of ["--context prod", url, `${url} --context prod`]) {
    const target = typed.split(" ");
    assert.equal(
      suggestion(await omniroute(...removeKey, ...target)),
      `omniroute providers remove <connection> ${typed}`
    );
    assert.equal(
      suggestion(await attempt("setup", ...target)),
      `omniroute providers add <provider> ${typed}`
    );
  }
  useContext(there.url);
  assert.equal(
    suggestion(await omniroute(...removeKey)),
    "omniroute providers remove <connection>"
  );

  const names = { produção: "produção", "my server": '"my server"', a$b: "<context>" };
  const contexts = Object.fromEntries(Object.keys(names).map((n) => [n, { baseUrl: there.url }]));
  fs.writeFileSync(path.join(dataDir, "config.json"), JSON.stringify({ version: 1, contexts }));
  for (const [name, shown] of Object.entries(names)) {
    assert.equal(
      suggestion(await attempt("setup", "--context", name)),
      `omniroute providers add <provider> --context ${shown}`
    );
  }
});

test("an option without its value, as an empty variable leaves it, is refused", async () => {
  assert.equal((await attempt("setup", "--context", "")).acted, false);
  assert.equal((await attempt("uninstall", "--context", "--yes")).acted, false);
  for (const typed of [
    ["--context"],
    ["--context", "--force"],
    ["--context="],
    ["--base-url", " "],
    ["--force", "--base-url"],
  ]) {
    const { code, err } = await capture(() =>
      runResetEncryptedColumns(["reset-encrypted-columns", ...typed])
    );
    assert.equal(code, 2, typed.join(" "));
    assert.match(err, /need a value/);
  }
});

test("the hints leave out the password of a URL", async () => {
  process.env.OMNIROUTE_BASE_URL = `http://me:s3nh4@localhost:${here.port}`;
  const { err } = await attempt("setup", "--base-url", there.url.replace("//", "//me:s3nh4@"));
  assert.ok(err.includes(`providers add <provider> --base-url ${there.url}`), err);
  assert.ok(err.includes(`For this machine, use: --base-url http://localhost:${here.port}`), err);
});

/** Puts one connection in this machine's database. */
async function seedConnection(apiKey = "sk-local") {
  const { db } = await openOmniRouteDb();
  const { id } = upsertApiKeyProviderConnection(db, { provider: "cohere", name: "mine", apiKey });
  db.close();
  return id;
}

test("providers test and test-all ask this machine's server, not the inherited one", async () => {
  const id = await seedConnection();
  for (const line of ["providers test mine", "providers test-all"]) {
    await inherited(async (how) => {
      here.requests.length = 0;
      const { out } = await omniroute(...line.split(" "));
      // The CLI has no probe of its own for this provider, so the server that is up runs the test.
      assert.deepEqual(here.requests, ["GET /api/health", `POST /api/providers/${id}/test`], how);
      assert.deepEqual(there.requests, [], how);
      assert.match(out, /FAIL.* mine/, how);
    });
  }
});

/** A backup called b1 over live settings that are newer. */
function seedBackup() {
  const backup = path.join(dataDir, "backups", "omniroute-backup-b1");
  fs.mkdirSync(backup, { recursive: true });
  fs.writeFileSync(path.join(backup, "settings.json"), "from the backup");
  fs.writeFileSync(path.join(dataDir, "settings.json"), "live");
}
const settings = () => fs.readFileSync(path.join(dataDir, "settings.json"), "utf8");

test("restore needs this machine's server off, whatever the inherited one says", async () => {
  seedBackup();
  useContext(off.url);
  const refused = await omniroute("restore", "b1", "--yes");
  assert.equal(refused.code, 1, refused.all);
  assert.ok(refused.err.includes(`localhost:${here.port}`), refused.err);
  assert.equal(settings(), "live");

  useContext(there.url);
  process.env.PORT = String(off.port);
  const restored = await omniroute("restore", "b1", "--yes");
  assert.equal(restored.code, 0, restored.all);
  assert.equal(settings(), "from the backup");
  // The warning comes before anything is replaced.
  assert.ok(restored.all.startsWith("`omniroute restore` acts on this machine"), restored.all);
  assert.deepEqual(there.requests, []);
});

test("restore sees this machine's server on any of its ports, also busy or failing", async () => {
  seedBackup();
  process.env.PORT = String(off.port);
  process.env.DASHBOARD_PORT = String(here.port);
  for (const answer of [() => 200, () => 503, () => new Promise<number>(() => {})]) {
    here.answer = answer;
    const { code, err } = await omniroute("restore", "b1", "--yes");
    assert.equal(code, 1, err);
    assert.ok(err.includes(`server is running (http://localhost:${here.port})`), err);
    assert.equal(settings(), "live");
  }
});

test("restore stops for a server that can be a tunnel, and says how to go on", async () => {
  seedBackup();
  process.env.PORT = String(off.port);
  useContext(here.url);
  const refused = await omniroute("restore", "b1", "--yes");
  assert.equal(refused.code, 1, refused.all);
  assert.match(refused.err, new RegExp(`A server answers at ${here.url}\\.`));
  assert.doesNotMatch(refused.err, /This machine's server is running/);
  assert.equal(settings(), "live");

  const [option, url] = /--base-url \S+(?= if)/.exec(refused.err)![0].split(" ");
  const restored = await omniroute("restore", "b1", "--yes", option, url);
  assert.equal(restored.code, 0, restored.all);
  assert.equal(settings(), "from the backup");
});

test("restore goes on when OMNIROUTE_CONTEXT names a context that does not exist", async () => {
  seedBackup();
  process.env.PORT = String(off.port);
  process.env.OMNIROUTE_CONTEXT = "nope";
  const { code, all } = await omniroute("restore", "b1", "--yes");
  assert.equal(code, 0, all);
  assert.equal(settings(), "from the backup");
});

test("restore sees this machine's server by its PID file", async () => {
  seedBackup();
  const script = path.join(dataDir, "server.mjs");
  fs.writeFileSync(script, "setInterval(() => {}, 1000); console.log('up');");
  const server = spawn(process.execPath, [script]);
  await once(server.stdout, "data");
  writePidFile("server", server.pid);
  process.env.PORT = String(off.port);
  const { code, err } = await omniroute("restore", "b1", "--yes");
  server.kill();
  fs.rmSync(path.join(dataDir, "server"), { recursive: true });

  assert.equal(code, 1, err);
  assert.ok(err.includes(`PID ${server.pid}`), err);
  assert.equal(settings(), "live");
});

const TYPED = [
  ["--context", "prod"],
  ["--context=prod"],
  ["--base-url", there.url],
  [`--base-url=${there.url}`],
];

test("reset-encrypted-columns has the same limit", async () => {
  const id = await seedConnection();
  const storedKey = async (value?: string) => {
    const { db } = await openOmniRouteDb();
    if (value)
      db.prepare("UPDATE provider_connections SET api_key = ? WHERE id = ?").run(value, id);
    const row = db.prepare("SELECT api_key FROM provider_connections WHERE id = ?").get(id);
    db.close();
    return (row as { api_key: string | null }).api_key;
  };
  const reset = (...options: string[]) =>
    capture(() => runResetEncryptedColumns(["reset-encrypted-columns", "--force", ...options]));

  await storedKey("enc:v1:mine");
  useContext(there.url, "default");
  for (const target of TYPED) {
    const { code, out, err } = await reset(...target);
    assert.equal(code, 2, `${target}: ${err}`);
    assert.equal(out, "");
    assert.ok(err.includes(there.url), err);
    assert.equal(await storedKey(), "enc:v1:mine");
  }
  await inherited(async (how) => {
    await storedKey("enc:v1:mine");
    const { code, err } = await reset();
    assert.equal(code, 0, `${how}: ${err}`);
    assert.equal(
      err,
      `\`omniroute reset-encrypted-columns\` acts on this machine, not on ${there.url}.`
    );
    assert.equal(await storedKey(), null, how);
  });
});

test("reset-password has the same limit, from omniroute and from its own binary", async () => {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const { db, dbPath } = await openOmniRouteDb();
  const forget = () => db.exec("DELETE FROM key_value WHERE key = 'password'");
  const run = (args: string[]) =>
    spawnSync(process.execPath, args, {
      cwd: root,
      encoding: "utf8",
      env: {
        ...process.env,
        HOME: dataDir,
        STORAGE_ENCRYPTION_KEY: "0".repeat(64),
        OMNIROUTE_CLI_SKIP_REPO_ENV: "1",
        OMNIROUTE_NO_UPDATE_NOTIFIER: "1",
      },
      input: "NewPass123\n",
      timeout: 60_000,
    });
  for (const binary of [["bin/omniroute.mjs", "reset-password"], ["bin/reset-password.mjs"]]) {
    forget();
    useContext(there.url, "default");
    for (const target of [TYPED[0], TYPED[3]]) {
      const { status, stdout, stderr } = run([...binary, ...target]);
      assert.equal(status, 2, stdout + stderr);
      assert.ok(stderr.includes(there.url), stderr);
      assert.equal((await readManagementPasswordState(dbPath)).hasPassword, false);
    }
    useContext(there.url);
    const { status, stdout, stderr } = run(binary);
    assert.equal(status, 0, stdout + stderr);
    assert.ok(stderr.includes(`acts on this machine, not on ${there.url}.`), stderr);
    assert.equal((await readManagementPasswordState(dbPath)).hasPassword, true);
  }
  db.close();
});
