import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import os from "node:os";
import { createRequire } from "node:module";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { scrubSystemApiKeySecretsInCopy } from "../../src/lib/db/backup.ts";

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

test("sql.js export resolves a relative WASM override from the server directory", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "export-wasm-"));
  const file = path.join(dir, "copy.sqlite");
  const originalOptions = process.env.NODE_OPTIONS;
  const originalWasm = process.env.OMNIROUTE_SQLJS_WASM_PATH;
  try {
    const db = new DatabaseSync(file);
    try {
      db.exec(
        "CREATE TABLE api_keys(id TEXT, source TEXT, key TEXT, key_prefix TEXT); INSERT INTO api_keys VALUES('1','system','synthetic-secret','prefix')"
      );
    } finally {
      db.close();
    }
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
      assert.equal(checked.prepare("SELECT key FROM api_keys").get()?.key, "scrubbed-system-key:1");
    } finally {
      checked.close();
    }
  } finally {
    if (originalOptions === undefined) delete process.env.NODE_OPTIONS;
    else process.env.NODE_OPTIONS = originalOptions;
    if (originalWasm === undefined) delete process.env.OMNIROUTE_SQLJS_WASM_PATH;
    else process.env.OMNIROUTE_SQLJS_WASM_PATH = originalWasm;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
