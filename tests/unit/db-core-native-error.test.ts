import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { isNativeSqliteLoadError, isSqliteDriverUnavailableError } from "../../src/lib/db/core";
import { SQLITE_DRIVER_UNAVAILABLE_CODE } from "../../src/lib/db/sqliteLoadError";

test("isNativeSqliteLoadError detects Module did not self-register", () => {
  const err = new Error("Module did not self-register: better_sqlite3.node");
  assert.equal(isNativeSqliteLoadError(err), true);
});

test("isNativeSqliteLoadError detects NODE_MODULE_VERSION mismatch", () => {
  const err = new Error(
    "The module was compiled against a different Node.js version using NODE_MODULE_VERSION 115."
  );
  assert.equal(isNativeSqliteLoadError(err), true);
});

test("isNativeSqliteLoadError detects ERR_DLOPEN_FAILED in message", () => {
  const err = new Error("ERR_DLOPEN_FAILED while loading better_sqlite3.node");
  assert.equal(isNativeSqliteLoadError(err), true);
});

test("isNativeSqliteLoadError detects ERR_DLOPEN_FAILED via error.code", () => {
  const err = Object.assign(new Error("dlopen failed"), { code: "ERR_DLOPEN_FAILED" });
  assert.equal(isNativeSqliteLoadError(err), true);
});

// #2358 — bun and similar runtimes skip postinstall, so the *.node binary
// is never downloaded. `bindings()` produces this exact message before any
// DLOPEN even happens, and we need to surface the friendly rebuild guide.
test("isNativeSqliteLoadError detects 'Could not locate the bindings file' (bun #2358)", () => {
  const err = new Error(
    "Could not locate the bindings file. Tried: → /Users/x/.../better-sqlite3/build/better_sqlite3.node"
  );
  assert.equal(isNativeSqliteLoadError(err), true);
});

test("isNativeSqliteLoadError detects 'Cannot find module better-sqlite3'", () => {
  const err = new Error("Cannot find module 'better-sqlite3'");
  assert.equal(isNativeSqliteLoadError(err), true);
});

test("isNativeSqliteLoadError detects MODULE_NOT_FOUND via error.code", () => {
  const err = Object.assign(new Error("not found"), { code: "MODULE_NOT_FOUND" });
  assert.equal(isNativeSqliteLoadError(err), true);
});

test("isNativeSqliteLoadError detects minified TypeError 'a is not a function'", () => {
  const err = new TypeError("a is not a function");
  assert.equal(isNativeSqliteLoadError(err), true);
});

test("isNativeSqliteLoadError detects 'is not a constructor' from a non-function export", () => {
  const err = new TypeError("b.default is not a constructor");
  assert.equal(isNativeSqliteLoadError(err), true);
});

test("isNativeSqliteLoadError returns false for unrelated errors", () => {
  assert.equal(isNativeSqliteLoadError(new Error("SQLITE_BUSY: database is locked")), false);
  assert.equal(isNativeSqliteLoadError(new Error("ENOENT: no such file")), false);
  assert.equal(isNativeSqliteLoadError(null), false);
  assert.equal(isNativeSqliteLoadError(undefined), false);
  assert.equal(isNativeSqliteLoadError("some string"), false);
});

test("isSqliteDriverUnavailableError detects pre-init sql.js fallback errors", () => {
  const err = new Error(
    "[DB] Nenhum driver SQLite disponível para '/tmp/storage.sqlite'. Chame ensureDbInitialized() no startup. sql.js WASM ainda não foi pré-inicializado."
  );

  assert.equal(isSqliteDriverUnavailableError(err), true);
});

test("isSqliteDriverUnavailableError returns false for unrelated errors", () => {
  assert.equal(isSqliteDriverUnavailableError(new Error("SQLITE_BUSY: database is locked")), false);
  assert.equal(isSqliteDriverUnavailableError(undefined), false);
  assert.equal(
    isSqliteDriverUnavailableError(Object.assign(new Error(), { code: "SQLITE_BUSY" })),
    false
  );
  // Another module throws a similar sentence without the core.ts "[DB]" prefix.
  assert.equal(
    isSqliteDriverUnavailableError(
      new Error("No SQLite driver available for assessment migration")
    ),
    false
  );
});

test("isSqliteDriverUnavailableError recognizes an error with only the driver code", () => {
  const err = Object.assign(new Error(), { code: SQLITE_DRIVER_UNAVAILABLE_CODE });
  assert.equal(isSqliteDriverUnavailableError(err), true);
});

test("isSqliteDriverUnavailableError recognizes English messages without a code", () => {
  for (const message of [
    "[DB] No SQLite driver available",
    "Call ensureDbInitialized() at startup",
    "sql.js WASM has not been pre-initialized yet",
  ]) {
    assert.equal(isSqliteDriverUnavailableError(new Error(message)), true, message);
  }
});

test("isSqliteDriverUnavailableError recognizes Portuguese messages without a code", () => {
  for (const message of [
    "Nenhum driver SQLite disponível",
    "Chame ensureDbInitialized() no startup",
    "sql.js WASM ainda não foi pré-inicializado",
  ]) {
    assert.equal(isSqliteDriverUnavailableError(new Error(message)), true, message);
  }
});

test("probing an existing database before sql.js pre-init throws the driver code", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sqlite-driver-unavailable-"));
  const boots = [
    `
      try {
        await core.ensureDbInitialized();
        assert.equal(core.getDbInstance().driver, 'sql.js');
      } finally {
        await core.shutdownDbInstance();
      }
    `,
    `
      try {
        assert.throws(() => core.getDbInstance(), (err) => {
          assert.equal(err.code, 'OMNIROUTE_SQLITE_DRIVER_UNAVAILABLE');
          assert.equal(core.isSqliteDriverUnavailableError(err), true);
          return true;
        });
      } finally {
        await core.shutdownDbInstance();
      }
    `,
  ];

  try {
    for (const [index, boot] of boots.entries()) {
      const code = `
        import assert from 'node:assert/strict';
        const core = await import('./src/lib/db/core.ts');
        ${boot}
      `;
      const child = spawnSync(
        process.execPath,
        ["--import", "tsx/esm", "--input-type=module", "-e", code],
        {
          cwd: process.cwd(),
          env: {
            ...process.env,
            DATA_DIR: dir,
            NODE_ENV: "test",
            APP_LOG_TO_FILE: "false",
            DISABLE_SQLITE_AUTO_BACKUP: "true",
            OMNIROUTE_PACK_BOOT_SMOKE: "1",
            OMNIROUTE_PACK_BOOT_FORCE_SQLJS: "1",
          },
          encoding: "utf8",
          timeout: 120_000,
        }
      );
      assert.equal(
        child.status,
        0,
        `boot=${index + 1}\n${child.error ?? ""}\n${child.stdout}\n${child.stderr}`
      );
      assert.ok(fs.existsSync(path.join(dir, "storage.sqlite")));
    }
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
