import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { createRequire, isBuiltin } from "node:module";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import bcrypt from "bcryptjs";
import { buildSync } from "esbuild";
import {
  assembleStandalone,
  EXTRA_MODULE_ENTRIES,
  syncStandaloneExtraModules,
} from "../../../scripts/build/assembleStandalone.mjs";
import { verifyResetPasswordCommand } from "../../../scripts/build/build-next-isolated.mjs";

// The Docker image has no source tree: /app is the assembled standalone output. The self-host
// guide recovers a lost dashboard password with `docker exec -it omniroute node
// bin/reset-password.mjs`, so that file has to be in the output and run there on its own.

const REPOSITORY = fileURLToPath(new URL("../../../", import.meta.url));
const COMMAND = path.join("bin", "reset-password.mjs");
const PASSWORD = "a-new-password-1";
const BUN = path.join(REPOSITORY, "node_modules", ".bin", "bun");

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-reset-standalone-"));
const project = path.join(tmp, "project");
const image = path.join(tmp, "image");
const withoutDriver = path.join(tmp, "image-without-driver");
const links = ["bin", "src"].map((name) => path.join(project, name));
const silent = { log() {} };

function standaloneFixture(root: string) {
  const distDir = path.join(root, ".build", "next");
  fs.mkdirSync(path.join(distDir, "standalone"), { recursive: true });
  fs.writeFileSync(path.join(distDir, "standalone", "server.js"), "// fixture\n");
  return distDir;
}

/** What the Dockerfile adds after the assembly: the whole better-sqlite3 package. */
function copyBetterSqlite3(root: string) {
  const source = path.join(REPOSITORY, "node_modules", "better-sqlite3");
  fs.cpSync(source, path.join(root, "node_modules", "better-sqlite3"), {
    recursive: true,
    filter: (file) => !["deps", "src"].includes(path.relative(source, file)),
  });
}

before(() => {
  const distDir = standaloneFixture(project);
  for (const link of links) {
    fs.symlinkSync(path.join(REPOSITORY, path.basename(link)), link, "junction");
  }
  fs.cpSync(
    path.join(REPOSITORY, "node_modules", "bcryptjs"),
    path.join(project, "node_modules", "bcryptjs"),
    { recursive: true }
  );
  assembleStandalone({ projectRoot: project, distDir, outDir: image });
  fs.cpSync(image, withoutDriver, { recursive: true });
  copyBetterSqlite3(image);
});

after(() => {
  // Drop the links to the checkout before the recursive removal.
  for (const link of links) fs.rmSync(link, { force: true });
  fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** Run the assembled command against a new data directory, with nothing else in reach. */
function resetPassword(root: string, runtime = process.execPath) {
  const run = fs.mkdtempSync(path.join(tmp, "run-"));
  const dataDir = path.join(run, "data");
  const home = path.join(run, "home");
  fs.mkdirSync(dataDir);
  fs.mkdirSync(home);
  const Database = createRequire(import.meta.url)("better-sqlite3");
  const dbPath = path.join(dataDir, "storage.sqlite");
  const seeded = new Database(dbPath);
  seeded.pragma("journal_mode = WAL");
  seeded.exec(
    "CREATE TABLE key_value (namespace TEXT NOT NULL, key TEXT NOT NULL, value TEXT NOT NULL, PRIMARY KEY (namespace, key))"
  );
  seeded
    .prepare("INSERT INTO key_value VALUES ('settings', 'password', ?)")
    .run(JSON.stringify(bcrypt.hashSync("the-lost-password", 4)));
  seeded.close();

  const child = spawnSync(runtime, [COMMAND, "--password-stdin"], {
    cwd: root,
    env: { PATH: process.env.PATH, DATA_DIR: dataDir, HOME: home, USERPROFILE: home },
    input: PASSWORD,
    encoding: "utf8",
    timeout: 60_000,
  });

  const db = new Database(dbPath, { readonly: true });
  const settings = Object.fromEntries(
    db
      .prepare("SELECT key, value FROM key_value WHERE namespace = 'settings'")
      .all()
      .map((row: { key: string; value: string }) => [row.key, JSON.parse(row.value)])
  );
  db.close();
  return { child, dataDir, home, settings, output: `${child.stdout}\n${child.stderr}` };
}

test("every import of the assembled reset command is in the output or in the image", () => {
  // Bundling the assembled file follows its imports: a relative one that is missing fails here.
  const { metafile } = buildSync({
    absWorkingDir: image,
    entryPoints: [`./${COMMAND}`],
    bundle: true,
    format: "esm",
    platform: "node",
    packages: "external",
    metafile: true,
    write: false,
  });
  const external = Object.values(metafile.inputs)
    .flatMap((input) => input.imports)
    .filter((entry) => entry.external && !isBuiltin(entry.path) && !entry.path.startsWith("bun:"));
  // A static import has to resolve or the command does not start. The dynamic ones are optional
  // packages the command can run without, except the SQLite driver the image is built with.
  const packages = external
    .filter((entry) => entry.kind === "import-statement" || entry.path === "better-sqlite3")
    .map((entry) => entry.path);
  assert.ok(packages.includes("bcryptjs"), "the static imports must be visible here");
  assert.ok(packages.includes("better-sqlite3"), "the SQLite driver import must be visible here");

  const shipped = new Set(
    EXTRA_MODULE_ENTRIES.filter((entry) => entry.dest[0] === "node_modules").map((entry) =>
      entry.dest.slice(1).join("/")
    )
  );
  const dockerfile = fs.readFileSync(path.join(REPOSITORY, "Dockerfile"), "utf8");
  for (const [, name] of dockerfile.matchAll(
    /^COPY .*--from=builder \/app\/node_modules\/\S+ \.\/node_modules\/(\S+)$/gm
  )) {
    shipped.add(name);
  }
  assert.deepEqual(
    packages.filter((name) => !shipped.has(name)),
    [],
    "add the package to EXTRA_MODULE_ENTRIES"
  );
});

test("the assembled reset command changes the password without the source tree", async () => {
  const { child, dataDir, home, settings, output } = resetPassword(image);
  assert.equal(child.status, 0, output);
  assert.match(child.stdout, /Password reset successfully/);
  assert.ok(await bcrypt.compare(PASSWORD, settings.password), "the new password must verify");
  assert.equal(await bcrypt.compare("the-lost-password", settings.password), false);
  assert.equal(settings.requireLogin, true);
  assert.equal(settings.setupComplete, true);

  // It is a leaf command: no server module may start and leave files behind.
  assert.deepEqual(fs.readdirSync(home), []);
  assert.deepEqual(
    fs.readdirSync(dataDir).filter((name) => !name.startsWith("storage.sqlite")),
    []
  );
});

test("the assembled reset command falls back to node:sqlite when better-sqlite3 is absent", async () => {
  const { child, settings, output } = resetPassword(withoutDriver);
  assert.equal(child.status, 0, output);
  assert.ok(await bcrypt.compare(PASSWORD, settings.password), output);
});

test("the assembled reset command runs under Bun, the runtime of the -bun images", async () => {
  // Those images remove better-sqlite3 and link `node` to Bun.
  const { child, settings, output } = resetPassword(withoutDriver, BUN);
  assert.equal(child.status, 0, output);
  assert.ok(await bcrypt.compare(PASSWORD, settings.password), output);
});

test("the build-next-isolated copy path writes the same reset command", async () => {
  const outDir = path.join(tmp, "image-async");
  fs.mkdirSync(outDir);
  await syncStandaloneExtraModules(project, fs.promises, silent, outDir);
  assert.deepEqual(
    fs.readFileSync(path.join(outDir, COMMAND)),
    fs.readFileSync(path.join(image, COMMAND))
  );
});

test("the assembly fails when the reset command imports a file that does not exist", async () => {
  const broken = path.join(tmp, "broken");
  const distDir = standaloneFixture(broken);
  fs.mkdirSync(path.join(broken, "bin"));
  fs.writeFileSync(path.join(broken, COMMAND), 'import "./cli/absent.mjs";\n');
  const outDir = path.join(tmp, "broken-out");
  assert.throws(() => assembleStandalone({ projectRoot: broken, distDir, outDir }), /absent\.mjs/);
  await assert.rejects(
    () => syncStandaloneExtraModules(broken, fs.promises, silent, outDir),
    /absent\.mjs/
  );
});

test("a reset command that uses the CLI messages ships with the message file", () => {
  const root = path.join(tmp, "with-messages");
  const distDir = standaloneFixture(root);
  const cli = path.join(REPOSITORY, "bin", "cli");
  fs.mkdirSync(path.join(root, "bin", "cli", "locales"), { recursive: true });
  for (const file of ["i18n.mjs", path.join("locales", "en.json")]) {
    fs.copyFileSync(path.join(cli, file), path.join(root, "bin", "cli", file));
  }
  fs.writeFileSync(
    path.join(root, COMMAND),
    'import { t } from "./cli/i18n.mjs";\nconsole.log(t("common.error"));\n'
  );
  const outDir = path.join(tmp, "with-messages-out");
  assembleStandalone({ projectRoot: root, distDir, outDir });

  const child = spawnSync(process.execPath, [COMMAND], { cwd: outDir, encoding: "utf8" });
  const messages = JSON.parse(fs.readFileSync(path.join(cli, "locales", "en.json"), "utf8"));
  assert.equal(child.stdout.trim(), messages.common.error, child.stderr);
});

test("the image build stops when the assembly did not write the reset command", () => {
  const partial = path.join(tmp, "partial-output");
  fs.mkdirSync(partial);
  assert.throws(
    () => verifyResetPasswordCommand(project, partial),
    /the standalone output has no bin.reset-password\.mjs/
  );
  verifyResetPasswordCommand(project, image);
  // A project without the command has nothing to ship.
  verifyResetPasswordCommand(partial, partial);

  // main() logs an assembly error and goes on, so the check has to come after that catch.
  const builder = fs.readFileSync(
    path.join(REPOSITORY, "scripts", "build", "build-next-isolated.mjs"),
    "utf8"
  );
  assert.match(
    builder,
    /Non-fatal error assembling standalone:[^}]*\}\s*verifyResetPasswordCommand\(\s*projectRoot,\s*standaloneDir\s*\)/
  );
});
