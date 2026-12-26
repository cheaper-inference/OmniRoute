// A command aimed at another server must never continue on this machine's database, and a refusal
// from this machine's own server must stop the command too.
import assert from "node:assert/strict";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import test from "node:test";
import {
  dataDir,
  fakeServer,
  off,
  omniroute,
  startOver,
  useContext,
} from "./_helpers/cliSandbox.ts";

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createCombo, deleteComboByName, getCombos } = await import("../../src/lib/db/combos.ts");
const { upsertApiKeyProviderConnection } = await import("../../bin/cli/provider-store.mjs");
const { askServer } = await import("../../bin/cli/runtime.mjs");

const here = await fakeServer();
const there = await fakeServer("elsewhere.test");

test.beforeEach(() => startOver(here, there));
test.after(async () => {
  await Promise.all([here.close(), there.close()]);
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** Puts one connection and one combo back in this machine's database. */
async function seed() {
  const db = getDbInstance();
  db.exec("DELETE FROM provider_connections; DELETE FROM key_value WHERE key = 'activeCombo';");
  for (const combo of await getCombos()) await deleteComboByName(String(combo.name));
  upsertApiKeyProviderConnection(db, { provider: "openai", name: "local-key", apiKey: "sk-local" });
  await createCombo({ name: "local-combo", models: [{ model: "openai/gpt-4o-mini" }] });
}

/** Every row of every table. */
function localDatabase() {
  const db = getDbInstance();
  const tables = db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name")
    .all() as { name: string }[];
  return tables.map(({ name }) => [name, db.prepare(`SELECT * FROM "${name}"`).all()]);
}

const COMMANDS: Record<string, string[]> = {
  "keys add": ["keys", "add", "openai", "sk-new"],
  "keys list": ["keys", "list"],
  "keys remove": ["keys", "remove", "openai", "--yes"],
  "providers rotate": [
    "providers",
    "rotate",
    "local-key",
    "--new-key=sk-new",
    "--yes",
    "--skip-test",
  ],
  "combo list": ["combo", "list"],
  "combo create": ["combo", "create", "new-combo", "--models", "openai/gpt-4o-mini"],
  "combo switch": ["combo", "switch", "local-combo"],
  "combo delete": ["combo", "delete", "local-combo", "--yes"],
};
const reads = (command: string) => command.endsWith("list");
const usesCombos = (command: string) => command.startsWith("combo");

/** The ways to choose a server. Each returns what to add to the command line. */
const TARGETS: Record<string, (url: string) => string[]> = {
  "--base-url": (url) => ["--base-url", url],
  "--context": (url) => {
    useContext(url, "default");
    return ["--context", "prod"];
  },
  "current context": (url) => {
    useContext(url);
    return [];
  },
  OMNIROUTE_BASE_URL: (url) => {
    process.env.OMNIROUTE_BASE_URL = url;
    return [];
  },
};

/** The server is up and its routes answer with `status`. */
const routesAnswer = (status: number) => (path: string) => (path === "/api/health" ? 200 : status);

for (const [command, args] of Object.entries(COMMANDS)) {
  test(`${command}: another server that refuses, fails or is off leaves this machine alone`, async () => {
    for (const [how, aimAt] of Object.entries(TARGETS)) {
      for (const status of [403, 404, 500, null]) {
        const message = `${how}, ${status ?? "off"}`;
        await seed();
        const before = localDatabase();
        here.requests.length = there.requests.length = 0;
        there.answer = routesAnswer(status ?? 200);
        const { url } = status ? there : off;
        const result = await omniroute(...args, ...aimAt(url));
        useContext(null);
        delete process.env.OMNIROUTE_BASE_URL;

        assert.notEqual(result.code, 0, message);
        assert.ok(result.err.includes(url), `${message}: must name ${url}, got: ${result.err}`);
        assert.deepEqual(localDatabase(), before, message);
        assert.deepEqual(here.requests, [], message);
        if (usesCombos(command)) {
          if (status) assert.match(result.err, new RegExp(String(status)), message);
        } else {
          // These commands have no route on another server, so nothing goes there, not even a key.
          assert.deepEqual(there.requests, [], message);
          assert.match(result.err, /omniroute providers (add|status|remove|edit)/, message);
        }
      }
    }
  });

  test(`${command}: a refusal or a failure of this machine's server stops the command`, async () => {
    const answers = {
      403: routesAnswer(403),
      500: routesAnswer(500),
      "503 on every path": () => 503,
      // The server has the routes of these commands, so 404 means that its database is another one.
      ...(command.startsWith("keys") ? {} : { 404: routesAnswer(404) }),
    };
    for (const [message, answer] of Object.entries(answers)) {
      await seed();
      const before = localDatabase();
      here.answer = answer;
      const result = await omniroute(...args);

      assert.notEqual(result.code, 0, message);
      assert.match(
        result.err,
        new RegExp(
          `localhost:${here.port}.*${message.slice(0, 3)}|${message.slice(0, 3)}.*localhost:${here.port}`
        ),
        message
      );
      assert.deepEqual(localDatabase(), before, message);
    }
  });

  test(`${command}: continues on this machine's database while its server is off`, async () => {
    await seed();
    const before = localDatabase();
    process.env.PORT = String(off.port);
    const result = await omniroute(...args);

    assert.equal(result.code, 0, result.err);
    if (reads(command)) assert.match(result.out, usesCombos(command) ? /local-combo/ : /openai/);
    else assert.notDeepEqual(localDatabase(), before);
  });
}

for (const command of ["keys add", "keys list", "keys remove"]) {
  test(`${command}: continues here when this machine's server has no such route`, async () => {
    for (const status of [404, 405, 501]) {
      await seed();
      const before = localDatabase();
      here.answer = routesAnswer(status);
      const result = await omniroute(...COMMANDS[command]);

      assert.equal(result.code, 0, `${status}: ${result.err}`);
      if (reads(command)) assert.match(result.out, /openai/);
      else assert.notDeepEqual(localDatabase(), before, String(status));
    }
  });

  test(`${command}: sends --api-key to a server that requires one`, async () => {
    await seed();
    here.answer = (path, { authorization }) => {
      if (path === "/api/health") return 200;
      return authorization === "Bearer sk-mine" ? 404 : 401;
    };
    assert.match((await omniroute(...COMMANDS[command])).err, /answered HTTP 401/);
    const { code, err } = await omniroute("--api-key", "sk-mine", ...COMMANDS[command]);
    assert.equal(code, 0, err);
  });
}

test("a server too busy to answer its health check is not off", async () => {
  here.answer = (path) => (path === "/api/health" ? new Promise<number>(() => {}) : 403);
  for (const command of ["providers rotate", "combo delete"]) {
    await seed();
    const before = localDatabase();
    const { code, err } = await omniroute(...COMMANDS[command]);
    assert.notEqual(code, 0, command);
    assert.match(err, /HTTP 403/, command);
    assert.deepEqual(localDatabase(), before, command);
  }
});

test("a server that breaks the connection is not off", async () => {
  const broken = net.createServer((socket) => socket.destroy());
  await new Promise<void>((resolve) => broken.listen(0, "127.0.0.1", resolve));
  process.env.PORT = String((broken.address() as net.AddressInfo).port);
  for (const command of ["keys remove", "providers rotate", "combo delete"]) {
    await seed();
    const before = localDatabase();
    const { code, err } = await omniroute(...COMMANDS[command]);
    assert.notEqual(code, 0, command);
    assert.match(err, /localhost:\d+ did not answer \(fetch failed: .+\)/, command);
    assert.deepEqual(localDatabase(), before, command);
  }
  broken.close();
});

test("combo switch and combo delete: say which server refused the change", async () => {
  there.answer = (path) => (["/api/health", "/api/combos"].includes(path) ? 200 : 403);
  useContext(there.url);
  for (const command of ["combo switch", "combo delete"]) {
    const { code, err } = await omniroute(...COMMANDS[command]);
    assert.equal(code, 1, command);
    assert.match(err, new RegExp(`Failed to (switch|delete) combo on ${there.url} \\(HTTP 403\\)`));
  }
});

test("no message shows the password that a server's URL can carry", async () => {
  const host = there.url.slice("http://".length);
  const urls = ["s3nh4", "s3 nh4", "s3/nh4", "s3@nh4", "s3\nnh4"].map(
    (p) => `http://me:${p}@${host}`
  );
  const broken = ["http:/me:s3nh4", "me:s3nh4", "me:s3://nh4"].map((start) => `${start}@${host}`);
  for (const url of [...urls, ...broken]) {
    process.env.OMNIROUTE_BASE_URL = url;
    for (const provider of ["openai", "openai-compatible-x"]) {
      const { err } = await omniroute("keys", "add", provider, "sk-x");
      assert.ok(err.includes(host), err);
      assert.doesNotMatch(err, /s3|nh4/);
    }
  }
});

for (const [name, shown] of [
  ["OMNIROUTE_API_KEY", /API key/],
  ["OMNIROUTE_CLI_TOKEN", /OMNIROUTE_CLI_TOKEN/],
] as const) {
  test(`${name} that a request cannot carry stops the command and is not shown`, async () => {
    process.env[name] = "sk-one\nsk-two";
    for (const command of ["keys list", "combo list"]) {
      await seed();
      const { code, all } = await omniroute(...COMMANDS[command]);
      assert.equal(code, 1, all);
      assert.match(all, shown);
      assert.doesNotMatch(all, /sk-one|sk-two/);

      process.env.PORT = String(off.port);
      assert.equal((await omniroute(...COMMANDS[command])).code, 0, "it is not used while off");
      process.env.PORT = String(here.port);
    }
  });
}

test("askServer: another server that fails never means 'continue on this machine'", async () => {
  const ask = (baseUrl: string) => askServer("/some/route", { optionalRoute: true }, { baseUrl });
  there.answer = () => 404;
  await assert.rejects(ask(there.url), /answered HTTP 404/);
  await assert.rejects(ask(off.url), /did not answer \(fetch failed: .*ECONNREFUSED/);
  there.answer = () => new Promise<number>(() => {});
  process.env.OMNIROUTE_HTTP_TIMEOUT_MS = "100";
  await assert.rejects(ask(there.url), /did not answer in time/);
});

test("keys add for a compatible node: needs its server, and says which one failed and how", async () => {
  const add = ["keys", "add", "openai-compatible-chat-x", "sk-new"];
  there.answer = () => 403;
  for (const [url, expected] of [
    [there.url, "answered HTTP 403"],
    [off.url, "did not answer"],
  ]) {
    useContext(url);
    const { code, err } = await omniroute(...add);
    useContext(null);
    assert.equal(code, 1);
    assert.ok(err.includes(`${url} ${expected}`), err);
  }
  process.env.PORT = String(off.port);
  const { code, err } = await omniroute(...add);
  assert.equal(code, 1);
  assert.match(err, /server is offline/);
});

test("sync import: a context that does not exist sends the file to nobody", async () => {
  const backup = path.join(dataDir, "backup.sqlite");
  getDbInstance().prepare("VACUUM INTO ?").run(backup);
  here.requests.length = there.requests.length = 0;
  useContext(there.url);
  const typed = await omniroute("sync", "import", backup, "--context", "nope");
  process.env.OMNIROUTE_CONTEXT = "nope";
  const inherited = await omniroute("sync", "import", backup);
  delete process.env.OMNIROUTE_CONTEXT;
  useContext(null);
  fs.rmSync(backup);
  for (const { code, err } of [typed, inherited]) {
    assert.notEqual(code, 0);
    assert.match(err, /No such context: nope/);
  }
  assert.deepEqual([...here.requests, ...there.requests], []);
});

test("sync import: replaces the target's database, never this machine's", async () => {
  await seed();
  const backup = path.join(dataDir, "backup.sqlite");
  getDbInstance().prepare("VACUUM INTO ?").run(backup);
  const before = localDatabase();
  for (const status of [200, 403, 404, 500, null]) {
    here.requests.length = there.requests.length = 0;
    there.answer = () => status ?? 200;
    useContext(status ? there.url : off.url);
    const { code, all } = await omniroute("sync", "import", backup);
    useContext(null);

    assert.equal(code === 0, status === 200, `${status}: ${all}`);
    assert.deepEqual(localDatabase(), before, String(status));
    assert.deepEqual(here.requests, []);
    assert.equal(there.requests.length, status ? 1 : 0);
  }
});
