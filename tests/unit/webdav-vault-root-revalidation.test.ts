// The WebDAV file service (scripts/dev/webdav-handler.mjs) reads the vault root from the
// database on every request, outside the settings route that validates it when it is saved.
// These tests pin two rules of the service itself:
//   - the saved root is judged again on every request: a root saved before a rule existed
//     (a private home folder, a folder that overlaps the data directory) or a folder that was
//     later replaced by a link is answered with 403 and never served;
//   - a symbolic link stored in the vault cannot lead a request out of the vault.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import type { AddressInfo } from "node:net";
import { createRequire } from "node:module";

const FAKE_HOME = fs.mkdtempSync(path.join(os.tmpdir(), "omni-webdav-reval-home-"));
const OUTSIDE = fs.mkdtempSync(path.join(os.tmpdir(), "omni-webdav-reval-outside-"));
const SCRATCH = fs.mkdtempSync(path.join(os.tmpdir(), "omni-webdav-reval-data-"));
const ORIGINAL_ENV = {
  DATA_DIR: process.env.DATA_DIR,
  HOME: process.env.HOME,
  USERPROFILE: process.env.USERPROFILE,
};

// os.homedir() follows $HOME on POSIX and %USERPROFILE% on Windows: every "home" folder used
// below lives in a throwaway directory, never in the real home.
process.env.HOME = FAKE_HOME;
process.env.USERPROFILE = FAKE_HOME;

const handler = await import("../../scripts/dev/webdav-handler.mjs");
const { isDeniedRootDirectory } = await import("../../src/lib/deniedRootDirectories.ts");

const TEST_USER = "obsidian";
const TEST_PASS = "revalidation-test-password";
const AUTH = "Basic " + Buffer.from(TEST_USER + ":" + TEST_PASS).toString("base64");
const PREFIX = "/api/v1/webdav";

const SSH_DIR = path.join(FAKE_HOME, ".ssh");
const ORDINARY_VAULT = path.join(FAKE_HOME, "Documents", "vault");
const KEYS_LINK = path.join(FAKE_HOME, "Documents", "keys-link");
fs.mkdirSync(SSH_DIR, { recursive: true });
fs.writeFileSync(path.join(SSH_DIR, "id_ed25519"), "PRIVATE-KEY-MATERIAL");
fs.mkdirSync(path.join(ORDINARY_VAULT, "notes"), { recursive: true });
fs.writeFileSync(path.join(ORDINARY_VAULT, "notes", "ok.md"), "inside the vault");
fs.writeFileSync(path.join(ORDINARY_VAULT, "notes", "move-me.md"), "stays where it is");
fs.writeFileSync(path.join(OUTSIDE, "secret.txt"), "OUTSIDE-SECRET");

/** Create a link; false on a platform (or account) that cannot create one. */
function tryLink(target: string, link: string, type: "dir" | "file"): boolean {
  try {
    fs.symlinkSync(target, link, type);
    return true;
  } catch {
    return false;
  }
}

const LINKS_AVAILABLE =
  tryLink(SSH_DIR, KEYS_LINK, "dir") &&
  tryLink(path.join(ORDINARY_VAULT, "notes"), path.join(ORDINARY_VAULT, "inner"), "dir") &&
  tryLink(OUTSIDE, path.join(ORDINARY_VAULT, "out-dir"), "dir") &&
  tryLink(path.join(OUTSIDE, "secret.txt"), path.join(ORDINARY_VAULT, "out-file.md"), "file") &&
  tryLink(path.join(OUTSIDE, "missing.txt"), path.join(ORDINARY_VAULT, "dangling.md"), "file");
const NO_LINKS = LINKS_AVAILABLE ? false : "this platform cannot create symbolic links";

/** A data directory whose database enables the file service for \`vaultPath\`. */
function createDataDir(name: string, vaultPath: string | ((dataDir: string) => string)): string {
  const dataDir = path.join(SCRATCH, name);
  fs.mkdirSync(dataDir, { recursive: true });
  const Database = createRequire(import.meta.url)("better-sqlite3");
  const db = new Database(path.join(dataDir, "storage.sqlite"));
  db.exec(
    "CREATE TABLE IF NOT EXISTS key_value (namespace TEXT NOT NULL, key TEXT NOT NULL, value TEXT NOT NULL, PRIMARY KEY (namespace, key));"
  );
  const upsert = db.prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)"
  );
  const root = typeof vaultPath === "string" ? vaultPath : vaultPath(dataDir);
  upsert.run("obsidian", "webdav_enabled", JSON.stringify(true));
  upsert.run("obsidian", "webdav_username", JSON.stringify(TEST_USER));
  upsert.run("obsidian", "webdav_password", JSON.stringify(TEST_PASS));
  upsert.run("obsidian", "vault_path", JSON.stringify(root));
  db.close();
  return dataDir;
}

const server = http.createServer((req, res) => {
  handler.maybeHandleWebdav(req, res).then((handled: boolean) => {
    if (!handled) {
      res.writeHead(404);
      res.end();
    }
  });
});

test.before(async () => {
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
});

test.after(() => {
  server.closeAllConnections();
  server.close();
  for (const dir of [FAKE_HOME, OUTSIDE, SCRATCH]) {
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
  for (const [key, value] of Object.entries(ORIGINAL_ENV)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

/** One authenticated request through the real handler, against the database in \`dataDir\`. */
function request(
  dataDir: string,
  method: string,
  resource: string,
  headers: Record<string, string> = {},
  body?: string
): Promise<{ status: number; body: string }> {
  process.env.DATA_DIR = dataDir;
  handler.clearWebdavRateLimits();
  const { port } = server.address() as AddressInfo;
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        host: "127.0.0.1",
        port,
        method,
        path: PREFIX + resource,
        headers: { Authorization: AUTH, ...headers },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () =>
          resolve({ status: res.statusCode ?? 0, body: Buffer.concat(chunks).toString("utf8") })
        );
      }
    );
    req.on("error", reject);
    req.end(body);
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. The saved root is judged again on every request
// ─────────────────────────────────────────────────────────────────────────────

test("an ordinary vault is still served", async () => {
  const dataDir = createDataDir("ordinary", ORDINARY_VAULT);
  const res = await request(dataDir, "GET", "/notes/ok.md");
  assert.equal(res.status, 200);
  assert.equal(res.body, "inside the vault");
});

test("a vault saved under a private home folder is not served", async () => {
  const dataDir = createDataDir("saved-private-folder", SSH_DIR);

  const read = await request(dataDir, "GET", "/id_ed25519");
  assert.equal(read.status, 403);
  assert.ok(!read.body.includes("PRIVATE-KEY-MATERIAL"));

  const list = await request(dataDir, "PROPFIND", "/", { Depth: "1" });
  assert.equal(list.status, 403);
  assert.ok(!list.body.includes("id_ed25519"));

  const write = await request(dataDir, "PUT", "/authorized_keys", {}, "ssh-ed25519 AAAA intruder");
  assert.equal(write.status, 403);
  assert.equal(fs.existsSync(path.join(SSH_DIR, "authorized_keys")), false);
});

test("the refusal of a saved root never echoes the folder", async () => {
  const dataDir = createDataDir("saved-private-folder-message", SSH_DIR);
  const res = await request(dataDir, "GET", "/id_ed25519");
  assert.equal(res.status, 403);
  assert.ok(!res.body.includes(FAKE_HOME));
  assert.ok(!res.body.includes(".ssh"));
});

test(
  "a saved vault that became a link into a private home folder is not served",
  { skip: NO_LINKS },
  async () => {
    const dataDir = createDataDir("saved-link", KEYS_LINK);
    const read = await request(dataDir, "GET", "/id_ed25519");
    assert.equal(read.status, 403);
    assert.ok(!read.body.includes("PRIVATE-KEY-MATERIAL"));
  }
);

test("a saved vault that is the data directory is not served", async () => {
  const dataDir = createDataDir("saved-data-dir", (dir) => dir);
  const read = await request(dataDir, "GET", "/storage.sqlite");
  assert.equal(read.status, 403);
  assert.ok(!read.body.startsWith("SQLite format 3"));
});

test("a saved vault that contains the data directory is not served", async () => {
  const dataDir = createDataDir(path.join("saved-parent", "data"), (dir) => path.dirname(dir));
  const read = await request(dataDir, "GET", "/data/storage.sqlite");
  assert.equal(read.status, 403);
  assert.ok(!read.body.startsWith("SQLite format 3"));
});

test("isDeniedVaultRoot: same verdict as isDeniedRootDirectory (src/lib/deniedRootDirectories.ts)", () => {
  const candidates = [
    "/",
    FAKE_HOME,
    FAKE_HOME + path.sep,
    path.dirname(FAKE_HOME),
    SSH_DIR,
    path.join(FAKE_HOME, ".config", "autostart"),
    path.join(FAKE_HOME, ".aws"),
    path.join(FAKE_HOME, "Documents"),
    ORDINARY_VAULT,
    path.join(ORDINARY_VAULT, ".obsidian"),
    path.join(FAKE_HOME, "Library", "LaunchAgents"),
    path.join(FAKE_HOME, "Library", "Mobile Documents", "vault"),
    path.join(FAKE_HOME, "AppData", "Roaming"),
    KEYS_LINK,
    OUTSIDE,
    SCRATCH,
    "/etc",
    "/etc/ssh",
    "/usr/local/bin",
    "/var/lib/app",
    "/root",
    "/srv/vault",
  ];
  for (const candidate of candidates) {
    assert.equal(
      handler.isDeniedVaultRoot(candidate),
      isDeniedRootDirectory(candidate),
      "verdicts diverged for " + candidate
    );
  }
  assert.equal(handler.isDeniedVaultRoot(SSH_DIR), true);
  assert.equal(handler.isDeniedVaultRoot(FAKE_HOME), true);
  assert.equal(handler.isDeniedVaultRoot(ORDINARY_VAULT), false);
});

// ─────────────────────────────────────────────────────────────────────────────
// 2. A link stored in the vault cannot lead a request out of it
// ─────────────────────────────────────────────────────────────────────────────

test("a link that stays inside the vault keeps working", { skip: NO_LINKS }, async () => {
  const dataDir = createDataDir("links-inside", ORDINARY_VAULT);
  const res = await request(dataDir, "GET", "/inner/ok.md");
  assert.equal(res.status, 200);
  assert.equal(res.body, "inside the vault");
});

test("reads through a link that leaves the vault are refused", { skip: NO_LINKS }, async () => {
  const dataDir = createDataDir("links-read", ORDINARY_VAULT);
  for (const resource of ["/out-dir/secret.txt", "/out-file.md"]) {
    const res = await request(dataDir, "GET", resource);
    assert.equal(res.status, 403, resource);
    assert.ok(!res.body.includes("OUTSIDE-SECRET"), resource);
  }
  const list = await request(dataDir, "PROPFIND", "/out-dir/", { Depth: "1" });
  assert.equal(list.status, 403);
  assert.ok(!list.body.includes("secret.txt"));
});

test("writes through a link that leaves the vault are refused", { skip: NO_LINKS }, async () => {
  const dataDir = createDataDir("links-write", ORDINARY_VAULT);

  const put = await request(dataDir, "PUT", "/out-dir/new.txt", {}, "written outside");
  assert.equal(put.status, 403);
  assert.equal(fs.existsSync(path.join(OUTSIDE, "new.txt")), false);

  const overwrite = await request(dataDir, "PUT", "/out-file.md", {}, "overwritten");
  assert.equal(overwrite.status, 403);
  assert.equal(fs.readFileSync(path.join(OUTSIDE, "secret.txt"), "utf8"), "OUTSIDE-SECRET");

  const dangling = await request(dataDir, "PUT", "/dangling.md", {}, "written outside");
  assert.equal(dangling.status, 403);
  assert.equal(fs.existsSync(path.join(OUTSIDE, "missing.txt")), false);

  const mkcol = await request(dataDir, "MKCOL", "/out-dir/sub");
  assert.equal(mkcol.status, 403);
  assert.equal(fs.existsSync(path.join(OUTSIDE, "sub")), false);

  const remove = await request(dataDir, "DELETE", "/out-dir/secret.txt");
  assert.equal(remove.status, 403);
  assert.equal(fs.existsSync(path.join(OUTSIDE, "secret.txt")), true);
});

test(
  "MOVE to a destination that leaves the vault through a link is refused",
  { skip: NO_LINKS },
  async () => {
    const dataDir = createDataDir("links-move", ORDINARY_VAULT);
    const res = await request(dataDir, "MOVE", "/notes/move-me.md", {
      Destination: PREFIX + "/out-dir/moved.md",
    });
    assert.equal(res.status, 403);
    assert.equal(fs.existsSync(path.join(OUTSIDE, "moved.md")), false);
    assert.equal(fs.existsSync(path.join(ORDINARY_VAULT, "notes", "move-me.md")), true);
  }
);

test(
  "COPY to a destination that leaves the vault through a link is refused",
  { skip: NO_LINKS },
  async () => {
    const dataDir = createDataDir("links-copy", ORDINARY_VAULT);
    const res = await request(dataDir, "COPY", "/notes/move-me.md", {
      Destination: PREFIX + "/out-dir/copied.md",
    });
    assert.equal(res.status, 403);
    assert.equal(fs.existsSync(path.join(OUTSIDE, "copied.md")), false);
  }
);

test(
  "COPY of a folder into itself is refused when a link leads to it",
  { skip: NO_LINKS },
  async () => {
    const folder = path.join(ORDINARY_VAULT, "itself");
    fs.mkdirSync(folder);
    const linkedVault = path.join(SCRATCH, "vault-link");
    fs.symlinkSync(ORDINARY_VAULT, linkedVault, "dir");
    fs.symlinkSync(folder, path.join(ORDINARY_VAULT, "to-itself"), "dir");

    for (const [name, vault, destination] of [
      ["copy-linked-vault", linkedVault, "/itself/new/inside"],
      ["copy-inner-link", ORDINARY_VAULT, "/to-itself/new/inside"],
    ]) {
      const dataDir = createDataDir(name, vault);
      const res = await request(dataDir, "COPY", "/itself", { Destination: PREFIX + destination });
      assert.equal(res.status, 403, name);
      assert.deepEqual(fs.readdirSync(folder), [], name);
    }

    fs.rmSync(path.join(ORDINARY_VAULT, "to-itself"));
    fs.rmSync(folder, { recursive: true });
  }
);

test("a folder copy does not bring in what its links point to", { skip: NO_LINKS }, async () => {
  const dataDir = createDataDir("links-copy-folder", ORDINARY_VAULT);
  const folder = path.join(ORDINARY_VAULT, "with-link");
  fs.mkdirSync(folder);
  fs.symlinkSync(path.join(OUTSIDE, "secret.txt"), path.join(folder, "link.md"), "file");

  const copy = await request(dataDir, "COPY", "/with-link", { Destination: PREFIX + "/copied" });
  assert.equal(copy.status, 201);
  const copied = path.join(ORDINARY_VAULT, "copied", "link.md");
  assert.equal(fs.lstatSync(copied).isSymbolicLink(), true);
  assert.equal((await request(dataDir, "GET", "/copied/link.md")).status, 403);

  fs.rmSync(folder, { recursive: true });
  fs.rmSync(path.join(ORDINARY_VAULT, "copied"), { recursive: true });
});

test("PROPFIND does not list links that leave the vault", { skip: NO_LINKS }, async () => {
  const dataDir = createDataDir("links-list", ORDINARY_VAULT);
  const res = await request(dataDir, "PROPFIND", "/", { Depth: "1" });
  assert.equal(res.status, 207);
  assert.ok(res.body.includes(PREFIX + "/notes/"), "ordinary folder listed");
  assert.ok(res.body.includes(PREFIX + "/inner/"), "link that stays inside listed");
  for (const hidden of ["out-dir", "out-file.md", "dangling.md"]) {
    assert.ok(!res.body.includes(hidden), hidden + " must not be listed");
  }
});
