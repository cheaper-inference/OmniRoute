import assert from "node:assert/strict";
import { spawn, type ChildProcess } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";

// After an upgrade, the server and an editor running `omniroute --mcp` can open the same
// database at the same moment. Both saw the same pending migrations and raced: one of them
// stopped with "database is locked" after the 2 s busy timeout, or with "UNIQUE constraint
// failed: _omniroute_migrations.version". Two processes creating the database raced the same
// way. These arms use real processes, because the lock that keeps them apart belongs to the
// operating system.

const CORE_URL = new URL("../../../src/lib/db/core.ts", import.meta.url).href;
const PROJECT_ROOT = path.resolve(import.meta.dirname, "../../..");
const PACKAGE_JSON = path.join(PROJECT_ROOT, "package.json");
// Longer than the 2000 ms busy_timeout getDbInstance() sets, with room for a fast machine.
const SLOW_MS = 3500;

type Opener = {
  child: ChildProcess;
  output: () => string;
  exited: Promise<number | null>;
};

const started = new Set<Opener>();

const OPEN_SCRIPT = [
  `import fs from "node:fs";`,
  `const core = await import(${JSON.stringify(CORE_URL)});`,
  `fs.writeFileSync(process.env.READY_FILE, "");`,
  `while (!fs.existsSync(process.env.GO_FILE)) await new Promise((r) => setTimeout(r, 2));`,
  `const rows = core.getDbInstance()`,
  `  .prepare("SELECT version FROM _omniroute_migrations WHERE version LIKE 'slow-%' ORDER BY version")`,
  `  .all();`,
  `process.stdout.write("\\nRESULT " + rows.map((row) => row.version).join(",") + "\\n");`,
  `core.closeDbInstance();`,
  `process.exit(0);`,
].join("\n");

function startOpener(dataDir: string, name: string, env: Record<string, string> = {}): Opener {
  const child = spawn(
    process.execPath,
    // The last argument is the entry point the drivers are resolved from: without it the
    // child cannot find better-sqlite3 and silently tests the node:sqlite fallback.
    ["--import", "tsx/esm", "--input-type=module", "-e", OPEN_SCRIPT, PACKAGE_JSON],
    {
      cwd: PROJECT_ROOT,
      env: {
        ...process.env,
        // The migration log is muted under the test runner; these arms read it.
        NODE_TEST_CONTEXT: undefined,
        DATA_DIR: dataDir,
        READY_FILE: path.join(dataDir, `ready-${name}`),
        GO_FILE: path.join(dataDir, "go"),
        ...env,
      },
      stdio: ["ignore", "pipe", "pipe"],
    }
  );
  let output = "";
  child.stdout?.setEncoding("utf8").on("data", (chunk) => (output += chunk));
  child.stderr?.setEncoding("utf8").on("data", (chunk) => (output += chunk));
  const exited = new Promise<number | null>((resolve, reject) => {
    child.once("error", reject);
    child.once("close", (code) => resolve(code));
  });
  const opener = { child, output: () => output, exited };
  started.add(opener);
  return opener;
}

/** A test that fails early leaves openers waiting for their signal; they would outlive it. */
async function stopOpeners(): Promise<void> {
  for (const { child } of started) child.kill("SIGKILL");
  await Promise.allSettled([...started].map(({ exited }) => exited));
  started.clear();
}

async function waitFor(what: string, done: () => boolean, timeoutMs = 60_000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (!done()) {
    if (Date.now() > deadline) throw new Error(`timed out waiting for ${what}`);
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
}

/** SQL that keeps one migration busy for about `ms`, measured on this machine. */
function slowSql(table: string, ms: number): string {
  const count = (rows: number) =>
    `WITH RECURSIVE c(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM c WHERE x < ${rows}) SELECT count(*) AS n FROM c`;
  const db = new DatabaseSync(":memory:");
  const probeRows = 1_000_000;
  const startedAt = performance.now();
  db.prepare(count(probeRows)).get();
  const probeMs = Math.max(1, performance.now() - startedAt);
  db.close();
  return `CREATE TABLE ${table} AS ${count(Math.ceil((probeRows * ms) / probeMs))};\n`;
}

async function seedOutdatedDatabase(name: string, migrations: Record<string, string>) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), `omniroute-${name}-`));
  const migrationsDir = path.join(dataDir, "extra-migrations");
  fs.writeFileSync(path.join(dataDir, "go"), "");
  const seed = startOpener(dataDir, "seed");
  assert.equal(await seed.exited, 0, seed.output());
  fs.rmSync(path.join(dataDir, "go"));
  fs.mkdirSync(migrationsDir);
  for (const [file, sql] of Object.entries(migrations)) {
    fs.writeFileSync(path.join(migrationsDir, file), sql);
  }
  return {
    dataDir,
    migrationsDir,
    env: { OMNIROUTE_EXTRA_MIGRATIONS_DIRS: `slow=${migrationsDir}` },
    release: () => fs.writeFileSync(path.join(dataDir, "go"), ""),
    isReady: (opener: string) => fs.existsSync(path.join(dataDir, `ready-${opener}`)),
    cleanup: () =>
      fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }),
  };
}

test("two processes that open an outdated database together both end up with it migrated", async () => {
  const seeded = await seedOutdatedDatabase("migrate-pair", {
    "001_first.sql": slowSql("slow_first", SLOW_MS),
    "002_second.sql": slowSql("slow_second", SLOW_MS / 4),
  });
  try {
    const openers = ["a", "b"].map((name) => startOpener(seeded.dataDir, name, seeded.env));
    await waitFor("both openers", () => seeded.isReady("a") && seeded.isReady("b"));
    seeded.release();
    const codes = await Promise.all(openers.map((opener) => opener.exited));
    const outputs = openers.map((opener) => opener.output());

    assert.deepEqual(codes, [0, 0], outputs.join("\n---\n"));
    for (const output of outputs) assert.match(output, /^RESULT slow-001,slow-002$/m);
    // One of them did the work, once; the other waited and found nothing left to do.
    assert.equal(outputs.join("\n").match(/\[Migration\] Applied: slow-001_first/g)?.length, 1);
    assert.equal(outputs.join("\n").match(/\[Migration\] Applied: slow-002_second/g)?.length, 1);
  } finally {
    await stopOpeners();
    seeded.cleanup();
  }
});

test("two processes that create the database together both end up with it ready", async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-create-pair-"));
  try {
    const openers = ["a", "b"].map((name) => startOpener(dataDir, name));
    await waitFor("both openers", () =>
      ["a", "b"].every((name) => fs.existsSync(path.join(dataDir, `ready-${name}`)))
    );
    fs.writeFileSync(path.join(dataDir, "go"), "");
    const codes = await Promise.all(openers.map((opener) => opener.exited));
    assert.deepEqual(codes, [0, 0], openers.map((opener) => opener.output()).join("\n---\n"));
  } finally {
    await stopOpeners();
    fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

test("a process waiting for a migration takes over at once when the other one is killed", async () => {
  const seeded = await seedOutdatedDatabase("migrate-killed", {
    "001_first.sql": "CREATE TABLE slow_first (v INTEGER);\n",
    "002_second.sql": slowSql("slow_second", 120_000),
  });
  seeded.release();
  const first = startOpener(seeded.dataDir, "a", seeded.env);
  let second: Opener | null = null;
  try {
    await waitFor("the first migration", () => first.output().includes("Applied: slow-001_first"));

    second = startOpener(seeded.dataDir, "b", seeded.env);
    let secondExited = false;
    void second.exited.then(() => (secondExited = true));
    const waiting = () => /is updating this database/.test(second?.output() ?? "");
    await waitFor("the second process to wait", () => waiting() || secondExited);
    assert.ok(waiting(), `the second process did not wait: ${second.output()}`);

    // Migrations are read when they run, so the survivor gets a quick one.
    fs.writeFileSync(
      path.join(seeded.migrationsDir, "002_second.sql"),
      "CREATE TABLE slow_second (v INTEGER);\n"
    );
    first.child.kill("SIGKILL");
    await first.exited;
    const killedAt = performance.now();
    assert.equal(await second.exited, 0, second.output());
    const tookMs = performance.now() - killedAt;

    assert.match(second.output(), /^RESULT slow-001,slow-002$/m);
    assert.doesNotMatch(second.output(), /Applied: slow-001_first/);
    assert.ok(tookMs < 15_000, `took over only after ${Math.round(tookMs)} ms`);
  } finally {
    await stopOpeners();
    seeded.cleanup();
  }
});
