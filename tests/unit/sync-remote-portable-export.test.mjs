// #20418 — `omniroute sync remote` asks `GET /api/db-backups/export` for the history-free
// copy (`?portable=true`) for everything it uploads, while the pre-restore safety snapshot
// taken by `pull` stays the complete export (the bundle being imported carries no
// usage/call-log history, so that snapshot is the only copy of it). It also refuses a GitHub
// repository that is not private and a weak password before it asks for that copy. Driven end to
// end with `fetch` stubbed and a fake `rclone` or `gh` on PATH.
import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { Command } from "commander";

// Isolate DATA_DIR before importing the CLI modules: their static import chain reaches
// contexts.mjs, whose module init reads the real config/keychain.
const root = mkdtempSync(join(tmpdir(), "omniroute-sync-portable-"));
const dataDir = join(root, "data");
mkdirSync(dataDir, { recursive: true });
const ORIGINAL_ENV = {
  DATA_DIR: process.env.DATA_DIR,
  OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED: process.env.OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED,
  OMNIROUTE_BASE_URL: process.env.OMNIROUTE_BASE_URL,
  OMNIROUTE_CLI_TOKEN: process.env.OMNIROUTE_CLI_TOKEN,
  OMNIROUTE_API_KEY: process.env.OMNIROUTE_API_KEY,
  OMNIROUTE_REMOTE_SYNC_PASSWORD: process.env.OMNIROUTE_REMOTE_SYNC_PASSWORD,
  FAKE_RCLONE_STORE: process.env.FAKE_RCLONE_STORE,
  FAKE_GH_LOG: process.env.FAKE_GH_LOG,
  FAKE_GH_REPO: process.env.FAKE_GH_REPO,
  PATH: process.env.PATH,
};
process.env.DATA_DIR = dataDir;
process.env.OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED = "1";
process.env.OMNIROUTE_BASE_URL = "http://127.0.0.1:20999";
process.env.OMNIROUTE_CLI_TOKEN = "test-cli-token-sync-remote";
delete process.env.OMNIROUTE_API_KEY;

const { exportSqlitePath, registerSync, runSyncExportSqlite } =
  await import("../../bin/cli/commands/sync.mjs");
const { registerSyncRemote, runSyncRemotePull, runSyncRemotePush } =
  await import("../../bin/cli/commands/sync-remote.mjs");
const { createProgram } = await import("../../bin/cli/program.mjs");

// The remote-sync CLI refuses anything that is not a SQLite file (header + >= 100 bytes).
const SQLITE_BYTES = Buffer.concat([
  Buffer.from("SQLite format 3\u0000", "latin1"),
  Buffer.alloc(4080),
]);

test.after(() => {
  for (const [key, value] of Object.entries(ORIGINAL_ENV)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  rmSync(root, { recursive: true, force: true });
});

/** Stub fetch for the duration of `fn`, answering the export and import routes. Lists the calls. */
async function withStubbedServer(fn) {
  const calls = [];
  const origFetch = globalThis.fetch;
  globalThis.fetch = async (url, init = {}) => {
    const parsed = new URL(String(url));
    calls.push({ method: String(init.method ?? "GET").toUpperCase(), url: parsed });
    if (parsed.pathname === "/api/db-backups/export") {
      return new Response(SQLITE_BYTES, {
        status: 200,
        headers: { "Content-Type": "application/octet-stream" },
      });
    }
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };
  try {
    await fn();
  } finally {
    globalThis.fetch = origFetch;
  }
  return calls;
}

/** The query of each export request, in order. */
function exportQueries(calls) {
  return calls
    .filter((call) => call.url.pathname === "/api/db-backups/export")
    .map((call) => call.url.search);
}

/** A fake `rclone copyto <src> <dst>` backed by one local file ($FAKE_RCLONE_STORE). */
function installFakeRclone() {
  const binDir = join(root, "bin");
  mkdirSync(binDir, { recursive: true });
  const script = join(binDir, "rclone");
  writeFileSync(
    script,
    [
      "#!/bin/sh",
      'case "$2" in',
      '  fake:*) cp "$FAKE_RCLONE_STORE" "$3" ;;',
      '  *) cp "$2" "$FAKE_RCLONE_STORE" ;;',
      "esac",
      "",
    ].join("\n")
  );
  chmodSync(script, 0o755);
  process.env.FAKE_RCLONE_STORE = join(root, "remote-bundle.json");
  process.env.PATH = `${binDir}${delimiter}${ORIGINAL_ENV.PATH ?? ""}`;
  writeFileSync(
    join(dataDir, "remote-sync.json"),
    JSON.stringify({ backend: "rclone", target: "fake:omniroute/bundle.json" })
  );
  process.env.OMNIROUTE_REMOTE_SYNC_PASSWORD = "correct horse battery staple";
}

const CONFIG_FILE = join(dataDir, "remote-sync.json");
const GITHUB_TARGET = "owner/repo:omniroute/bundle.json";
const PRIVATE = '{"private":true,"visibility":"private"}';
/** Answers about a repository that must not receive the backup. An empty one is a failed read. */
const NOT_PRIVATE = [
  '{"private":false,"visibility":"public"}',
  '{"private":true,"visibility":"internal"}',
  '{"private":true}',
  '{"name":"repo"}',
  "not json",
  "",
];

/** A fake `gh api` that says `repository` about owner/repo, takes any upload and logs its calls. */
function installFakeGh(repository) {
  const binDir = join(root, "bin");
  mkdirSync(binDir, { recursive: true });
  const script = join(binDir, "gh");
  writeFileSync(
    script,
    [
      "#!/bin/sh",
      'echo "$*" >> "$FAKE_GH_LOG"',
      'case "$*" in',
      '  *"--method PUT"*) ;;',
      '  *" repos/owner/repo") [ -n "$FAKE_GH_REPO" ] && echo "$FAKE_GH_REPO" ;;',
      "  *) exit 1 ;;",
      "esac",
      "",
    ].join("\n")
  );
  chmodSync(script, 0o755);
  process.env.FAKE_GH_LOG = join(root, "gh.log");
  process.env.FAKE_GH_REPO = repository;
  process.env.PATH = `${binDir}${delimiter}${ORIGINAL_ENV.PATH ?? ""}`;
  rmSync(process.env.FAKE_GH_LOG, { force: true });
}

function ghCalls() {
  return readFileSync(process.env.FAKE_GH_LOG, "utf8").trim().split("\n");
}

/** Runs `fn` at a terminal where each prompt gets the next of `answers`. Lists the unused ones. */
async function withTerminal(answers, fn) {
  const left = [...answers];
  const terminal = Object.assign(new EventEmitter(), {
    isTTY: true,
    resume() {},
    pause() {},
    setEncoding() {},
    setRawMode(isPrompting) {
      if (!isPrompting) return;
      const answer = left.shift();
      setImmediate(() => {
        terminal.emit("data", answer);
        terminal.emit("data", "\r");
      });
    },
  });
  const stdin = Object.getOwnPropertyDescriptor(process, "stdin");
  Object.defineProperty(process, "stdin", { configurable: true, value: terminal });
  try {
    await fn();
  } finally {
    Object.defineProperty(process, "stdin", stdin);
  }
  return left;
}

/** The push must fail with `reason` before it asks the server for the database. */
async function assertPushRefused(reason) {
  const requests = await withStubbedServer(() =>
    assert.rejects(runSyncRemotePush({ opts: {} }), reason)
  );
  assert.deepEqual(requests, []);
}

test("sync remote only runs when asked: configure, push and pull", () => {
  const program = new Command();
  registerSync(program);
  registerSyncRemote(program);
  const sync = program.commands.find((command) => command.name() === "sync");
  const remote = sync.commands.find((command) => command.name() === "remote");
  assert.deepEqual(
    remote.commands.map((command) => command.name()),
    ["configure", "push", "pull"]
  );
  const undescribed = remote.commands.filter((command) => !command.description());
  assert.deepEqual(
    undescribed.map((command) => command.name()),
    []
  );
});

test("the export route path only carries portable=true when asked", () => {
  assert.equal(exportSqlitePath(), "/api/db-backups/export");
  assert.equal(exportSqlitePath({ portable: false }), "/api/db-backups/export");
  assert.equal(exportSqlitePath({ portable: true }), "/api/db-backups/export?portable=true");
});

test("runSyncExportSqlite keeps the complete export by default", async () => {
  const dir = mkdtempSync(join(root, "export-"));
  const calls = await withStubbedServer(async () => {
    assert.equal(await runSyncExportSqlite(join(dir, "full.sqlite")), 0);
    assert.equal(
      await runSyncExportSqlite(join(dir, "portable.sqlite"), {}, { portable: true }),
      0
    );
  });
  assert.deepEqual(exportQueries(calls), ["", "?portable=true"]);
  assert.deepEqual(readFileSync(join(dir, "full.sqlite")), SQLITE_BYTES);
});

test(
  "sync remote push uploads the portable export; pull snapshots the complete one first",
  { skip: process.platform === "win32" && "fake rclone is a POSIX shell script" },
  async () => {
    installFakeRclone();

    const pushCalls = await withStubbedServer(async () => {
      assert.equal(await runSyncRemotePush({ opts: {} }), 0);
    });
    assert.deepEqual(
      exportQueries(pushCalls),
      ["?portable=true"],
      "push must upload the history-free copy"
    );
    const envelope = JSON.parse(readFileSync(process.env.FAKE_RCLONE_STORE, "utf8"));
    assert.equal(envelope.format, 1);

    const pullCalls = await withStubbedServer(async () => {
      assert.equal(await runSyncRemotePull({ opts: {} }), 0);
    });
    assert.deepEqual(
      exportQueries(pullCalls),
      [""],
      "the pre-restore snapshot must be the complete export"
    );
    const snapshots = readdirSync(join(dataDir, "backups"));
    assert.equal(snapshots.length, 1);
    assert.match(snapshots[0], /^pre-remote-restore-\d+\.sqlite$/);
  }
);

// cli-every-command-server.test.ts leaves these commands out: without a configured storage they
// stop before any request.
test(
  "the server typed with --base-url is the only one that push and pull ask",
  { skip: process.platform === "win32" && "fake rclone is a POSIX shell script" },
  async () => {
    installFakeRclone();
    const typed = "https://typed.example";
    const requestsOf = async (name) => {
      const args = ["--base-url", typed, "sync", "remote", name];
      const calls = await withStubbedServer(() =>
        createProgram().parseAsync(args, { from: "user" })
      );
      return calls.map(({ method, url }) => `${method} ${url.origin}${url.pathname}`);
    };

    // OMNIROUTE_BASE_URL names another server in this file.
    assert.notEqual(process.env.OMNIROUTE_BASE_URL, typed);
    assert.deepEqual(await requestsOf("push"), [`GET ${typed}/api/db-backups/export`]);
    assert.deepEqual(await requestsOf("pull"), [
      `GET ${typed}/api/db-backups/export`,
      `POST ${typed}/api/db-backups/import`,
    ]);
  }
);

test(
  "configure saves a GitHub target only when the repository is private",
  { skip: process.platform === "win32" && "fake gh is a POSIX shell script" },
  async () => {
    const configure = () => {
      const program = new Command();
      registerSync(program);
      registerSyncRemote(program);
      const args = ["sync", "remote", "configure", "--backend", "github"];
      return program.parseAsync([...args, "--target", GITHUB_TARGET], { from: "user" });
    };
    rmSync(CONFIG_FILE, { force: true });
    for (const answer of NOT_PRIVATE) {
      installFakeGh(answer);
      await assert.rejects(configure(), /Use a private repository\.$/);
      assert.equal(existsSync(CONFIG_FILE), false, answer);
    }

    installFakeGh(PRIVATE);
    await configure();
    assert.equal(JSON.parse(readFileSync(CONFIG_FILE, "utf8")).target, GITHUB_TARGET);
  }
);

test(
  "push stops before the export unless the repository is private",
  { skip: process.platform === "win32" && "fake gh is a POSIX shell script" },
  async () => {
    writeFileSync(CONFIG_FILE, JSON.stringify({ backend: "github", target: GITHUB_TARGET }));
    process.env.OMNIROUTE_REMOTE_SYNC_PASSWORD = "correct horse battery staple";
    for (const answer of NOT_PRIVATE) {
      installFakeGh(answer);
      await assertPushRefused(/Use a private repository\.$/);
      assert.deepEqual(ghCalls(), ["api --method GET repos/owner/repo"], answer);
    }

    installFakeGh(PRIVATE);
    const requests = await withStubbedServer(async () => {
      assert.equal(await runSyncRemotePush({ opts: {} }), 0);
    });
    assert.deepEqual(exportQueries(requests), ["?portable=true"]);
    const upload = ghCalls().at(-1);
    assert.match(
      upload,
      /^api --method PUT .* repos\/owner\/repo\/contents\/omniroute\/bundle\.json$/
    );
  }
);

test(
  "push refuses a short password, and two typed passwords that differ, before the export",
  { skip: process.platform === "win32" && "fake rclone is a POSIX shell script" },
  async () => {
    installFakeRclone();
    rmSync(process.env.FAKE_RCLONE_STORE, { force: true });
    const [good, short] = ["correct horse battery staple", "eleven-char"];

    process.env.OMNIROUTE_REMOTE_SYNC_PASSWORD = short;
    await assertPushRefused(/at least 12 characters/);

    delete process.env.OMNIROUTE_REMOTE_SYNC_PASSWORD;
    await withTerminal([short], () => assertPushRefused(/at least 12 characters/));
    await withTerminal([good, `${good}!`], () => assertPushRefused(/not the same/));
    assert.equal(existsSync(process.env.FAKE_RCLONE_STORE), false);

    const unused = await withTerminal([good, good], async () => {
      const requests = await withStubbedServer(async () => {
        assert.equal(await runSyncRemotePush({ opts: {} }), 0);
      });
      assert.deepEqual(exportQueries(requests), ["?portable=true"]);
    });
    assert.deepEqual(unused, []);
    assert.equal(existsSync(process.env.FAKE_RCLONE_STORE), true);
  }
);
