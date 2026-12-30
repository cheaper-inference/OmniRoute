import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { openDirectoryHandlesUnder } from "./helpers/openDirectoryHandles.ts";

// Shutdown runs once per process, so this check lives in its own file.
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "shutdown-orphan-scan-"));
process.env.DATA_DIR = dir;
process.env.OMNIROUTE_SKIP_DB_HEALTHCHECK = "1";
const core = await import("../../src/lib/db/core.ts");
const { getCallLogsDir } = await import("../../src/lib/usage/callLogArtifacts.ts");
const { cleanupOrphanCallLogFiles } = await import("../../src/lib/usage/callLogs.ts");
const shutdown = await import("../../src/lib/gracefulShutdown.ts");

test(
  "graceful shutdown closes the directory handles the orphan scan keeps between passes",
  { skip: process.platform === "linux" ? false : "requires /proc/self/fd (Linux only)" },
  async () => {
    try {
      const baseDir = getCallLogsDir();
      assert.ok(baseDir, "the call-log directory resolves outside the cloud runtime");
      const dayDir = path.join(baseDir, "2026-04-12");
      fs.mkdirSync(dayDir, { recursive: true });
      const old = new Date(Date.now() - 10 * 60_000);
      for (let i = 0; i < 40; i++) {
        const file = path.join(dayDir, `${String(i).padStart(4, "0")}.json`);
        fs.writeFileSync(file, "{}");
        fs.utimesSync(file, old, old);
      }

      // A pass smaller than the day keeps the streaming cursor open on the base and day directories.
      const deleted = cleanupOrphanCallLogFiles(baseDir, {
        maxCandidates: 10,
        maxScanEntries: 10,
        minAgeMs: 0,
      });
      assert.ok(deleted > 0 && deleted < 40, `expected a bounded pass, deleted ${deleted}`);
      const held = openDirectoryHandlesUnder(baseDir);
      assert.ok(held.length > 0 && held.length <= 2, `handles between passes: ${held.join(", ")}`);

      await shutdown.requestGracefulShutdown("test");

      assert.deepEqual(openDirectoryHandlesUnder(baseDir), []);
    } finally {
      core.closeDbInstance();
      fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 });
    }
  }
);
