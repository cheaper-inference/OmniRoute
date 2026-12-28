import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { startDevMode, stopDevMode } from "../../src/lib/plugins/devMode.ts";

test(
  "only the current plugin watcher receives changes after restart",
  { timeout: 10000 },
  async (t) => {
    const dir = mkdtempSync(join(tmpdir(), "plugin-restart-"));
    t.after(() => {
      stopDevMode();
      rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
    });

    const previous: string[] = [];
    startDevMode(dir, async (name) => {
      previous.push(name);
    });
    stopDevMode();

    const changed = new Promise<string>((resolve) => {
      startDevMode(dir, async (name) => resolve(name));
    });
    writeFileSync(join(dir, "example.js"), "export default {}");
    assert.equal(await changed, "example.js");
    assert.deepEqual(previous, []);
  }
);
