// #22524: the muse-spark-web connection test checks that the browser pool can launch a
// headless browser before it reports a session healthy. These cases pin which engines count,
// so a host that runs Obscura or cloakbrowser instead of Playwright Chromium is not reported
// as broken, and a turned-off pool is reported as such.
import test, { afterEach } from "node:test";
import assert from "node:assert/strict";
import { chmodSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import {
  __setCloakbrowserLoaderForTesting,
  headlessBrowserAvailability,
} from "../../open-sse/services/browserPool.ts";
import { hasObscuraRuntime } from "../../open-sse/services/obscura.ts";

const ENV_KEYS = [
  "PATH",
  "OBSCURA_BIN",
  "OBSCURA_CDP_ENDPOINT",
  "OMNIROUTE_BROWSER_POOL",
  "PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH",
] as const;
const savedEnv = Object.fromEntries(ENV_KEYS.map((key) => [key, process.env[key]]));

const EMPTY_DIR = mkdtempSync(join(tmpdir(), "omniroute-no-engine-"));
const BIN_DIR = mkdtempSync(join(tmpdir(), "omniroute-obscura-bin-"));
const FAKE_OBSCURA = join(BIN_DIR, "obscura");
writeFileSync(FAKE_OBSCURA, "#!/bin/sh\nexit 0\n");
chmodSync(FAKE_OBSCURA, 0o755);

const noCloakbrowser = async () => {
  throw new Error("Cannot find package 'cloakbrowser'");
};

// No `obscura` on PATH, no cloakbrowser, and a Chromium override that does not exist.
function useHostWithoutEngines(): void {
  process.env.PATH = EMPTY_DIR;
  delete process.env.OBSCURA_BIN;
  delete process.env.OBSCURA_CDP_ENDPOINT;
  delete process.env.OMNIROUTE_BROWSER_POOL;
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH = join(EMPTY_DIR, "missing-chromium");
  __setCloakbrowserLoaderForTesting(noCloakbrowser);
}

afterEach(() => {
  for (const key of ENV_KEYS) {
    if (savedEnv[key] === undefined) delete process.env[key];
    else process.env[key] = savedEnv[key];
  }
  __setCloakbrowserLoaderForTesting(undefined);
});

test("#22524 no Obscura, no cloakbrowser and no Chromium means no headless engine", async () => {
  useHostWithoutEngines();

  assert.equal(await hasObscuraRuntime(), false);
  assert.equal(await headlessBrowserAvailability(), "no_engine");
});

test("#22524 a turned-off browser pool is reported before any engine is checked", async () => {
  useHostWithoutEngines();
  process.env.OBSCURA_CDP_ENDPOINT = "http://127.0.0.1:9";
  process.env.OMNIROUTE_BROWSER_POOL = "off";

  assert.equal(await hasObscuraRuntime(), false);
  assert.equal(await headlessBrowserAvailability(), "pool_disabled");
});

test("#22524 an external Obscura CDP endpoint counts as an engine without Chromium", async () => {
  useHostWithoutEngines();
  process.env.OBSCURA_CDP_ENDPOINT = "http://127.0.0.1:9";

  assert.equal(await hasObscuraRuntime(), true);
  assert.equal(await headlessBrowserAvailability(), "available");
});

test("#22524 an executable OBSCURA_BIN counts as an engine, by path or by name on PATH", async () => {
  useHostWithoutEngines();
  process.env.OBSCURA_BIN = FAKE_OBSCURA;
  assert.equal(await headlessBrowserAvailability(), "available");

  process.env.OBSCURA_BIN = "obscura";
  process.env.PATH = BIN_DIR;
  assert.equal(await hasObscuraRuntime(), true);
});

test("#22524 an OBSCURA_BIN that does not exist does not count as an engine", async () => {
  useHostWithoutEngines();
  process.env.OBSCURA_BIN = join(EMPTY_DIR, "obscura");

  assert.equal(await hasObscuraRuntime(), false);
  assert.equal(await headlessBrowserAvailability(), "no_engine");
});

test("#22524 an installed cloakbrowser counts as an engine without Chromium", async () => {
  useHostWithoutEngines();
  __setCloakbrowserLoaderForTesting(async () => ({ launch: async () => ({}) as never }));

  assert.equal(await headlessBrowserAvailability(), "available");
});

test("#22524 concurrent probes share one cloakbrowser import instead of reading a null launcher", async () => {
  useHostWithoutEngines();
  let imports = 0;
  let finishImport: () => void = () => {};
  const importDone = new Promise<void>((resolve) => {
    finishImport = resolve;
  });
  __setCloakbrowserLoaderForTesting(async () => {
    imports += 1;
    await importDone;
    return { launch: async () => ({}) as never };
  });

  const first = headlessBrowserAvailability();
  const second = headlessBrowserAvailability();
  finishImport();

  assert.deepEqual(await Promise.all([first, second]), ["available", "available"]);
  assert.equal(imports, 1);
});
