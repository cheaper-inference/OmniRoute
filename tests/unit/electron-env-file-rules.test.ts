/**
 * How the desktop app reads env files before it starts its server. Each case runs the real
 * electron/main.js through tests/_helpers/electronMainProbe.cjs, with a temporary home folder.
 */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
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
  messageBoxes: { message: string; detail: string; checkboxLabel: string }[];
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

type Files = { launchEnv?: string; dataEnv?: string; saved?: Record<string, string> };

/** A home folder with the saved secrets and one connection, and a folder to open the app from. */
function createHome(t: test.TestContext, files: Files) {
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
  fs.writeFileSync(path.join(dataDir, "server.env"), lines(files.saved ?? SAVED));
  if (files.launchEnv) fs.writeFileSync(path.join(launchDir, ".env"), files.launchEnv);
  if (files.dataEnv) fs.writeFileSync(path.join(dataDir, ".env"), files.dataEnv);

  return function open(
    options: { env?: Record<string, string>; args?: string[]; from?: string } = {}
  ): Result {
    const { stdout, stderr } = spawnSync(
      process.execPath,
      [PROBE, resources, ...(options.args ?? [])],
      {
        cwd: options.from ?? launchDir,
        env: { PATH: process.env.PATH ?? "", HOME: home, USERPROFILE: home, ...options.env },
        encoding: "utf8",
      }
    );
    const output = stdout + stderr;
    const line = output.split("\n").find((text) => text.startsWith("PROBE "));
    assert.ok(line, output);
    const savedEnv = fs.readFileSync(path.join(dataDir, "server.env"), "utf8");
    return { ...JSON.parse(line.slice(6)), output, savedEnv, dataDir, launchDir };
  };
}

const openApp = (t: test.TestContext, files: Files, env: Record<string, string> = {}) =>
  createHome(t, files)({ env });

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

const LAUNCH_ENV = lines({
  DATA_DIR: "./other-data",
  STORAGE_ENCRYPTION_KEY: "launch-storage-key",
  EXTRA_SETTING: "on",
  API_KEY_SECRET: "",
  REQUIRE_API_KEY: "true",
  LANG: "pt_BR.UTF-8",
});
const NOT_USED = "DATA_DIR, STORAGE_ENCRYPTION_KEY, EXTRA_SETTING";

test("the .env of the folder the app is opened from sets only what the command line accepts", (t) => {
  const result = openApp(t, { launchEnv: LAUNCH_ENV });
  assertSavedSecretsInUse(result);
  assert.equal(result.serverEnv?.EXTRA_SETTING, undefined);
  assert.equal(result.serverEnv?.REQUIRE_API_KEY, "true");
  assert.equal(result.serverEnv?.LANG, "pt_BR.UTF-8");
});

test("a message names the lines that were not used and says where to put them", (t) => {
  const { messageBoxes, dataDir, launchDir } = openApp(t, { launchEnv: LAUNCH_ENV });
  assert.equal(messageBoxes.length, 1);
  const { detail } = messageBoxes[0];
  assert.ok(detail.includes(path.join(launchDir, ".env")), detail);
  assert.ok(detail.includes(`Not used: ${NOT_USED}\n`), detail);
  assert.ok(detail.includes(path.join(dataDir, ".env")), detail);
  assert.ok(detail.includes(`DATA_DIR=${path.join(launchDir, "other-data")}`), detail);
  assert.ok(!detail.includes("launch-storage-key"), detail);
});

test("following the message brings the other data folder and its settings back", (t) => {
  const open = createHome(t, { launchEnv: LAUNCH_ENV });
  const { dataDir, launchDir } = open();
  const otherData = path.join(launchDir, "other-data");
  const moved = LAUNCH_ENV.replace("./other-data", otherData);
  fs.writeFileSync(path.join(dataDir, ".env"), moved);
  const { serverEnv, messageBoxes } = open();
  assert.equal(serverEnv?.DATA_DIR, otherData);
  assert.equal(serverEnv?.STORAGE_ENCRYPTION_KEY, "launch-storage-key");
  assert.equal(serverEnv?.EXTRA_SETTING, "on");
  assert.deepEqual(messageBoxes, []);
});

test("with the storage key only in that .env, nothing is replaced and moving the line is enough", (t) => {
  const launchEnv = "STORAGE_ENCRYPTION_KEY=launch-storage-key\n";
  const open = createHome(t, { launchEnv, saved: { JWT_SECRET: "saved-jwt-secret" } });
  const first = open();
  assert.equal(first.serverEnv, null);
  assert.equal(first.savedEnv, "JWT_SECRET=saved-jwt-secret\n");
  assert.equal(first.messageBoxes.length, 1);
  fs.writeFileSync(path.join(first.dataDir, ".env"), launchEnv);
  const second = open();
  assert.equal(second.serverEnv?.STORAGE_ENCRYPTION_KEY, "launch-storage-key");
  assert.equal(second.serverEnv?.JWT_SECRET, "saved-jwt-secret");
});

test("with the login secret only in that .env, a new one is used until the line is moved", (t) => {
  const launchEnv = "JWT_SECRET=launch-jwt-secret\n";
  const saved = { STORAGE_ENCRYPTION_KEY: "saved-storage-key" };
  const open = createHome(t, { launchEnv, saved });
  const first = open();
  assert.ok(first.serverEnv?.JWT_SECRET);
  assert.notEqual(first.serverEnv?.JWT_SECRET, "launch-jwt-secret");
  assert.ok(first.messageBoxes[0].detail.includes("Not used: JWT_SECRET\n"));
  fs.writeFileSync(path.join(first.dataDir, ".env"), launchEnv);
  assert.equal(open().serverEnv?.JWT_SECRET, "launch-jwt-secret");
});

test("REQUIRE_API_KEY=false is a line not used, and the message says it can only be turned on", (t) => {
  const { messageBoxes, serverEnv } = openApp(t, { launchEnv: "REQUIRE_API_KEY=false\n" });
  assert.equal(serverEnv?.REQUIRE_API_KEY, undefined);
  const { detail } = messageBoxes[0];
  assert.ok(detail.includes("Not used: REQUIRE_API_KEY\n"), detail);
  assert.ok(detail.includes("it can only turn on REQUIRE_API_KEY and set the language,"), detail);
});

test("the message stays away once the person asks, until other lines are left out", (t) => {
  const open = createHome(t, { launchEnv: LAUNCH_ENV });
  const first = open({ env: { PROBE_TICK_CHECKBOX: "1" } });
  assert.equal(first.messageBoxes.length, 1);
  assert.deepEqual(open().messageBoxes, []);
  fs.appendFileSync(path.join(first.launchDir, ".env"), "ANOTHER_SETTING=on\n");
  assert.equal(open().messageBoxes.length, 1);
});

test("without windows the names go to the log only", (t) => {
  const result = createHome(t, { launchEnv: LAUNCH_ENV })({ args: ["--headless"] });
  assertSavedSecretsInUse(result);
  assert.deepEqual(result.messageBoxes, []);
  assert.ok(result.output.includes(NOT_USED), result.output);
});

test("no message when every line of that .env is accepted or empty", (t) => {
  const launchEnv = lines({ LANG: "pt_BR.UTF-8", JWT_SECRET: "" });
  assert.deepEqual(openApp(t, { launchEnv }).messageBoxes, []);
});

test("no message about a line the process environment already sets", (t) => {
  const launchEnv = "DATA_DIR=./other-data\n";
  const result = createHome(t, { launchEnv })({ env: { DATA_DIR: "./third" } });
  assert.equal(result.serverEnv?.DATA_DIR, path.join(result.launchDir, "third"));
  assert.deepEqual(result.messageBoxes, []);
});

test("opened from the data folder, its .env sets every key", (t) => {
  const open = createHome(t, { dataEnv: "EXTRA_SETTING=on\n" });
  const result = open({ from: open().dataDir });
  assert.equal(result.serverEnv?.EXTRA_SETTING, "on");
  assert.deepEqual(result.messageBoxes, []);
});

test("the package ships the command line's rules where the app loads them from", () => {
  const { build } = JSON.parse(
    fs.readFileSync(path.join(ROOT, "electron", "package.json"), "utf8")
  );
  const shipped = new Map<string, string>(
    build.extraResources.map(({ from, to }: { from: string; to: string }) => [
      path.join("resources", to),
      path.join(ROOT, "electron", from),
    ])
  );
  const pending = [path.join("resources", "app.asar", "lib", "envFileRules.js")];
  shipped.set(pending[0], path.join(ROOT, "electron", "lib", "envFileRules.js"));
  const seen: string[] = [];
  while (pending.length > 0) {
    const packaged = pending.pop() as string;
    const source = shipped.get(packaged);
    assert.ok(source, `${packaged} is not in the package`);
    seen.push(path.relative(ROOT, source));
    for (const [, file] of fs.readFileSync(source, "utf8").matchAll(/"(\.\.?\/[^"]+\.mjs)"/g)) {
      pending.push(path.join(path.dirname(packaged), file));
    }
  }
  assert.ok(seen.includes(path.join("bin", "cli", "utils", "untrustedCwdEnv.mjs")));
});
