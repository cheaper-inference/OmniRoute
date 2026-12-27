import test from "node:test";
import assert from "node:assert/strict";

import { BIN, cleanEnv, freePort, layout, rm, runCli } from "../_helpers/cliCwdEnvHarness.ts";

// `--lang` is applied before Commander parses the arguments, by a scan of its own, so that scan
// has to know both spellings Commander accepts: `--lang es` and `--lang=es`.

async function activeLanguage(args: string[], extra: Record<string, string> = {}) {
  const { tmp, home, dataDir, cwd } = layout();
  try {
    const env = cleanEnv(home, { DATA_DIR: dataDir, LC_ALL: "C", LANG: "C", ...extra });
    const result = await runCli(BIN, [...args, "config", "lang", "get", "--json"], cwd, env);
    assert.equal(result.code, 0, `stdout=${result.stdout}\nstderr=${result.stderr}`);
    return JSON.parse(result.stdout.slice(result.stdout.indexOf("{"))).code as string;
  } finally {
    rm(tmp);
  }
}

test("--lang=<code> sets the CLI language like --lang <code>", async () => {
  assert.equal(await activeLanguage(["--lang", "es"]), "es");
  assert.equal(await activeLanguage(["--lang=es"]), "es");
});

test("--lang=<code> wins over OMNIROUTE_LANG", async () => {
  assert.equal(await activeLanguage(["--lang=pt-BR"], { OMNIROUTE_LANG: "de" }), "pt-BR");
});

test("OMNIROUTE_LANG still applies without a --lang value", async () => {
  assert.equal(await activeLanguage([], { OMNIROUTE_LANG: "de" }), "de");
  assert.equal(await activeLanguage(["--lang="], { OMNIROUTE_LANG: "de" }), "de");
});

test("a --lang after -- is for the launched program, not for OmniRoute", async () => {
  const { tmp, home, dataDir, cwd } = layout();
  const env = cleanEnv(home, { DATA_DIR: dataDir, LC_ALL: "C", LANG: "C", OMNIROUTE_LANG: "de" });
  try {
    // Nothing listens there, so the command stops before it starts the program.
    const url = `http://127.0.0.1:${await freePort()}`;
    for (const lang of [["--lang=es"], ["--lang", "es"]]) {
      const { stderr } = await runCli(BIN, ["launch", "--remote", url, "--", ...lang], cwd, env);
      assert.ok(stderr.includes(`${url} nicht erreichbar`), `${lang.join(" ")}: ${stderr}`);
    }
  } finally {
    rm(tmp);
  }
});
