import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import os from "node:os";
import { createRequire } from "node:module";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  scrubSystemApiKeySecretsInCopy,
  tryAcquireExportCopySlot,
} from "../../src/lib/db/exportCopyRunner.ts";

test("the export copy worker slot is single-flight", () => {
  const first = tryAcquireExportCopySlot();
  assert.ok(first, "the first export acquires the slot");
  try {
    assert.equal(tryAcquireExportCopySlot(), null, "a second export is refused");
  } finally {
    first();
  }
  const second = tryAcquireExportCopySlot();
  assert.ok(second, "the slot is reusable after release");
  second();
});

test("the dashboard event loop can run while an export copy is sanitized", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "export-responsive-"));
  const file = path.join(dir, "copy.sqlite");
  try {
    const db = new DatabaseSync(file);
    try {
      db.exec(
        "CREATE TABLE api_keys(id TEXT, source TEXT, key TEXT UNIQUE, key_prefix TEXT); INSERT INTO api_keys VALUES('1','system','synthetic-secret','synthetic-prefix'); CREATE TABLE sample(data BLOB); INSERT INTO sample VALUES(zeroblob(8388608))"
      );
    } finally {
      db.close();
    }
    // Warm module loading: a yield during the first dynamic import is not proof the SQL yields.
    await scrubSystemApiKeySecretsInCopy(file);
    let ticks = 0;
    const timer = setInterval(() => {
      ticks++;
    }, 1);
    try {
      await scrubSystemApiKeySecretsInCopy(file);
    } finally {
      clearInterval(timer);
    }
    assert.ok(ticks > 0, "no event loop heartbeat during export copy preparation");
    const checked = new DatabaseSync(file, { readOnly: true });
    try {
      assert.equal(checked.prepare("PRAGMA quick_check").get()?.quick_check, "ok");
      assert.equal(checked.prepare("SELECT key_prefix FROM api_keys").get()?.key_prefix, "");
    } finally {
      checked.close();
    }
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("aborting copy preparation never reports a scrubbed file", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "export-abort-"));
  const file = path.join(dir, "copy.sqlite");
  try {
    const db = new DatabaseSync(file);
    try {
      db.exec("CREATE TABLE api_keys(id TEXT, source TEXT, key TEXT, key_prefix TEXT)");
    } finally {
      db.close();
    }
    const controller = new AbortController();
    const preparing = scrubSystemApiKeySecretsInCopy(file, controller.signal);
    controller.abort();
    await assert.rejects(preparing);
    await assert.rejects(scrubSystemApiKeySecretsInCopy(file, controller.signal), {
      name: "AbortError",
    });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

function seedApiKeys(file: string): void {
  const db = new DatabaseSync(file);
  try {
    db.exec(
      "CREATE TABLE api_keys(id TEXT, source TEXT, key TEXT, key_prefix TEXT);" +
        "INSERT INTO api_keys VALUES('1','system','synthetic-secret','prefix');" +
        "INSERT INTO api_keys VALUES('2','user','ordinary-secret','ordinary-prefix')"
    );
  } finally {
    db.close();
  }
}

test("sql.js export resolves a relative WASM override from the server directory", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "export-wasm-"));
  const file = path.join(dir, "copy.sqlite");
  const missingFile = path.join(dir, "copy-missing-wasm.sqlite");
  const originalOptions = process.env.NODE_OPTIONS;
  const originalWasm = process.env.OMNIROUTE_SQLJS_WASM_PATH;
  try {
    seedApiKeys(file);
    seedApiKeys(missingFile);
    // Simulate a runtime without native SQLite; leave the real sql.js adapter and worker intact.
    const preload = `import { registerHooks } from 'node:module';
      registerHooks({ resolve(id, ctx, next) {
        if (['bun:sqlite', 'node:sqlite', 'better-sqlite3'].includes(id)) throw Error('no native driver');
        return next(id, ctx);
      } });`;
    const url = `data:text/javascript;base64,${Buffer.from(preload).toString("base64")}`;
    process.env.NODE_OPTIONS = `${originalOptions ?? ""} --import=${url}`.trim();
    const wasm = createRequire(import.meta.url).resolve("sql.js/dist/sql-wasm.wasm");
    const localWasm = path.join(dir, "custom.wasm");
    fs.copyFileSync(wasm, localWasm);
    process.env.OMNIROUTE_SQLJS_WASM_PATH = path.relative(process.cwd(), localWasm);
    await scrubSystemApiKeySecretsInCopy(file);
    const checked = new DatabaseSync(file, { readOnly: true });
    try {
      const system = checked.prepare("SELECT key, key_prefix FROM api_keys WHERE id = '1'").get();
      assert.equal(system?.key, "scrubbed-system-key:1");
      assert.equal(system?.key_prefix, "");
      const ordinary = checked.prepare("SELECT key, key_prefix FROM api_keys WHERE id = '2'").get();
      assert.equal(ordinary?.key, "ordinary-secret");
      assert.equal(ordinary?.key_prefix, "ordinary-prefix");
    } finally {
      checked.close();
    }

    // Negative control: if the preload hook did not force sql.js in the child, a
    // native driver would ignore the missing WASM path and this would succeed.
    process.env.OMNIROUTE_SQLJS_WASM_PATH = path.relative(
      process.cwd(),
      path.join(dir, "missing-sql-wasm.wasm")
    );
    await assert.rejects(scrubSystemApiKeySecretsInCopy(missingFile));
  } finally {
    if (originalOptions === undefined) delete process.env.NODE_OPTIONS;
    else process.env.NODE_OPTIONS = originalOptions;
    if (originalWasm === undefined) delete process.env.OMNIROUTE_SQLJS_WASM_PATH;
    else process.env.OMNIROUTE_SQLJS_WASM_PATH = originalWasm;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
