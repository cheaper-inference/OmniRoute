import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";

test("sql.js preserves an existing database when the second boot probes before pre-init", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sqljs-second-boot-"));
  const boot = `
    import assert from 'node:assert/strict';
    import fs from 'node:fs';
    import path from 'node:path';
    const core = await import('./src/lib/db/core.ts');
    const firstBoot = process.env.SQLJS_TEST_BOOT_NUMBER === '1';
    const dir = process.env.DATA_DIR;
    const sqliteFile = path.join(dir, 'storage.sqlite');
    try {
      if (!firstBoot) {
        assert.ok(fs.existsSync(sqliteFile), 'First boot must persist storage.sqlite');
        let earlyBootThrew = false;
        try {
          core.getDbInstance();
        } catch {
          earlyBootThrew = true;
        }
        assert.ok(earlyBootThrew, 'Opening before sql.js pre-init must throw');
        const probeFailures = fs.readdirSync(dir).filter(
          (file) => file.startsWith('storage.sqlite.probe-failed-')
        );
        assert.ok(
          fs.existsSync(sqliteFile),
          'The second boot must retain storage.sqlite. Probe-failed files: ' + probeFailures.join(', ')
        );
        assert.deepEqual(probeFailures, [], 'The probe must keep the existing database in place');
      }

      await core.ensureDbInitialized();
      const db = core.getDbInstance();
      assert.equal(db.driver, 'sql.js');
      if (firstBoot) {
        db.exec('CREATE TABLE second_boot_marker (value TEXT NOT NULL)');
        db.prepare('INSERT INTO second_boot_marker (value) VALUES (?)').run('persisted');
      } else {
        const row = db.prepare('SELECT value FROM second_boot_marker').get();
        assert.equal(row?.value, 'persisted');
      }
    } finally {
      await core.shutdownDbInstance();
    }
  `;

  try {
    for (const bootNumber of ["1", "2"]) {
      const child = spawnSync(
        process.execPath,
        ["--import", "tsx/esm", "--input-type=module", "-e", boot],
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
            SQLJS_TEST_BOOT_NUMBER: bootNumber,
          },
          encoding: "utf8",
          timeout: 120_000,
        }
      );
      assert.equal(
        child.status,
        0,
        `boot=${bootNumber}\n${child.error ?? ""}\n${child.stdout}\n${child.stderr}`
      );
    }
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
