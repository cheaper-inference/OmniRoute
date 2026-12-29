/**
 * The entry point's startup notices are not command output. On stdout they break every
 * `--output json` pipe, so they must reach the user through stderr.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

import { BIN, cleanEnv, layout, rm, runCli } from "../../_helpers/cliCwdEnvHarness.ts";

const KEY_LINE = `STORAGE_ENCRYPTION_KEY=${"0".repeat(64)}\n`;

const cases = [
  { notice: "Generated STORAGE_ENCRYPTION_KEY", files: {} },
  { notice: "Loaded env", files: { ".env": KEY_LINE } },
  { notice: "Migrated Electron secrets", files: { "server.env": KEY_LINE } },
];

for (const { notice, files } of cases) {
  test(`"${notice}" goes to stderr and leaves stdout as JSON`, async () => {
    const dirs = layout();
    try {
      for (const [name, content] of Object.entries(files)) {
        fs.writeFileSync(path.join(dirs.dataDir, name), content);
      }
      const { STORAGE_ENCRYPTION_KEY: _unset, ...env } = cleanEnv(dirs.home, {
        DATA_DIR: dirs.dataDir,
        USERPROFILE: dirs.home, // os.homedir() ignores HOME on Windows
      });

      const run = await runCli(BIN, ["status", "--output", "json"], dirs.cwd, env);

      assert.equal(run.code, 0, run.stderr);
      assert.ok(run.stderr.includes(notice), run.stderr);
      assert.equal(JSON.parse(run.stdout).dataDir, dirs.dataDir);
    } finally {
      rm(dirs.tmp);
    }
  });
}
