import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";

const CORE_URL = new URL("../../../src/lib/db/core.ts", import.meta.url).href;
const PROJECT_ROOT = path.resolve(import.meta.dirname, "../../..");

// The server opens the database several times while it starts, and ensureDbInitialized() last.
const START_SCRIPT = [
  `const core = await import(${JSON.stringify(CORE_URL)});`,
  `let last = null;`,
  `for (const open of [core.getDbInstance, core.getDbInstance, core.ensureDbInitialized]) {`,
  `  try { await open(); last = null; break; } catch (error) { last = error.message; }`,
  `}`,
  `const migrations = last === null`,
  `  ? core.getDbInstance().prepare("SELECT COUNT(*) AS n FROM _omniroute_migrations").get().n`,
  `  : 0;`,
  `process.stdout.write("\\nRESULT " + JSON.stringify({ error: last, migrations }) + "\\n");`,
  `process.exit(0);`,
].join("\n");

export type DatabaseStart = { error: string | null; migrations: number };

/**
 * Open the database of `dataDir` in its own process, as a server start does. The mass-migration
 * guard is off under the test runner, and core.ts keeps its state for as long as the process lives.
 */
export function startDatabase(dataDir: string, env: Record<string, string> = {}): DatabaseStart {
  const child = spawnSync(
    process.execPath,
    // The last argument is the entry point the drivers are resolved from.
    [
      "--import",
      "tsx/esm",
      "--input-type=module",
      "-e",
      START_SCRIPT,
      path.join(PROJECT_ROOT, "package.json"),
    ],
    {
      cwd: PROJECT_ROOT,
      encoding: "utf8",
      env: {
        ...process.env,
        NODE_ENV: "production",
        NODE_TEST_CONTEXT: undefined,
        DATA_DIR: dataDir,
        DISABLE_SQLITE_AUTO_BACKUP: "true",
        ...env,
      },
    }
  );
  const line = /^RESULT (.*)$/m.exec(child.stdout);
  assert.ok(line, `the start printed no result:\n${child.stdout}\n${child.stderr}`);
  return JSON.parse(line[1]) as DatabaseStart;
}
