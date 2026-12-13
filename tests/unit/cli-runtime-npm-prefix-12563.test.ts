import { describe, it, afterEach } from "node:test";
import assert from "node:assert/strict";
import os from "os";
import path from "path";
import type { ExecFileOptions } from "node:child_process";
import { createRequire, syncBuiltinESMExports } from "node:module";
import { pathToFileURL } from "node:url";

// #12563 — a failed `npm config get prefix` must not permanently poison the
// process-lifetime cache as "". Env recovery and soft-fail retry keep custom
// npm prefixes / nvm-windows discoverable after a cold Electron PATH miss.

const require = createRequire(import.meta.url);
const childProcess = require("node:child_process");
const modulePath = path.join(process.cwd(), "src/shared/services/cliRuntimeNpmPrefix.ts");

const originalExecFile = childProcess.execFile;
const originalEnv = { ...process.env };

async function importFresh(label: string) {
  return import(`${pathToFileURL(modulePath).href}?case=${label}-${Date.now()}-${Math.random()}`);
}

function restoreEnv() {
  for (const key of Object.keys(process.env)) {
    if (!(key in originalEnv)) delete process.env[key];
  }
  Object.assign(process.env, originalEnv);
}

function mockNpm(run: (options: ExecFileOptions) => string | Error) {
  childProcess.execFile = (
    _command: string,
    _args: string[],
    options: ExecFileOptions,
    done: (error: Error | null, stdout: string) => void
  ) => {
    const result = run(options);
    if (result instanceof Error) done(result, "");
    else done(null, result);
    return new childProcess.ChildProcess();
  };
  syncBuiltinESMExports();
}

afterEach(() => {
  childProcess.execFile = originalExecFile;
  syncBuiltinESMExports();
  restoreEnv();
});

describe("#12563 — npm global prefix soft-fail cache", () => {
  for (const store of [true, false]) {
    it(`sets npm update-notifier options for the ${store ? "Store" : "standard"} edition`, async () => {
      delete process.env.npm_config_prefix;
      process.env.OMNIROUTE_STORE_EDITION = store ? "1" : "0";
      process.env.npm_config_update_notifier = "true";
      const prefix = path.join(os.tmpdir(), "omniroute-store-npm-prefix");
      const options: ExecFileOptions[] = [];
      mockNpm((opts) => {
        options.push(opts);
        return prefix;
      });

      const mod = await importFresh("store-notifier");
      assert.equal(await mod.ensureNpmGlobalPrefix(), prefix);
      assert.equal(options.length, 1);
      assert.equal(Object.hasOwn(options[0], "env"), store);
      if (store) {
        assert.equal(options[0].env?.npm_config_update_notifier, "false");
        assert.equal(options[0].env?.OMNIROUTE_STORE_EDITION, "1");
      }
      assert.equal(process.env.npm_config_update_notifier, "true");
    });
  }

  it("drops inherited spellings of the notifier key in the Store edition", async () => {
    // Windows env names are case-insensitive, and Node keeps the first spelling in sorted
    // order, so an inherited NPM_CONFIG_UPDATE_NOTIFIER would override the lowercase key.
    delete process.env.npm_config_prefix;
    process.env.OMNIROUTE_STORE_EDITION = "1";
    process.env.NPM_CONFIG_UPDATE_NOTIFIER = "true";
    const prefix = path.join(os.tmpdir(), "omniroute-store-npm-prefix-case");
    const options: ExecFileOptions[] = [];
    mockNpm((opts) => {
      options.push(opts);
      return prefix;
    });

    const mod = await importFresh("store-notifier-case");
    assert.equal(await mod.ensureNpmGlobalPrefix(), prefix);
    const env = options[0]?.env ?? {};
    assert.deepEqual(
      Object.keys(env).filter((key) => key.toLowerCase() === "npm_config_update_notifier"),
      ["npm_config_update_notifier"]
    );
    assert.equal(env.npm_config_update_notifier, "false");
    assert.equal(process.env.NPM_CONFIG_UPDATE_NOTIFIER, "true");
  });

  it("does not permanently cache an empty prefix after npm spawn failure", async () => {
    delete process.env.npm_config_prefix;

    let calls = 0;
    mockNpm(() => {
      calls += 1;
      return new Error("npm missing from PATH");
    });

    const mod = await importFresh("soft-fail");
    assert.equal(await mod.ensureNpmGlobalPrefix(), "");
    assert.equal(calls, 1);

    // Still inside the retry window — do not re-spawn, but also do not lock "".
    assert.equal(mod.getNpmGlobalPrefix(), "");
    assert.equal(await mod.ensureNpmGlobalPrefix(), "");
    assert.equal(calls, 1);

    // Env can recover without waiting for the retry window.
    const recovered = path.join(os.tmpdir(), "omniroute-12563-recovered-prefix");
    process.env.npm_config_prefix = recovered;
    assert.equal(mod.getNpmGlobalPrefix(), recovered);
    assert.equal(calls, 1);
  });

  it("caches a successful npm prefix and skips further spawns", async () => {
    delete process.env.npm_config_prefix;
    const prefix = path.join(os.tmpdir(), "omniroute-12563-ok-prefix");

    let calls = 0;
    mockNpm(() => {
      calls += 1;
      return `${prefix}\n`;
    });

    const mod = await importFresh("success-cache");
    assert.equal(mod.getNpmGlobalPrefix(), "");
    assert.equal(await mod.ensureNpmGlobalPrefix(), prefix);
    assert.equal(mod.getNpmGlobalPrefix(), prefix);
    assert.equal(await mod.ensureNpmGlobalPrefix(), prefix);
    assert.equal(calls, 1);
  });

  it("rejects invalid prefixes and retries npm after the 30-second cooldown", async (t) => {
    const prefix = path.join(os.tmpdir(), "omniroute-12563-retry-prefix");
    process.env.npm_config_prefix = `${prefix};invalid`;
    let now = Date.now();
    t.mock.method(Date, "now", () => now);
    let calls = 0;
    mockNpm(() => {
      calls += 1;
      return calls === 1 ? "relative/prefix\n" : `${prefix}\n`;
    });

    const mod = await importFresh("retry");
    assert.equal(await mod.ensureNpmGlobalPrefix(), "");
    assert.equal(calls, 1);
    now += 29_999;
    assert.equal(await mod.ensureNpmGlobalPrefix(), "");
    assert.equal(calls, 1);
    now += 1;
    assert.equal(await mod.ensureNpmGlobalPrefix(), prefix);
    assert.equal(calls, 2);
  });

  it("reset helper clears success so a later failure can soft-fail again", async () => {
    delete process.env.npm_config_prefix;
    const prefix = path.join(os.tmpdir(), "omniroute-12563-reset-prefix");

    mockNpm(() => `${prefix}\n`);

    const mod = await importFresh("reset");
    assert.equal(await mod.ensureNpmGlobalPrefix(), prefix);

    mod.__resetNpmGlobalPrefixCacheForTests();
    mockNpm(() => new Error("boom"));

    assert.equal(await mod.ensureNpmGlobalPrefix(), "");
  });
});
