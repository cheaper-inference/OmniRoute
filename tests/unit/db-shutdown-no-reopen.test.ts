import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { markServerStarting, markServerStopping } from "../../src/lib/serverLifecycle.ts";

test("late callbacks cannot reopen SQLite after shutdown closes the handle", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-db-shutdown-"));
  const previousDataDir = process.env.DATA_DIR;
  const previousPhase = globalThis.__omnirouteServerLifecycle;
  let close: (() => boolean) | undefined;

  t.after(() => {
    try {
      close?.();
    } finally {
      globalThis.__omnirouteServerLifecycle = previousPhase;
      if (previousDataDir === undefined) delete process.env.DATA_DIR;
      else process.env.DATA_DIR = previousDataDir;
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  process.env.DATA_DIR = dir;
  markServerStarting();
  const url = pathToFileURL(path.resolve(import.meta.dirname, "../../src/lib/db/core.ts"));
  url.searchParams.set("test", "shutdown-no-reopen");
  const db = await import(url.href);
  close = db.closeDbInstance;
  const opened = db.getDbInstance();
  assert.equal(opened.open, true);

  markServerStopping();
  assert.equal(db.getDbInstance(), opened, "an existing handle stays available for draining");
  assert.equal(db.closeDbInstance(), true);

  assert.throws(() => db.getDbInstance(), /closed during shutdown/i);
  assert.equal(globalThis.__omnirouteDb, undefined);

  markServerStarting();
  assert.equal(db.getDbInstance().open, true, "startup may open the database normally");
});
