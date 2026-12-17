import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";

import { loadOrCreateMitmCa, rotateMitmCa } from "../../src/mitm/cert/rootCa.ts";

// The CA private key is owner-only from the moment it is created, not only after a later
// chmod, and the directory that holds it is created owner-only. `fs.chmodSync` is replaced
// with a no-op in these tests, so the mode must come from the write itself.

const require = createRequire(import.meta.url);
const rootCaShim = require("../../src/mitm/_internal/rootCaShim.cjs");

const POSIX = process.platform !== "win32";

function modeOf(target: string): number {
  return fs.statSync(target).mode & 0o777;
}

// A loose umask, and a chmod that does nothing: only the creation mode is left to check.
async function withLooseUmaskAndNoChmod<T>(fn: (certDir: string) => Promise<T>): Promise<T> {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "mitm-ca-key-mode-"));
  const previousUmask = process.umask(0o022);
  const realChmod = fs.chmodSync;
  fs.chmodSync = (() => undefined) as typeof fs.chmodSync;
  try {
    // The cert dir does not exist yet, so the function under test has to create it.
    return await fn(path.join(base, "mitm"));
  } finally {
    fs.chmodSync = realChmod;
    process.umask(previousUmask);
    fs.rmSync(base, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

test("loadOrCreateMitmCa creates ca.key owner-only", { skip: !POSIX }, async () => {
  await withLooseUmaskAndNoChmod(async (certDir) => {
    const ca = await loadOrCreateMitmCa(certDir);
    assert.equal(modeOf(ca.keyPath).toString(8), "600");
  });
});

test("loadOrCreateMitmCa creates the cert directory owner-only", { skip: !POSIX }, async () => {
  await withLooseUmaskAndNoChmod(async (certDir) => {
    await loadOrCreateMitmCa(certDir);
    assert.equal(modeOf(certDir).toString(8), "700");
  });
});

test("rotateMitmCa creates the cert directory owner-only", { skip: !POSIX }, async () => {
  await withLooseUmaskAndNoChmod(async (certDir) => {
    const ca = await rotateMitmCa(certDir);
    assert.equal(modeOf(certDir).toString(8), "700");
    assert.equal(modeOf(ca.keyPath).toString(8), "600");
  });
});

test("the standalone server copy creates ca.key owner-only", { skip: !POSIX }, async () => {
  await withLooseUmaskAndNoChmod(async (certDir) => {
    const ca = await rootCaShim.loadOrCreateMitmCa(certDir);
    assert.equal(modeOf(ca.keyPath).toString(8), "600");
  });
});

test(
  "the standalone server copy creates the cert directory owner-only",
  { skip: !POSIX },
  async () => {
    await withLooseUmaskAndNoChmod(async (certDir) => {
      await rootCaShim.loadOrCreateMitmCa(certDir);
      assert.equal(modeOf(certDir).toString(8), "700");
    });
  }
);

test("an existing CA is loaded unchanged", { skip: !POSIX }, async () => {
  await withLooseUmaskAndNoChmod(async (certDir) => {
    const first = await loadOrCreateMitmCa(certDir);
    const second = await loadOrCreateMitmCa(certDir);
    assert.equal(second.key, first.key);
    assert.equal(second.cert, first.cert);
  });
});
