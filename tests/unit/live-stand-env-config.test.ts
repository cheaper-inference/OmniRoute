import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import {
  assertMatchingStandHosts,
  getComboLiveConfig,
  isLiveVpsConfigured,
} from "../../scripts/test/_vpsClient.mjs";
import {
  buildHomologPlaywrightConfig,
  resolveHomologBaseUrl,
} from "../homolog/ui/playwright.config.ts";
import {
  createLiveHarness,
  formatRemoteShellPath,
  isLiveHarnessEnabled,
  resolveLiveHarnessConfig,
} from "../integration/combo-live/_liveHarness.ts";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const LEGACY_STAND_IP = ["192", "168", "0", "15"].join(".");

test("_vpsClient reads stand coordinates strictly from env with no hardcoded host fallback", () => {
  const empty = getComboLiveConfig({});
  assert.deepEqual(empty, {
    baseUrl: null,
    apiKey: null,
    vpsSshHost: null,
    vpsDbPath: ".omniroute/storage.sqlite",
  });
  assert.equal(isLiveVpsConfigured({}), false);
  assert.equal(isLiveVpsConfigured({ COMBO_LIVE_BASE_URL: "http://192.168.1.23:20128" }), false);
  assert.equal(isLiveVpsConfigured({ OMNIROUTE_TEST_VPS_HOST: "ops@stand.example" }), false);

  const configured = getComboLiveConfig({
    COMBO_LIVE_BASE_URL: "  http://192.168.1.23:20128  ",
    COMBO_LIVE_API_KEY: " sk-test-key ",
    OMNIROUTE_TEST_VPS_HOST: " ops@stand.example ",
    OMNIROUTE_TEST_VPS_DB_PATH: " /srv/omniroute/storage.sqlite ",
  });
  assert.deepEqual(configured, {
    baseUrl: "http://192.168.1.23:20128",
    apiKey: "sk-test-key",
    vpsSshHost: "ops@stand.example",
    vpsDbPath: "/srv/omniroute/storage.sqlite",
  });
  assert.equal(
    isLiveVpsConfigured({
      COMBO_LIVE_BASE_URL: "http://192.168.1.23:20128",
      OMNIROUTE_TEST_VPS_HOST: "ops@stand.example",
    }),
    true
  );

  assert.doesNotThrow(() =>
    assertMatchingStandHosts("http://192.168.1.23:20128", "ops@192.168.1.23")
  );
  assert.doesNotThrow(() =>
    assertMatchingStandHosts("http://[2001:db8::1]:20128", "ops@2001:0db8:0:0:0:0:0:1")
  );
  assert.doesNotThrow(() => assertMatchingStandHosts("http://192.168.1.23:20128", "my-ssh-alias"));
  assert.throws(
    () => assertMatchingStandHosts("http://192.168.1.23:20128", "ops@192.168.1.99"),
    /Stand host mismatch/
  );
  assert.throws(
    () => assertMatchingStandHosts("http://[2001:db8::1]:20128", "ops@2001:db8::2"),
    /Stand host mismatch/
  );
});

test("combo-live-vps and _vpsClient CLI preflight skip cleanly when stand env vars are unset", () => {
  const cleanEnv = { ...process.env };
  delete cleanEnv.COMBO_LIVE_BASE_URL;
  delete cleanEnv.COMBO_LIVE_API_KEY;
  delete cleanEnv.OMNIROUTE_TEST_VPS_HOST;
  delete cleanEnv.OMNIROUTE_TEST_VPS_DB_PATH;

  const preflightOut = execFileSync(process.execPath, ["scripts/test/_vpsClient.mjs"], {
    cwd: REPO_ROOT,
    env: cleanEnv,
    encoding: "utf8",
  });
  assert.match(preflightOut, /SKIP:/);

  const driverOut = execFileSync(process.execPath, ["scripts/test/combo-live-vps.mjs"], {
    cwd: REPO_ROOT,
    env: cleanEnv,
    encoding: "utf8",
  });
  assert.match(driverOut, /SKIP:/);
});

test("_liveHarness requires both RUN_COMBO_LIVE=1 and OMNIROUTE_TEST_VPS_HOST", async () => {
  assert.deepEqual(resolveLiveHarnessConfig({}), {
    runComboLive: false,
    vpsSshHost: null,
    vpsDbPath: ".omniroute/storage.sqlite",
    vpsEnvPath: ".omniroute/.env",
  });
  assert.deepEqual(
    resolveLiveHarnessConfig({
      RUN_COMBO_LIVE: "1",
      OMNIROUTE_TEST_VPS_HOST: "ops@stand.example",
      OMNIROUTE_TEST_VPS_DB_PATH: "/srv/omniroute-staging/storage.sqlite",
    }),
    {
      runComboLive: true,
      vpsSshHost: "ops@stand.example",
      vpsDbPath: "/srv/omniroute-staging/storage.sqlite",
      vpsEnvPath: "/srv/omniroute-staging/.env",
    }
  );
  assert.equal(isLiveHarnessEnabled({}), false);
  assert.equal(isLiveHarnessEnabled({ RUN_COMBO_LIVE: "1" }), false);
  assert.equal(isLiveHarnessEnabled({ OMNIROUTE_TEST_VPS_HOST: "ops@stand.example" }), false);
  assert.equal(
    isLiveHarnessEnabled({
      RUN_COMBO_LIVE: "1",
      OMNIROUTE_TEST_VPS_HOST: "ops@stand.example",
    }),
    true
  );

  assert.equal(formatRemoteShellPath("~/.omniroute/.env"), "\"$HOME\"/'.omniroute/.env'");
  assert.equal(formatRemoteShellPath(".omniroute/.env"), "'.omniroute/.env'");
  assert.equal(formatRemoteShellPath("/srv/stand/.env"), "'/srv/stand/.env'");

  const prevRun = process.env.RUN_COMBO_LIVE;
  const prevHost = process.env.OMNIROUTE_TEST_VPS_HOST;
  try {
    process.env.RUN_COMBO_LIVE = "1";
    delete process.env.OMNIROUTE_TEST_VPS_HOST;
    const harness = await createLiveHarness("env-guard");
    assert.deepEqual(harness, { LIVE_ENABLED: false });
  } finally {
    if (prevRun === undefined) delete process.env.RUN_COMBO_LIVE;
    else process.env.RUN_COMBO_LIVE = prevRun;
    if (prevHost === undefined) delete process.env.OMNIROUTE_TEST_VPS_HOST;
    else process.env.OMNIROUTE_TEST_VPS_HOST = prevHost;
  }
});

test("homolog playwright config reads HOMOLOG_BASE_URL from env and skips projects when unset", () => {
  assert.equal(resolveHomologBaseUrl({}), undefined);
  assert.equal(resolveHomologBaseUrl({ HOMOLOG_BASE_URL: "   " }), undefined);
  assert.equal(
    resolveHomologBaseUrl({ HOMOLOG_BASE_URL: " http://192.168.1.23:20128 " }),
    "http://192.168.1.23:20128"
  );

  const unsetConfig = buildHomologPlaywrightConfig({});
  assert.equal(unsetConfig.use?.baseURL, undefined);
  assert.deepEqual(unsetConfig.projects, []);

  const configured = buildHomologPlaywrightConfig({
    HOMOLOG_BASE_URL: "http://192.168.1.23:20128",
  });
  assert.equal(configured.use?.baseURL, "http://192.168.1.23:20128");
  assert.deepEqual(
    configured.projects?.map((p) => p.name),
    ["setup", "homolog"]
  );
});

test("CLI command help strings do not embed the retired private stand IP", () => {
  const cliDir = path.join(REPO_ROOT, "bin", "cli", "commands");
  const files = fs.readdirSync(cliDir).filter((f) => f.endsWith(".mjs"));
  assert.ok(files.length > 0);
  for (const file of files) {
    const content = fs.readFileSync(path.join(cliDir, file), "utf8");
    assert.equal(
      content.includes(LEGACY_STAND_IP),
      false,
      `bin/cli/commands/${file} must use a placeholder host instead of a private stand IP`
    );
  }
});
