import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

test("QA checklist compares nested locale and array keys independently of translated values", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "i18n-qa-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const messages = join(cwd, "src/i18n/messages");
  mkdirSync(messages, { recursive: true });
  mkdirSync(join(cwd, "src/app"), { recursive: true });
  const locales = {
    en: { menu: { title: "Menu", items: ["One", "Two"] } },
    de: { menu: { title: "Menü", items: ["Eins", "Zwei"] } },
    fr: { menu: { title: "Menu", items: ["Un"], extra: "Plus" } },
  };
  for (const [code, data] of Object.entries(locales)) {
    writeFileSync(join(messages, code + ".json"), JSON.stringify(data));
  }

  const script = join(import.meta.dirname, "../../scripts/i18n/generate-qa-checklist.mjs");
  const path = execFileSync(process.execPath, [script], { cwd, encoding: "utf8" }).trim();
  const report = readFileSync(path, "utf8");
  assert.match(report, /fr: missing=1 extra=1/);
  assert.doesNotMatch(report, /de: missing=/);
});
