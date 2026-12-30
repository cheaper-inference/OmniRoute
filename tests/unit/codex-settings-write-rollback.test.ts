import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SignJWT } from "jose";

/**
 * Applying Codex settings writes config.toml and then auth.json. If the second
 * write fails, the first must not stay behind: new routing with old auth is a broken pair. The
 * failure is forced with a dangling auth.json symlink (it reads as absent, but the write cannot
 * create its target). A crash between the two writes is not covered.
 */

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omr-codex-rollback-"));
const TEST_HOME = path.join(TEST_ROOT, "fake-home");
const CODEX_DIR = path.join(TEST_HOME, ".codex");
const CONFIG_PATH = path.join(CODEX_DIR, "config.toml");
const AUTH_PATH = path.join(CODEX_DIR, "auth.json");
const DANGLING_TARGET = path.join(TEST_ROOT, "no-such-dir", "target.json");
fs.mkdirSync(CODEX_DIR, { recursive: true });

const originalHome = os.homedir;
const originalDataDir = process.env.DATA_DIR;
const originalJwtSecret = process.env.JWT_SECRET;
const originalWriteFlag = process.env.CLI_ALLOW_CONFIG_WRITES;

os.homedir = () => TEST_HOME;
process.env.DATA_DIR = path.join(TEST_ROOT, "data");
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "codex-rollback-api-secret";
process.env.CLI_ALLOW_CONFIG_WRITES = "true";

const core = await import("../../src/lib/db/core.ts");
const route = await import("../../src/app/api/cli-tools/codex-settings/route.ts");

test.after(() => {
  core.resetDbInstance();
  os.homedir = originalHome;
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
  if (originalJwtSecret === undefined) delete process.env.JWT_SECRET;
  else process.env.JWT_SECRET = originalJwtSecret;
  if (originalWriteFlag === undefined) delete process.env.CLI_ALLOW_CONFIG_WRITES;
  else process.env.CLI_ALLOW_CONFIG_WRITES = originalWriteFlag;
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const post = async () => {
  process.env.JWT_SECRET = "codex-rollback-api-jwt";
  const token = await new SignJWT({ authenticated: true, sub: "codex-rollback-test" })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));
  return route.POST(
    new Request("http://localhost/api/cli-tools/codex-settings", {
      method: "POST",
      headers: { cookie: `auth_token=${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        baseUrl: "http://localhost:20128/api/v1",
        model: "gpt-5.6-sol",
        apiKey: "new-key-value",
      }),
    })
  );
};

const OLD_CONFIG = 'model = "old-model"\n\n[mcp_servers.keep]\ncommand = "keep-me"\n';
const OLD_AUTH = JSON.stringify({ OPENAI_API_KEY: "old-key-value" }, null, 2);
const breakAuthWrite = () => {
  fs.rmSync(AUTH_PATH, { force: true });
  fs.symlinkSync(DANGLING_TARGET, AUTH_PATH);
};
const canBreakAuthWrite = (t: { skip: (m: string) => void }) => {
  if (process.platform !== "win32") return true;
  t.skip("symlinks need privileges on Windows, so the write cannot be made to fail this way");
  return false;
};

test("a failed auth.json write puts config.toml back", async (t) => {
  if (!canBreakAuthWrite(t)) return;
  fs.writeFileSync(CONFIG_PATH, OLD_CONFIG);
  breakAuthWrite();

  const response = await post();

  assert.equal(response.status, 500);
  assert.equal(fs.readFileSync(CONFIG_PATH, "utf8"), OLD_CONFIG, "config.toml must be restored");
  assert.equal(fs.existsSync(DANGLING_TARGET), false, "the failed write must create nothing");
});

test("both files are written when nothing fails", async () => {
  fs.rmSync(AUTH_PATH, { force: true });
  fs.writeFileSync(CONFIG_PATH, OLD_CONFIG);
  fs.writeFileSync(AUTH_PATH, OLD_AUTH);
  // Both start readable by others, so the mode check below proves that the apply narrows them.
  fs.chmodSync(CONFIG_PATH, 0o644);
  fs.chmodSync(AUTH_PATH, 0o644);

  const response = await post();

  assert.equal(response.status, 200);
  assert.match(fs.readFileSync(CONFIG_PATH, "utf8"), /gpt-5\.6-sol/);
  assert.equal(JSON.parse(fs.readFileSync(AUTH_PATH, "utf8")).OPENAI_API_KEY, "new-key-value");
  if (process.platform !== "win32") {
    for (const file of [CONFIG_PATH, AUTH_PATH]) {
      assert.equal(fs.statSync(file).mode & 0o777, 0o600, `${file} must be owner-only`);
    }
  }
});

test("an apply still succeeds when the file mode cannot be changed", async (t) => {
  fs.rmSync(AUTH_PATH, { force: true });
  fs.writeFileSync(CONFIG_PATH, OLD_CONFIG);
  fs.writeFileSync(AUTH_PATH, OLD_AUTH);
  // A file of another user, or a filesystem without modes: the write works, chmod does not.
  const realChmod = fs.promises.chmod;
  let refused = 0;
  t.mock.method(fs.promises, "chmod", async (target: fs.PathLike, mode: fs.Mode) => {
    if (target === CONFIG_PATH || target === AUTH_PATH) {
      refused++;
      throw Object.assign(new Error("operation not permitted"), { code: "EPERM" });
    }
    return realChmod(target, mode);
  });

  const response = await post();

  assert.equal(response.status, 200);
  assert.ok(refused >= 2, "the apply must have met the failing chmod for both files");
  assert.match(fs.readFileSync(CONFIG_PATH, "utf8"), /gpt-5\.6-sol/);
  assert.equal(JSON.parse(fs.readFileSync(AUTH_PATH, "utf8")).OPENAI_API_KEY, "new-key-value");
});

test("a failed write on a first-time setup removes the config.toml it created", async (t) => {
  if (!canBreakAuthWrite(t)) return;
  fs.rmSync(CONFIG_PATH, { force: true });
  breakAuthWrite();

  const response = await post();

  assert.equal(response.status, 500);
  assert.equal(fs.existsSync(CONFIG_PATH), false, "a config.toml that did not exist must not stay");
});
