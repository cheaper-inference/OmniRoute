import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";

import { BIN, cleanEnv, layout } from "../_helpers/cliCwdEnvHarness.ts";

// `--lang` is applied before Commander parses the arguments, by a scan of its own, so that scan
// has to know both spellings Commander accepts: `--lang es` and `--lang=es`.

function activeLanguage(args: string[], extra: Record<string, string> = {}) {
  const { tmp, home, dataDir, cwd } = layout();
  try {
    const result = spawnSync(process.execPath, [BIN, ...args, "config", "lang", "get", "--json"], {
      cwd,
      env: cleanEnv(home, { DATA_DIR: dataDir, LC_ALL: "C", LANG: "C", ...extra }),
      encoding: "utf8",
      timeout: 60_000,
    });
    assert.equal(result.status, 0, `stdout=${result.stdout}\nstderr=${result.stderr}`);
    return JSON.parse(result.stdout.slice(result.stdout.indexOf("{"))).code as string;
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

test("--lang=<code> sets the CLI language like --lang <code>", () => {
  assert.equal(activeLanguage(["--lang", "es"]), "es");
  assert.equal(activeLanguage(["--lang=es"]), "es");
});

test("--lang=<code> wins over OMNIROUTE_LANG", () => {
  assert.equal(activeLanguage(["--lang=pt-BR"], { OMNIROUTE_LANG: "de" }), "pt-BR");
});

test("OMNIROUTE_LANG still applies without a --lang value", () => {
  assert.equal(activeLanguage([], { OMNIROUTE_LANG: "de" }), "de");
  assert.equal(activeLanguage(["--lang="], { OMNIROUTE_LANG: "de" }), "de");
});
