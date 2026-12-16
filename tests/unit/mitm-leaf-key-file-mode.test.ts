import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// The per-host MITM leaf key (`server.key`) is owner-only, in a directory that is owner-only, and
// a key written by an older version is tightened on the next generate. `fs.chmodSync` is replaced
// with a no-op for the "fresh write" cases, so the mode must come from the write itself.

const POSIX = process.platform === "win32" ? false : true;
const certModule = "../../src/mitm/cert/generate.ts";

function modeOf(target: string): number {
  return fs.statSync(target).mode & 0o777;
}

async function withTempDataDir<T>(fn: (certDir: string) => Promise<T>): Promise<T> {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-leaf-key-mode-"));
  const previousDataDir = process.env.DATA_DIR;
  const previousUmask = process.umask(0o022);
  process.env.DATA_DIR = dir;
  try {
    return await fn(path.join(dir, "mitm"));
  } finally {
    process.umask(previousUmask);
    if (previousDataDir === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = previousDataDir;
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

test("generateCert creates server.key owner-only", { skip: !POSIX }, async () => {
  await withTempDataDir(async (certDir) => {
    const realChmod = fs.chmodSync;
    fs.chmodSync = (() => undefined) as typeof fs.chmodSync;
    try {
      const { generateCert } = await import(certModule);
      const result = await generateCert();
      assert.equal(modeOf(result.key).toString(8), "600");
    } finally {
      fs.chmodSync = realChmod;
    }
    assert.ok(fs.existsSync(certDir));
  });
});

test("generateCert creates the cert directory owner-only", { skip: !POSIX }, async () => {
  await withTempDataDir(async (certDir) => {
    const { generateCert } = await import(certModule);
    await generateCert();
    assert.equal(modeOf(certDir).toString(8), "700");
  });
});

test(
  "generateCert({ force: true }) tightens a server.key written by an older version",
  { skip: !POSIX },
  async () => {
    await withTempDataDir(async (certDir) => {
      fs.mkdirSync(certDir, { recursive: true });
      const keyPath = path.join(certDir, "server.key");
      fs.writeFileSync(keyPath, "old key", { mode: 0o644 });
      fs.chmodSync(keyPath, 0o644);
      assert.equal(modeOf(keyPath).toString(8), "644");

      const { generateCert } = await import(certModule);
      await generateCert({ force: true });

      assert.equal(modeOf(keyPath).toString(8), "600");
      assert.match(fs.readFileSync(keyPath, "utf8"), /PRIVATE KEY/);
    });
  }
);

test("generateCert keeps the certificate file readable", { skip: !POSIX }, async () => {
  await withTempDataDir(async (certDir) => {
    const { generateCert } = await import(certModule);
    await generateCert();
    assert.equal(modeOf(path.join(certDir, "server.crt")).toString(8), "644");
  });
});
