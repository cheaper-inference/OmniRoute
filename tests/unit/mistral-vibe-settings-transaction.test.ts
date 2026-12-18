/**
 * Apply and Reset write two files of the Mistral Vibe home: `config.toml` (the
 * endpoint) and `.env` (the key). Either both change or neither does, and two
 * requests never interleave their halves.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import fsPromises from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mvibe-tx-"));
const TEST_VIBE_HOME = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mvibe-tx-home-"));
const originalEnv = {
  DATA_DIR: process.env.DATA_DIR,
  VIBE_HOME: process.env.VIBE_HOME,
  API_KEY_SECRET: process.env.API_KEY_SECRET,
  JWT_SECRET: process.env.JWT_SECRET,
};

process.env.DATA_DIR = TEST_DATA_DIR;
process.env.VIBE_HOME = TEST_VIBE_HOME;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.API_KEY_SECRET = "mvibe-tx-test-api-secret";
process.env.JWT_SECRET = "mvibe-tx-test-jwt-secret";

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const vibeSettingsRoute = await import("../../src/app/api/cli-tools/vibe-settings/route.ts");
const backupService = await import("../../src/shared/services/backupService.ts");

await settingsDb.updateSettings({ requireLogin: false });

const SETTINGS_URL = "http://127.0.0.1:20128/api/cli-tools/vibe-settings";
const CONFIG_PATH = path.join(TEST_VIBE_HOME, "config.toml");
const ENV_PATH = path.join(TEST_VIBE_HOME, ".env");
const realRename = fsPromises.rename.bind(fsPromises);

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.rmSync(TEST_VIBE_HOME, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  for (const [key, value] of Object.entries(originalEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

test.beforeEach(() => {
  fs.rmSync(CONFIG_PATH, { force: true });
  fs.rmSync(ENV_PATH, { force: true });
});

function readOrNull(filePath: string): string | null {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : null;
}

function apply(baseUrl: string, apiKey: string, model = "devstral-2"): Promise<Response> {
  return vibeSettingsRoute.POST(
    new Request(SETTINGS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ baseUrl, apiKey, model }),
    })
  );
}

function reset(): Promise<Response> {
  return vibeSettingsRoute.DELETE(new Request(SETTINGS_URL, { method: "DELETE" }));
}

/** Make the commit of `.env` fail, as a full disk or a locked file would. */
function failEnvCommit(t: { mock: typeof import("node:test").mock }) {
  t.mock.method(fsPromises, "rename", async (from: fs.PathLike, to: fs.PathLike) => {
    if (String(to) === ENV_PATH) {
      throw Object.assign(new Error("EACCES: permission denied, rename"), { code: "EACCES" });
    }
    return realRename(from, to);
  });
}

test("a first Apply whose .env write fails leaves no config.toml behind", async (t) => {
  failEnvCommit(t);

  const response = await apply("http://127.0.0.1:20128", "omni-key-alpha");

  assert.equal(response.status, 500);
  assert.equal(readOrNull(CONFIG_PATH), null, "the endpoint was not written without its key");
  assert.equal(readOrNull(ENV_PATH), null);
});

test("an Apply whose .env write fails keeps the previous endpoint and key", async (t) => {
  assert.equal((await apply("http://127.0.0.1:20128", "omni-key-alpha")).status, 200);
  const before = { toml: readOrNull(CONFIG_PATH), env: readOrNull(ENV_PATH) };
  assert.match(before.toml ?? "", /127\.0\.0\.1:20128\/v1/);
  failEnvCommit(t);

  const response = await apply("https://tunnel.example", "omni-key-beta");

  assert.equal(response.status, 500);
  assert.equal(readOrNull(CONFIG_PATH), before.toml, "config.toml still names the old endpoint");
  assert.equal(readOrNull(ENV_PATH), before.env, ".env still holds the old key");
});

test("a Reset whose .env write fails keeps the OmniRoute entries", async (t) => {
  assert.equal((await apply("http://127.0.0.1:20128", "omni-key-alpha")).status, 200);
  const before = { toml: readOrNull(CONFIG_PATH), env: readOrNull(ENV_PATH) };
  failEnvCommit(t);

  const response = await reset();

  assert.equal(response.status, 500);
  assert.equal(readOrNull(CONFIG_PATH), before.toml, "the provider entry is still there");
  assert.equal(readOrNull(ENV_PATH), before.env, "and so is its key");
});

test("two Applies in the same instant both succeed", async () => {
  const [first, second] = await Promise.all([
    apply("https://alpha.example", "omni-key-alpha"),
    apply("https://beta.example", "omni-key-beta"),
  ]);

  assert.equal(first.status, 200);
  assert.equal(second.status, 200);
});

test("two Applies at once never pair one request's endpoint with the other's key", async (t) => {
  // Hold the first `.env` commit until the other request has committed its own,
  // or until it is clear that the other request is waiting for its turn.
  let envCommits = 0;
  let otherCommitted: () => void = () => undefined;
  const untilOtherCommitted = new Promise<void>((resolve) => {
    otherCommitted = resolve;
  });
  t.mock.method(fsPromises, "rename", async (from: fs.PathLike, to: fs.PathLike) => {
    if (String(to) !== ENV_PATH) return realRename(from, to);
    envCommits += 1;
    if (envCommits === 1) {
      await Promise.race([untilOtherCommitted, new Promise((resolve) => setTimeout(resolve, 400))]);
      return realRename(from, to);
    }
    await realRename(from, to);
    otherCommitted();
  });
  // The second request arrives while the first is between its two writes.
  const applyShortlyAfter = async (baseUrl: string, apiKey: string) => {
    await new Promise((resolve) => setTimeout(resolve, 25));
    return apply(baseUrl, apiKey);
  };

  const [first, second] = await Promise.all([
    apply("https://alpha.example", "omni-key-alpha"),
    applyShortlyAfter("https://beta.example", "omni-key-beta"),
  ]);

  assert.equal(first.status, 200);
  assert.equal(second.status, 200);
  const toml = readOrNull(CONFIG_PATH) ?? "";
  const env = readOrNull(ENV_PATH) ?? "";
  const endpoint = toml.includes("alpha.example") ? "alpha" : "beta";
  const key = env.includes("omni-key-alpha") ? "alpha" : "beta";
  assert.ok(toml.includes(`${endpoint}.example`));
  assert.ok(env.includes(`omni-key-${key}`));
  assert.equal(key, endpoint, "the endpoint and the key belong to the same request");
});

test("a restored backup brings config.toml back without the key, and the status says so", async () => {
  assert.equal((await apply("http://127.0.0.1:20128", "omni-key-alpha")).status, 200);
  assert.equal((await reset()).status, 200);

  // Newest first: the backup Reset took holds the applied config. The backups
  // route restores through this same service call.
  const [newest] = await backupService.listBackups("mistral-vibe");
  await backupService.restoreBackup("mistral-vibe", newest.id);

  const status = await vibeSettingsRoute.GET(new Request(SETTINGS_URL));
  const body = (await status.json()) as { hasOmniRoute: boolean; apiKeyConfigured: boolean };
  assert.equal(body.hasOmniRoute, true, "config.toml points at OmniRoute again");
  assert.equal(body.apiKeyConfigured, false, "the backup never held the key");
});
