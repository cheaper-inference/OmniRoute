import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

test("CLI locale scaffolding follows the config and preserves existing translations", (t) => {
  const root = mkdtempSync(join(tmpdir(), "cli-locales-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const cli = join(root, "bin/cli");
  const locales = join(cli, "locales");
  const script = join(cli, "scripts/generate-locales.mjs");
  mkdirSync(join(cli, "scripts"), { recursive: true });
  mkdirSync(locales);
  mkdirSync(join(root, "config"));
  copyFileSync(join(import.meta.dirname, "../../bin/cli/scripts/generate-locales.mjs"), script);
  const config = {
    locales: ["en", "pt-BR", "ar", "he", "zz"].map((code) => ({ code, english: code })),
  };
  writeFileSync(join(root, "config/i18n.json"), JSON.stringify(config));
  writeFileSync(join(locales, "he.json"), '{"keep":true}');

  execFileSync(process.execPath, [script, "--code=zz"]);
  assert.deepEqual(readdirSync(locales).sort(), ["he.json", "zz.json"]);
  assert.equal(readFileSync(join(locales, "zz.json"), "utf8"), "{}\n");

  execFileSync(process.execPath, [script]);
  assert.deepEqual(readdirSync(locales).sort(), ["ar.json", "he.json", "zz.json"]);
  assert.equal(readFileSync(join(locales, "he.json"), "utf8"), '{"keep":true}');
  assert.ok(JSON.parse(readFileSync(join(locales, "ar.json"), "utf8")).common.error);
});
