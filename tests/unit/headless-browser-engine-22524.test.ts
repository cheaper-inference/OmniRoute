// #22524: the muse-spark-web connection test checks that the browser pool has a headless
// engine before it reports a session healthy. These cases pin which engines count, so a host
// that runs Obscura instead of Playwright Chromium is not reported as broken.
import test, { afterEach } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { hasHeadlessBrowserEngine } from "../../open-sse/services/browserPool.ts";
import { hasObscuraRuntime } from "../../open-sse/services/obscura.ts";

const ENV_KEYS = [
  "PATH",
  "OBSCURA_BIN",
  "OBSCURA_CDP_ENDPOINT",
  "OMNIROUTE_BROWSER_POOL",
  "PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH",
] as const;
const savedEnv = Object.fromEntries(ENV_KEYS.map((key) => [key, process.env[key]]));

// No `obscura` on PATH and a Chromium override that does not exist: no engine is available.
const EMPTY_DIR = mkdtempSync(join(tmpdir(), "omniroute-no-engine-"));
function useHostWithoutEngines(): void {
  process.env.PATH = EMPTY_DIR;
  delete process.env.OBSCURA_BIN;
  delete process.env.OBSCURA_CDP_ENDPOINT;
  delete process.env.OMNIROUTE_BROWSER_POOL;
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH = join(EMPTY_DIR, "missing-chromium");
}

afterEach(() => {
  for (const key of ENV_KEYS) {
    if (savedEnv[key] === undefined) delete process.env[key];
    else process.env[key] = savedEnv[key];
  }
});

test("#22524 no Obscura, no cloakbrowser and no Chromium means no headless engine", async () => {
  useHostWithoutEngines();

  assert.equal(await hasObscuraRuntime(), false);
  assert.equal(await hasHeadlessBrowserEngine(), false);
});

test("#22524 an external Obscura CDP endpoint counts as a headless engine without Chromium", async () => {
  useHostWithoutEngines();
  process.env.OBSCURA_CDP_ENDPOINT = "http://127.0.0.1:9";

  assert.equal(await hasObscuraRuntime(), true);
  assert.equal(await hasHeadlessBrowserEngine(), true);
});

test("#22524 a configured Obscura binary counts as a headless engine without Chromium", async () => {
  useHostWithoutEngines();
  process.env.OBSCURA_BIN = join(EMPTY_DIR, "obscura");

  assert.equal(await hasObscuraRuntime(), true);
  assert.equal(await hasHeadlessBrowserEngine(), true);
});

test("#22524 Obscura does not count when the browser pool is turned off", async () => {
  useHostWithoutEngines();
  process.env.OBSCURA_CDP_ENDPOINT = "http://127.0.0.1:9";
  process.env.OMNIROUTE_BROWSER_POOL = "off";

  assert.equal(await hasObscuraRuntime(), false);
});
