/**
 * How the desktop app reads env files before it starts its server. Each case runs the real
 * electron/main.js through tests/_helpers/electronMainProbe.cjs, with a temporary home folder.
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const PROBE = path.join(ROOT, "tests", "_helpers", "electronMainProbe.cjs");

const SAVED = {
  JWT_SECRET: "saved-jwt-secret",
  STORAGE_ENCRYPTION_KEY: "saved-storage-key",
  API_KEY_SECRET: "saved-api-key-secret",
};
const lines = (values: Record<string, string>) =>
  Object.entries(values)
    .map(([key, value]) => `${key}=${value}\n`)
    .join("");

type Result = {
  serverEnv: Record<string, string> | null;
  messageBoxes: { title: string; message: string; detail: string }[];
  error?: string;
  output: string;
  savedEnv: string;
  dataDir: string;
  launchDir: string;
};

function createDatabase(dir: string, apiKey: string) {
  fs.mkdirSync(dir, { recursive: true });
  const db = new DatabaseSync(path.join(dir, "storage.sqlite"));
  db.exec(
    "CREATE TABLE provider_connections (access_token TEXT, refresh_token TEXT, api_key TEXT, id_token TEXT)"
  );
  db.prepare("INSERT INTO provider_connections (api_key) VALUES (?)").run(apiKey);
  db.close();
}

/** Opens the app from `launchDir`, with the saved secrets and one connection in the data folder. */
function openApp(
  t: test.TestContext,
  files: { launchEnv?: string; dataEnv?: string; otherDatabase?: string },
  env: Record<string, string> = {},
  args: string[] = []
): Result {
  const tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-desktop-env-")));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
  const home = path.join(tmp, "home");
  const dataDir = path.join(home, ".omniroute");
  const launchDir = path.join(tmp, "launch");
  const resources = path.join(tmp, "resources");
  fs.mkdirSync(launchDir, { recursive: true });
  fs.mkdirSync(path.join(resources, "app"), { recursive: true });
  fs.writeFileSync(path.join(resources, "app", "server.js"), "");
  createDatabase(dataDir, "enc:v1:00:00:00");
  fs.writeFileSync(path.join(dataDir, "server.env"), lines(SAVED));
  if (files.launchEnv) fs.writeFileSync(path.join(launchDir, ".env"), files.launchEnv);
  if (files.dataEnv) fs.writeFileSync(path.join(dataDir, ".env"), files.dataEnv);
  if (files.otherDatabase) createDatabase(path.join(launchDir, files.otherDatabase), "plain");

  const output = execFileSync(process.execPath, [PROBE, resources, ...args], {
    cwd: launchDir,
    env: { PATH: process.env.PATH ?? "", HOME: home, USERPROFILE: home, ...env },
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  const line = output.split("\n").find((text) => text.startsWith("PROBE "));
  assert.ok(line, output);
  const savedEnv = fs.readFileSync(path.join(dataDir, "server.env"), "utf8");
  return { ...JSON.parse(line.slice(6)), output, savedEnv, dataDir, launchDir };
}

function assertSavedSecretsInUse(result: Result) {
  assert.equal(result.error, undefined);
  assert.ok(result.serverEnv, `the server was not started\n${result.output}`);
  assert.equal(result.serverEnv.DATA_DIR, result.dataDir);
  for (const [key, value] of Object.entries(SAVED)) assert.equal(result.serverEnv[key], value, key);
  assert.equal(result.savedEnv, lines(SAVED));
}

const EMPTY = lines({ JWT_SECRET: "", STORAGE_ENCRYPTION_KEY: "", API_KEY_SECRET: "" });

test("the package ships every module that main.js loads from its own folder", () => {
  const main = fs.readFileSync(path.join(ROOT, "electron", "main.js"), "utf8");
  const { build } = JSON.parse(
    fs.readFileSync(path.join(ROOT, "electron", "package.json"), "utf8")
  );
  const loaded = [...main.matchAll(/require\("\.\/([^"]+)"\)/g)].map((match) => `${match[1]}.js`);
  assert.ok(loaded.includes("lib/envFileRules.js"));
  assert.deepEqual(
    loaded.filter((file) => !build.files.includes(file)),
    []
  );
});

test("with no .env, the server gets the saved secrets", (t) => {
  assertSavedSecretsInUse(openApp(t, {}));
});

test("empty values in the data folder's .env do not replace the saved secrets", (t) => {
  assertSavedSecretsInUse(openApp(t, { dataEnv: EMPTY }));
});

test("empty values in the .env of the folder the app is opened from do not replace them", (t) => {
  assertSavedSecretsInUse(openApp(t, { launchEnv: EMPTY }));
});

test("empty values in the process environment do not replace them", (t) => {
  assertSavedSecretsInUse(openApp(t, {}, { JWT_SECRET: "", API_KEY_SECRET: "" }));
});

test("a value set in the data folder's .env still wins over the saved one", (t) => {
  const result = openApp(t, { dataEnv: "API_KEY_SECRET=from-data-env\nEXTRA_SETTING=on\n" });
  assert.equal(result.serverEnv?.API_KEY_SECRET, "from-data-env");
  assert.equal(result.serverEnv?.EXTRA_SETTING, "on");
  assert.equal(result.savedEnv, lines(SAVED));
});
